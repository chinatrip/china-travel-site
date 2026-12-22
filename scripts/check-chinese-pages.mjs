// Run after the production build. Compare the actual reader-visible FAQ with
// the structured data and the addressable facts, including legacy lookup URLs.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';
import { alternatesFor } from '../src/lib/i18n.mjs';
import { checkTerminology } from '../src/lib/chinese-terminology.mjs';
import { itemsForChecklist } from '../src/lib/checklist-items.mjs';

const site = 'https://chinaguide.ai';
const dist = 'dist';
const read = (path) => readFileSync(join(dist, path), 'utf8');
const json = (path) => JSON.parse(read(path));
const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
const text = (node) => node.value ?? (node.childNodes ?? []).map(text).join('');
const nodes = new Map();
function elements(path) {
  if (!nodes.has(path)) {
    const found = [];
    function visit(node) {
      if (node.tagName) found.push(node);
      node.childNodes?.forEach(visit);
    }
    visit(parse(read(join(path, 'index.html'))));
    nodes.set(path, found);
  }
  return nodes.get(path);
}

function descendants(node) {
  return (node.childNodes ?? []).flatMap(child =>
    child.tagName ? [child, ...descendants(child)] : []);
}

const articleBlocks = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'blockquote', 'ul', 'ol', 'li',
  'table', 'thead', 'tbody', 'tr', 'td', 'th', 'pre', 'hr', 'img',
]);

// Compare the rendered pages in reading order, including the target section
// of a link when the English and Chinese headings have different anchor IDs.
function linkTarget(node, route) {
  const href = attr(node, 'href');
  const url = new URL(href, site + route);
  if (url.origin !== site) return url.href;
  const path = url.pathname.replace(/^\/zh\//, '/');
  if (!url.hash || !url.pathname.endsWith('/')) return path + url.search + url.hash;
  const fragment = decodeURIComponent(url.hash.slice(1));
  const headings = elements(url.pathname).filter(n => /^h[1-6]$/.test(n.tagName));
  const ordinal = headings.findIndex(n => attr(n, 'id') === fragment);
  return path + url.search + '#' + (ordinal >= 0 ? 'heading-' + ordinal : fragment);
}

function compareTranslation(route, article) {
  const original = route.slice(3) || '/';
  const readerText = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'li', 'th', 'td', 'a', 'label', 'option', 'button']);
  function units(path) {
    const root = elements(path).find(n => article
      ? attr(n, 'class')?.split(/\s+/).includes('prose')
      : n.tagName === 'main');
    assert.ok(root, path);
    const entries = descendants(root);
    // Country names use each locale's own collation. Compare by ISO code.
    if (path.endsWith('/tools/visa-checker/')) {
      const options = entries.filter(n => n.tagName === 'option' && attr(n, 'value')?.length === 2 && /^[A-Z]{2}$/.test(attr(n, 'value')));
      const sorted = [...options].sort((a,b) => attr(a, 'value').localeCompare(attr(b, 'value')));
      const indexes = options.map(option => entries.indexOf(option));
      indexes.forEach((index, i) => { entries[index] = sorted[i]; });
    }
    const blocks = entries.filter(n => article
      ? articleBlocks.has(n.tagName)
      : !['script', 'style'].includes(n.tagName));
    const structure = {
      blocks: blocks.map(n => article ? n.tagName : [n.tagName, attr(n, "class"), attr(n, "type"), attr(n, "value")]),
      links: entries.filter(n => n.tagName === "a").map(n => linkTarget(n, path)),
    };
    return { structure, copy: entries.filter(n => readerText.has(n.tagName)) };
  }
  const english = units(original);
  const chinese = units(route);
  assert.deepEqual(chinese.structure, english.structure, "English/Chinese page structure or links: " + route);
  assert.equal(chinese.copy.length, english.copy.length, route + " text block count");
  chinese.copy.forEach((node, i) => {
    checkTerminology(text(english.copy[i]), text(node), route + " " + node.tagName + "[" + i + "]");
  });
}

// The bot moved into the navigation. Assert on the actual page rather than
// dropping a subtree from the shared English / Chinese content comparison.
const bot = 'https://t.me/china_travel_guide_bot';
for (const path of ['/', '/zh/', '/es/']) {
  const cards = elements(path).filter(n => n.tagName === 'a' && attr(n, 'href') === bot);
  assert.equal(cards.length, path === '/' ? 1 : 0, path + ' Telegram link count');
  if (cards.length) {
    const images = descendants(cards[0]).filter(n => n.tagName === 'img').map(n => attr(n, 'src'));
    assert.ok(images.includes('/chinaguide-telegram-qr.png'), 'Clickable Telegram QR image');
    assert.ok(images.includes('/telegram-logo.svg'), 'Telegram logo');
  }
}
for (const path of ['/', '/zh/']) {
  const home = elements(path);
  const form = home.find(n => n.tagName === 'form' && attr(n, 'role') === 'search');
  assert.ok(form, path + ' search form');
  assert.equal(attr(form, 'action'), path + 'search/');
  assert.ok(descendants(form).some(n => attr(n, 'name') === 'q' && attr(n, 'type') === 'search'));
  const topics = home.filter(n => n.tagName === 'section' && attr(n, 'aria-labelledby')?.startsWith('guide-topic-'));
  assert.equal(topics.length, 5, path + ' topic sections');
  for (const topic of topics) {
    const links = descendants(topic).filter(n => n.tagName === 'a');
    assert.ok(links.length > 0 && links.length <= 10, 'Each guide topic must have 1–10 direct links');
    assert.ok(links.every(n => attr(n, 'href').startsWith(path + 'guides/')), path + ' localized guides');
  }
}

