import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import matter from 'gray-matter';
import {
  SITE,
  SCHEMA_VERSION,
  normalizeDate,
  staleAfter,
  confidenceOf,
  buildTldr,
  extractSections,
  contentHash,
  buildFacts,
  buildPageModel,
  buildPagesIndex,
  buildFactDetail,
  buildReaderGuidanceDetails,
  pageUrl,
  pageJsonUrl,
  pageMarkdownUrl,
} from '../src/lib/facts.mjs';

const makeEntry = (overrides = {}) => ({
  id: 'sim-card',
  body: '## Should I get an eSIM?\n\nIntro paragraph.\n\n### Providers\n\nMore.\n',
  data: {
    title: 'SIM Card and eSIM in China',
    description: '',
    last_verified: '2026-10-08',
    volatility: 'high',
    status: 'audited',
    review: { status: 'audited', page_audit: '2026-10-08' },
    verified_against: ['https://example.com/a', 'https://example.com/b'],
    faqs: [
      { q: 'Do I need a VPN?', a: 'Usually not.' },
      { q: 'How much data?', a: 'About 5 GB per 10 days.' },
    ],
    related: ['wiki/concepts/internet-connectivity.md'],
    ...overrides,
  },
});

test('normalizeDate handles strings, Dates, and junk', () => {
  assert.equal(normalizeDate('2026-10-08'), '2026-10-08');
  assert.equal(normalizeDate(new Date('2026-10-08T00:00:00Z')), '2026-10-08');
  assert.equal(normalizeDate('not-a-date'), null);
  assert.equal(normalizeDate(undefined), null);
});

test('staleAfter applies the volatility window', () => {
  assert.equal(staleAfter('2026-10-08', 'high'), '2027-01-06');
  assert.equal(staleAfter('2026-10-08', 'medium'), '2027-04-06');
  assert.equal(staleAfter('2026-10-08', 'low'), '2027-10-08');
  assert.equal(staleAfter(null, 'high'), null);
});

test('policy coverage is attached by explicit FAQ number and participates in the page hash', () => {
  const entry = makeEntry({
    faqs: [
      { q: 'Legacy question', a: 'Legacy answer' },
      { q: 'Which passports?', a: 'See the notice.', fact_number: 5 },
    ],
    policy_rules: { 5: [{ id: 'sample', effective_until: '2026-12-31' }] },
  });
  const model = buildPageModel(entry, 'guides');
  const fact = buildFactDetail(model, 'sim-card.faq.5').fact;
  assert.deepEqual(fact.rules, entry.data.policy_rules[5]);
  assert.equal(fact.stale_after, model.stale_after);
  assert.equal(fact.applies_to, entry.data.title);
  assert.ok(!('rules' in model.facts[0]));
  entry.data.policy_rules[5][0].effective_until = '2027-12-31';
  assert.notEqual(buildPageModel(entry, 'guides').content_hash, model.content_hash);
});

test('confidence mirrors review status, never inventing verification', () => {
  assert.equal(confidenceOf({ review: { status: 'audited' } }), 'audited');
  assert.equal(confidenceOf({ review: { status: 'verified' } }), 'verified');
  assert.equal(confidenceOf({ status: 'draft' }), 'draft');
  assert.equal(confidenceOf({}), 'draft');
});

test('buildTldr prefers description and falls back to first prose paragraph', () => {
  assert.equal(buildTldr({ description: 'Short answer.' }, '## H\n\nBody.'), 'Short answer.');
  assert.equal(buildTldr({}, '## H\n\nFirst prose line.\n\nSecond.'), 'First prose line.');
});

test('extractSections keeps H2/H3 only', () => {
  const sections = extractSections('# H1\n\n## A\n\n### B\n\n#### C\n');
  assert.deepEqual(sections, [
    { level: 2, heading: 'A' },
    { level: 3, heading: 'B' },
  ]);
});

test('contentHash is stable and changes with the body', () => {
  const data = makeEntry().data;
  const a = contentHash(data, 'body one');
  assert.equal(a, contentHash(data, 'body one'));
  assert.notEqual(a, contentHash(data, 'body two'));
  assert.match(a, /^sha256:[0-9a-f]{64}$/);
});

test('contentHash treats equivalent FAQ verification dates identically', () => {
  const data = (checked_at) => ({ faqs: [{ q: 'Q?', a: 'A.', checked_at }] });
  const hash = (checkedAt) => contentHash(data(checkedAt), 'body');
  const expected = hash('2026-11-26');
  assert.equal(expected, hash(new Date('2026-11-26T00:00:00Z')));
  assert.equal(expected, hash('Thu Nov 26 2026 08:00:00 GMT+0800 (China Standard Time)'));
  assert.notEqual(expected, hash('2026-11-27'));
});

