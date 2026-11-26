// Run after the production build. Compare the actual reader-visible FAQ with
// the structured data and the addressable facts, including legacy lookup URLs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';
import { alternatesFor } from '../src/lib/i18n.mjs';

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

const indexed = json('api/v1/pages.json').pages;
const sources = indexed.filter((p) => p.lang === 'en');
const chinese = indexed.filter((p) => p.lang === 'zh-CN');
const expected = new Set(sources.map((p) => p.url.replace(site, site + '/zh')));
for (const page of chinese) assert.ok(expected.delete(page.url), 'Orphan or duplicate translation: ' + page.url);
if (process.argv.includes('--full-coverage')) assert.deepEqual([...expected], [], 'Published pages awaiting translation');
const searchPath = '/zh/search/';
const routes = ['/', '/guides/', '/apps/', '/search/', '/checklist/', '/about/', '/editorial-policy/', '/updates/'].map(p => '/zh' + p);
routes.push(...chinese.map(p => new URL(p.url).pathname));
const sitemapIndex = read('sitemap-index.xml');
const sitemap = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => read(new URL(m[1]).pathname)).join('');
let facts = 0;
for (const route of routes) {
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
  const prose = html.find(n => attr(n, 'class')?.split(/\s+/).includes('prose'));
  assert.ok(prose, route);
  assert.doesNotMatch(text(prose), /\*\*/, route + ' contains an unrendered bold delimiter');
  assert.equal(model.lang, 'zh-CN');
  assert.equal(model.facts.length, source.facts.length, route);
  assert.equal(model.last_verified, source.last_verified, route);
  for (const url of source.sources) assert.ok(model.sources.includes(url), route + ' source ' + url);
  const schema = html.filter(n => n.tagName === 'script' && attr(n, 'type') === 'application/ld+json')
    .map(n => JSON.parse(text(n))).find(s => s['@type'] === 'FAQPage');
  const qa = html.filter(n => n.tagName === 'dt' || n.tagName === 'dd').map(n => text(n).trim());
  assert.deepEqual(qa, model.facts.flatMap(f => [f.question, f.claim]), route);
  assert.deepEqual(schema?.mainEntity.map(f => [f.name, f.acceptedAnswer.text]) ?? [],
    model.facts.map(f => [f.question, f.claim]), route);
  for (const [i, fact] of model.facts.entries()) {
    assert.equal(fact.id, ['zh-CN', route.split('/')[2], model.slug, 'faq', i + 1].join('.'));
    const detail = json('api/v1/facts/' + fact.id + '.json');
    assert.equal(detail.page.url, page.url);
    assert.deepEqual(detail.fact, fact);
    facts++;
  }
}
assert.equal(json('api/v1/facts/visa-types.faq.1.json').page.collection, 'guidesEs');
assert.match(attr(elements(searchPath).find(n => attr(n, 'name') === 'robots'), 'content'), /noindex/);
console.log(`Verified ${routes.length} Chinese routes, ${chinese.length} translated articles and ${facts} addressable FAQ answers.`);