const indexed = json('api/v1/pages.json').pages;
const sources = indexed.filter((p) => p.lang === 'en');
const chinese = indexed.filter((p) => p.lang === 'zh-CN');
const expected = new Set(sources.map((p) => p.url.replace(site, site + '/zh')));
for (const page of chinese) assert.ok(expected.delete(page.url), 'Orphan or duplicate translation: ' + page.url);
if (process.argv.includes('--full-coverage')) assert.deepEqual([...expected], [], 'Published pages awaiting translation');
const searchPath = '/zh/search/';
const routes = ['/', '/guides/', '/apps/', '/search/', '/checklist/', '/tools/visa-checker/', '/about/', '/editorial-policy/', '/updates/'].map(p => '/zh' + p);
routes.push(...chinese.map(p => new URL(p.url).pathname));
const sitemapIndex = read('sitemap-index.xml');
const sitemap = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => read(new URL(m[1]).pathname)).join('');
let facts = 0;
for (const route of routes) {
  compareTranslation(route, /^\/zh\/(guides|apps)\/[^/]+\/$/.test(route));
  const html = elements(route);
  assert.equal(attr(html.find(n => n.tagName === 'html'), 'lang'), 'zh-CN', route);
  assert.equal(attr(html.find(n => attr(n, 'rel') === 'canonical'), 'href'), site + route);
  assert.equal(sitemap.includes('<loc>' + site + route + '</loc>'), route !== searchPath, route);
  const group = alternatesFor(route);
  for (const alternate of group) {
    const links = elements(alternate.path).filter(n => n.tagName === 'link' && attr(n, 'hreflang'));
    assert.deepEqual(links.map(n => [attr(n, 'hreflang'), attr(n, 'href')]).sort(),
      group.map(a => [a.hreflang, site + a.path]).sort(), alternate.path);
  }
  for (const link of html.filter(n => n.tagName === 'a')) {
    const href = attr(link, 'href');
    if (!href) continue;
    const target = new URL(href, site + route);
    if (target.origin !== site || !target.pathname.endsWith('/')) continue;
    const targetNodes = elements(target.pathname);
    if (target.hash) assert.ok(targetNodes.some(n => attr(n, 'id') === decodeURIComponent(target.hash.slice(1))), route + ' → ' + href);
  }
}
for (const page of chinese) {
  const route = new URL(page.url).pathname;
  const model = json(new URL(page.json_url).pathname);
  const html = elements(route);
  const source = json(new URL(page.json_url.replace('/zh/', '/')).pathname);
  for (const field of ['title', 'tldr']) checkTerminology(source[field], model[field], route + ' ' + field);
  const prose = html.find(n => attr(n, 'class')?.split(/\s+/).includes('prose'));
  assert.ok(prose, route);
  assert.doesNotMatch(text(prose), /\*\*/, route + ' contains an unrendered bold delimiter');
  assert.equal(model.lang, 'zh-CN');
  assert.equal(model.facts.length, source.facts.length, route);
  assert.equal(model.last_verified, source.last_verified, route);
  assert.deepEqual(model.sources, source.sources, route + ' sources');
  const schema = html.filter(n => n.tagName === 'script' && attr(n, 'type') === 'application/ld+json')
    .map(n => JSON.parse(text(n))).find(s => s['@type'] === 'FAQPage');
  const qa = html.filter(n => n.tagName === 'dt' || n.tagName === 'dd').map(n =>
    n.childNodes.filter(child => child.tagName !== 'span').map(text).join('').trim());
  const answerSources = html.filter(n => n.tagName === 'dd').map(n =>
    descendants(n).filter(child => child.tagName === 'a').map(child => attr(child, 'href')));
  assert.deepEqual(qa, model.facts.flatMap(f => [f.question, f.claim]), route);
  assert.deepEqual(schema?.mainEntity.map(f => [f.name, f.acceptedAnswer.text]) ?? [],
    model.facts.map(f => [f.question, f.claim]), route);
  for (const [i, fact] of model.facts.entries()) {
    checkTerminology(source.facts[i].question, fact.question, fact.id + ' question');
    checkTerminology(source.facts[i].claim, fact.claim, fact.id + ' answer');
    assert.equal(fact.id, 'zh-CN.' + route.split('/')[2] + '.' + source.facts[i].id);
    assert.deepEqual(fact.sources, source.facts[i].sources, fact.id);
    const sourceAnswer = elements(route.slice(3)).filter(n => n.tagName === 'dd')[i];
    assert.deepEqual(answerSources[i], descendants(sourceAnswer).filter(n => n.tagName === 'a').map(n => attr(n, 'href')), fact.id);
    assert.equal(fact.verified_at, source.facts[i].verified_at, fact.id);
    const detail = json('api/v1/facts/' + fact.id + '.json');
    assert.equal(detail.page.url, page.url);
    assert.deepEqual(detail.fact, fact);
    facts++;
  }
}
const englishItems = new Map(itemsForChecklist(false).map(item => [item.id, item]));
for (const item of itemsForChecklist(true)) {
  const source = englishItems.get(item.id);
  for (const field of ['title', 'description']) checkTerminology(source[field], item[field], 'checklist/' + item.id + ' ' + field);
}
// Alias questions and older answers retained as reader guidance are addressable
// even though they are deliberately absent from the page's verified FAQ array.
const translatedRoutes = new Set(chinese.map(p => new URL(p.url).pathname));
let historical = 0;
for (const file of readdirSync(join(dist, 'api/v1/facts'))) {
  if (!file.endsWith('.json') || file.startsWith('es.') || file.startsWith('zh-CN.')) continue;
  const en = json('api/v1/facts/' + file);
  if (!en.fact.canonical_id && en.fact.type !== 'reader_guidance') continue;
  const route = '/zh' + new URL(en.page.url).pathname;
  if (!translatedRoutes.has(route)) continue;
  const prefix = 'zh-CN.' + en.page.collection + '.';
  const zh = json('api/v1/facts/' + prefix + file);
  assert.equal(zh.page.url, site + route);
  assert.equal(zh.fact.id, prefix + en.fact.id);
  assert.equal(zh.fact.type, en.fact.type);
  checkTerminology(en.fact.question, zh.fact.question, zh.fact.id);
  checkTerminology(en.fact.claim, zh.fact.claim, zh.fact.id);
  if (en.fact.canonical_id) {
    assert.equal(zh.fact.canonical_id, prefix + en.fact.canonical_id);
    assert.equal(zh.fact.claim, json('api/v1/facts/' + zh.fact.canonical_id + '.json').fact.claim);
  } else {
    assert.equal(zh.fact.verified_at, null);
    assert.equal(zh.fact.sources.length, en.fact.sources.length);
    for (const reference of zh.fact.sources) {
      const url = new URL(reference);
      assert.equal(url.origin + url.pathname, zh.page.url);
      assert.ok(elements(route).some(n => attr(n, 'id') === decodeURIComponent(url.hash.slice(1))), reference);
    }
  }
  historical++;
}
const visaRules = json('api/v1/facts/visa-types.faq.5.json').fact.rules;
assert.ok(visaRules?.length, 'Visa waiver FAQ must publish its rules');
const extensionNotice = 'https://www.mfa.gov.cn/wjbzwfwpt/kzx/tzgg/202612/t20261201_12070696.html';
const ruleFor = country => {
  const matches = visaRules.filter(rule => rule.applies_to.passport_nationalities.includes(country));
  assert.equal(matches.length, 1, country + ' must resolve to one visa waiver rule');
  return matches[0];
};
for (const country of ['FR', 'RU']) {
  const rule = ruleFor(country);
  assert.ok(rule.sources.includes(extensionNotice));
  assert.equal(rule.end_status, 'dated');
  assert.ok(rule.effective_from && rule.effective_from <= '2027-01-01');
  assert.equal(rule.effective_until, '2028-12-31', country + ' last covered entry date');
}
for (const [country, status] of [['BN', 'no_fixed_end'], ['SG', 'not_stated']]) {
  assert.equal(ruleFor(country).end_status, status);
  assert.equal(ruleFor(country).effective_until, null);
}
for (const [prefix, collection] of [['', 'guides'], ['es.', 'guidesEs'], ['zh-CN.guides.', 'guidesZh']]) {
  assert.equal(json('api/v1/facts/' + prefix + 'visa-types.faq.1.json').page.collection, collection);
  const detail = json('api/v1/facts/' + prefix + 'visa-types.faq.5.json');
  const page = json(new URL(detail.page.json_url).pathname);
  assert.deepEqual(detail.fact.rules, visaRules, detail.fact.id + ' must publish the Wiki rules');
  assert.ok(detail.fact.sources.includes(extensionNotice), detail.fact.id + ' must cite the extension');
  assert.match(detail.fact.claim, /2028/, detail.fact.id + ' must explain the updated expiry');
  assert.deepEqual(page.facts.find(fact => fact.id === detail.fact.id), detail.fact);
}
assert.match(attr(elements(searchPath).find(n => attr(n, 'name') === 'robots'), 'content'), /noindex/);
console.log(`Verified ${routes.length} Chinese routes, ${chinese.length} translated articles, ${facts} FAQ answers and ${historical} historical question URLs.`);