for (const { lang, directory, collection, question, steps } of [
  {
    lang: 'en', directory: '', collection: 'guides',
    question: 'What if I see a network error at checkout?',
    steps: [/check.*internet connection/i, /payment history/i, /ask the shop/i, /only try.*once you know it did not go through/i],
  },
  {
    lang: 'es', directory: 'es/', collection: 'guidesEs',
    question: '¿Qué hago si aparece un error de conexión?',
    steps: [/comprueba.*conexión a internet/i, /historial de pagos/i, /pídele al comercio que lo confirme/i, /solo cuando sepas que no se realizó/i],
  },
]) {
  test(`${lang} payment-failures FAQ 3 keeps the network error question and safe retry steps`, () => {
    const file = new URL(`../src/content/guides/${directory}payment-failures.md`, import.meta.url);
    const { data, content } = matter(readFileSync(file, 'utf8'));
    const model = buildPageModel({ id: 'payment-failures', data, body: content }, collection);
    const guidance = buildReaderGuidanceDetails(model, content, data.reader_question_numbers);
    const id = (lang === 'es' ? 'es.' : '') + 'payment-failures.faq.3';
    const matches = [...model.facts, ...guidance.map(({ fact }) => fact)].filter((fact) => fact.id === id);
    assert.equal(matches.length, 1);
    const [fact] = matches;
    assert.equal(fact.question, question);
    for (const step of steps) assert.match(fact.claim, step);
    const [anchor] = fact.sources.map((source) => new URL(source).hash);
    assert.ok(anchor);
    assert.ok(model.sections.some(({ heading }) => heading === (lang === 'en' ?
      'Travel tip — When a checkout fails' : 'Consejo de viaje — Si el cobro parece pendiente')));
  });
}

test('buildFacts promotes FAQs with stable ids and provenance', () => {
  const facts = buildFacts(makeEntry(), 'guides');
  assert.equal(facts.length, 2);
  assert.equal(facts[0].id, 'sim-card.faq.1');
  assert.equal(facts[1].id, 'sim-card.faq.2');
  assert.equal(facts[0].confidence, 'audited');
  assert.equal(facts[0].verified_at, '2026-10-08');
  assert.equal(facts[0].stale_after, '2027-01-06');
  assert.deepEqual(facts[0].sources, ['https://example.com/a', 'https://example.com/b']);
  assert.equal(facts[0].page_json_url, `${SITE}/guides/sim-card.json`);
});

test('buildFacts tolerates malformed FAQ entries', () => {
  const entry = makeEntry({ faqs: [{ q: 'Q?', a: 'A.' }, { q: null, a: 'x' }, null] });
  const facts = buildFacts(entry, 'guides');
  assert.equal(facts.length, 1);
  assert.equal(facts[0].id, 'sim-card.faq.1');
});

test('English and Spanish FAQ endpoints cannot overwrite each other', () => {
  const english = buildPageModel(makeEntry(), 'guides');
  const spanish = buildPageModel(makeEntry({
    faqs: [{ q: '¿Necesito una VPN?', a: 'Normalmente no.' }],
  }), 'guidesEs');
  const allFacts = [...english.facts, ...spanish.facts];
  assert.equal(new Set(allFacts.map(f => f.id)).size, allFacts.length);
  assert.equal(english.facts[0].id, 'sim-card.faq.1');
  assert.equal(spanish.facts[0].id, 'es.sim-card.faq.1');
  assert.equal(buildFactDetail(english, 'sim-card.faq.1').fact.question, 'Do I need a VPN?');
  assert.equal(buildFactDetail(spanish, 'es.sim-card.faq.1').fact.question, '¿Necesito una VPN?');
  assert.equal(buildFactDetail(spanish, 'sim-card.faq.1'), null);
});

test('buildPageModel carries urls, dates, sections and facts', () => {
  const model = buildPageModel(makeEntry(), 'guides');
  assert.equal(model.schema_version, SCHEMA_VERSION);
  assert.equal(model.url, `${SITE}/guides/sim-card/`);
  assert.equal(model.json_url, `${SITE}/guides/sim-card.json`);
  assert.equal(model.markdown_url, `${SITE}/guides/sim-card.md`);
  assert.equal(model.lang, 'en');
  assert.equal(model.last_verified, '2026-10-08');
  assert.equal(model.stale_after, '2027-01-06');
  assert.equal(model.fact_count, 2);
  assert.equal(model.sections.length, 2);
  assert.match(model.content_hash, /^sha256:/);
});

