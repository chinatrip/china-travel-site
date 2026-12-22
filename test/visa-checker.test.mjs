import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import matter from 'gray-matter';
import { agreements, passports, sources, screen, transit, unilateralByPassport } from '../src/lib/visa-checker.mjs';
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

// Compare visible text, so putting a link or emphasis around a copied answer
// cannot disguise it. Semantic grounding is reviewed separately in CI.
const visibleText = text => text
  .replace(/\[\[wiki\/[^|]+\|([^\]]+)\]\]/g, '$1')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[*_\s]/g, '').toLowerCase();

test('FAQs paraphrase the guide, keep numeric details grounded and preserve bilingual provenance', () => {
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
      const body = visibleText(content);
      const numbers = new Set(body.match(/\d+(?:\.\d+)?%?/g));
      for (const { q, a } of data.faqs) {
        assert.ok(a.trim() && !body.includes(visibleText(a)), slug + ': copied answer to ' + q);
        for (const sentence of a.split(/(?<=[.!?。！？])\s*/u)) {
          const text = visibleText(sentence);
          if (text.length >= 14) assert.ok(!body.includes(text), slug + ': copied sentence ' + sentence);
        }
        for (const n of visibleText(a).match(/\d+(?:\.\d+)?%?/g) ?? []) {
          assert.ok(numbers.has(n), slug + ': missing ' + n + ' for ' + q);
        }
      }
    }
    const provenance = page => page.data.faqs.map(f => [f.fact_number, f.sources, f.checked_at]);
    assert.deepEqual(provenance(original), provenance(translated));
  }
});

test('all checker passport links lead to a pair of guides', () => {
  assert.equal(new Set(Object.values(passports)).size, 18);
  for (const name of Object.values(passports)) {
    for (const prefix of ['', 'zh/']) assert.ok(guide(prefix + 'passport-' + name).data.title);
  }
});

test('both editions put practical links and transport choices in the guide body', () => {
  for (const prefix of ['', 'zh/']) {
    function needs(slug, ...targets) {
      const { content } = guide(prefix + slug);
      for (const target of targets) assert.ok(content.includes(target), prefix + slug + ': missing ' + target);
    }
    const checker = '/' + prefix + 'tools/visa-checker/';
    for (const slug of Object.keys(airports)) {
      needs(slug, checker, sources.transit, 'china-transit-area-check', 'china-arrival-card',
        'https://s.nia.gov.cn/zwfwpt/foreignBus/arrival-card/apply', 'Temporary Entry Permit', '|---|---|---|');
    }
    for (const app of ['whatsapp', 'gmail', 'social-media']) {
      needs(app + '-in-china', 'vpn-or-esim', 'internet-connectivity');
    }
    needs('gmail-in-china', 'https://myaccount.google.com/two-step-verification/backup-codes');
    needs('uber-in-china', 'https://www.uber.com/gb/en/r/cities/', 'didi.md');
    needs('passport-new-zealand', 'https://www.safetravel.govt.nz/register');
    needs('passport-thailand', checker, sources.transit);
    needs('apple-pay-in-china', '200', '3%', 'payment-failures');
  }
});
