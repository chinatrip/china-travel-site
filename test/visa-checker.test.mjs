import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import matter from 'gray-matter';
import { agreements, screen, transit, unilateralByPassport } from '../src/lib/visa-checker.mjs';
import { airports, services } from '../src/lib/travel-topics.mjs';

const read = name => readFileSync('src/content/' + name, 'utf8');
const guide = slug => matter(read('guides/' + slug + '.md'));
const waivers = unilateralByPassport(guide('visa-types').data.policy_rules);
const check = (code, days = 7, onward = false, date = '2027-04-01') =>
  screen({ code, days, onward, date, unilateral: waivers[code] });

test('MFA extension covers 49 ordinary passports and leaves Brunei undated', () => {
  const expected = 'FR DE IT ES NL CH IE HU AT BE LU NZ AU PL PT GR CY SI SK NO FI DK IS AD MC LI KR BG RO HR ME MK MT EE LV JP BR AR CL PE UY SA OM KW BH RU SE CA GB';
  assert.deepEqual(Object.keys(waivers).sort(), [...expected.split(' '), 'BN'].sort());
  for (const code of expected.split(' ')) {
    assert.equal(check(code, 30, false, '2028-12-31'), 'unilateral', code);
    assert.equal(check(code, 31), 'long', code);
    assert.equal(check(code, 1, false, '2029-01-01'), 'outside', code);
  }
  assert.equal(check('BN', 30, false, '2029-01-01'), 'unilateral');
});

test('transit requires confirmed onward routing, eligible passport and correct duration', () => {
  assert.equal(transit.size, 57);
  for (const code of ['US', 'VN', 'KG', 'ID', 'MX', 'CZ', 'LT', 'UA']) {
    assert.equal(check(code, 10, true), 'transit');
    assert.equal(check(code, 11, true), 'longTransit');
    assert.equal(check(code, 3, false), 'return');
  }
  assert.equal(check('IN', 3, true), 'visa');
  assert.equal(transit.has('TH'), false);
  assert.equal(transit.has('LI'), false);
  assert.equal(check('BR', 5, true), 'unilateral');
  assert.equal(check('other'), 'manual');
  for (const days of [NaN, 0, 1.5, -2]) assert.equal(check('FR', days), 'incomplete');
});

test('treaty limits distinguish calendar years, rolling periods, calendar months and visits', () => {
  assert.equal(Object.keys(agreements).length, 29);
  assert.equal(check('SM'), 'months');
  assert.equal(agreements.BY.annual, true);
  for (const code of ['MY','TH','UZ','KZ']) assert.equal(agreements[code].rolling, true);
  for (const [code, rule] of Object.entries(agreements)) {
    if (rule.months) continue;
    const limit = ['AL','AM','BA'].includes(code) ? 90 : code === 'MU' ? 60 : 30;
    assert.equal(check(code, limit), 'bilateral', code);
    assert.equal(check(code, limit + 1), 'long', code);
  }
});

test('native guide FAQs quote their own body and translations preserve sources and numbers', () => {
  const countries = ['brazil','spain','italy','netherlands','new-zealand','russia','malaysia','thailand'];
  const slugs = [...countries.map(name => 'passport-' + name), ...Object.keys(airports), ...Object.keys(services)];
  assert.equal(new Set(slugs).size, 18);
  const tracked = JSON.parse(read('wiki-sync-state.json')).pages;
  for (const slug of slugs) {
    assert.ok(!tracked['guides/' + slug + '.md']);
    const original = guide(slug);
    const translated = guide('zh/' + slug);
    for (const { data, content } of [original, translated]) {
      assert.ok(data.description.length >= 50 && data.description.length <= 180, slug);
      assert.ok(data.faqs.length >= 4, slug);
      assert.equal(new Set(data.faqs.map(f => f.q)).size, data.faqs.length);
      for (const faq of data.faqs) assert.ok(content.includes(faq.a), slug + ': ' + faq.q);
    }
    const provenance = page => page.data.faqs.map(f => [f.fact_number, f.sources, f.checked_at]);
    assert.deepEqual(provenance(original), provenance(translated));
  }
});