test('Spanish pages get an /es/ route and no markdown endpoint', () => {
  const model = buildPageModel(makeEntry(), 'guidesEs');
  assert.equal(model.url, `${SITE}/es/guides/sim-card/`);
  assert.equal(model.json_url, `${SITE}/es/guides/sim-card.json`);
  assert.equal(model.markdown_url, null);
  assert.equal(model.lang, 'es');
});

test('pageUrls follow the collection routes', () => {
  assert.equal(pageUrl('guides', 'x'), `${SITE}/guides/x/`);
  assert.equal(pageUrl('apps', 'x'), `${SITE}/apps/x/`);
  assert.equal(pageJsonUrl('guidesEs', 'x'), `${SITE}/es/guides/x.json`);
  assert.equal(pageMarkdownUrl('apps', 'x'), `${SITE}/apps/x.md`);
});

test('buildPagesIndex is compact, sorted, and excludes full facts', () => {
  const models = [
    buildPageModel(makeEntry(), 'guides'),
    buildPageModel(makeEntry({ title: 'Alipay' }), 'apps'),
  ];
  const index = buildPagesIndex(models, { generatedAt: '2026-10-19T00:00:00.000Z' });
  assert.equal(index.schema_version, SCHEMA_VERSION);
  assert.equal(index.count, 2);
  assert.equal(index.generated_at, '2026-10-19T00:00:00.000Z');
  assert.equal(index.pages[0].url, `${SITE}/apps/sim-card/`);
  assert.ok(!('facts' in index.pages[0]), 'index must not inline facts');
  assert.equal(index.pages[0].fact_count, 2);
});

test('buildFactDetail returns one fact plus its page, null when unknown', () => {
  const model = buildPageModel(makeEntry(), 'guides');
  const detail = buildFactDetail(model, 'sim-card.faq.2');
  assert.equal(detail.fact.claim, 'About 5 GB per 10 days.');
  assert.equal(detail.page.slug, 'sim-card');
  assert.equal(detail.page.confidence, 'audited');
  assert.equal(buildFactDetail(model, 'nope'), null);
});

test('a historical reader question keeps its number and links to the visible guidance', async () => {
  const { buildReaderGuidanceDetails } = await import('../src/lib/facts.mjs');
  const model = { lang: 'es', slug: 'city-guides', url: 'https://chinaguide.ai/es/guides/city-guides/', title: 'Ciudades' };
  const question = '¿Cuántos días necesito?';
  const body = '- ' + question + ' — Prueba dos ciudades en una semana. [Ruta](#ruta)';
  const [detail] = buildReaderGuidanceDetails(model, body, { [question]: 3 });
  assert.equal(detail.fact.id, 'es.city-guides.faq.3');
  assert.equal(detail.fact.type, 'reader_guidance');
  assert.equal(detail.fact.claim, 'Prueba dos ciudades en una semana.');
  assert.deepEqual(detail.fact.sources, [model.url + '#ruta']);
  assert.equal(detail.fact.verified_at, null);
  assert.throws(() => buildReaderGuidanceDetails(model, '', { [question]: 3 }), /Missing reader answer/);
});

test('country examples and the unilateral waiver use the same deadline in each language', () => {
  const en = matter(readFileSync('src/content/guides/visa-types.md', 'utf8'));
  const rules = en.data.policy_rules[5].filter(rule => rule.scheme === 'unilateral');
  const dated = rules.filter(rule => rule.effective_until === '2028-12-31');
  const codes = dated.flatMap(rule => rule.applies_to.passport_nationalities);
  assert.equal(new Set(codes).size, 49);
  for (const code of ['JP', 'DE', 'FR', 'GB', 'AU', 'CA', 'KR', 'RU']) assert.ok(codes.includes(code));
  assert.deepEqual(rules.filter(rule => rule.end_status === 'no_fixed_end')
    .flatMap(rule => rule.applies_to.passport_nationalities), ['BN']);

  for (const [dir, collection, deadline] of [
    ['', 'guides', /2028-12-31/],
    ['zh/', 'guidesZh', /2028-12-31/],
    ['es/', 'guidesEs', /31 de diciembre de 2028/],
  ]) {
    const id = 'china-entry-country-rules';
    const { data, content } = matter(readFileSync(`src/content/guides/${dir}${id}.md`, 'utf8'));
    const fact = buildFacts({ id, data }, collection).find(item => item.id.endsWith('.faq.1'));
    assert.match(content, deadline);
    assert.match(fact.claim, deadline);
    assert.doesNotMatch(content + fact.claim, /2026-12-31|31 de diciembre de 2026/);
    assert.equal(fact.verified_at, '2026-12-22');
    assert.ok(fact.sources.includes(dated[0].sources[0]));
  }
});
