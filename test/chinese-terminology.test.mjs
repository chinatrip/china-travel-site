import { test } from 'node:test';
import assert from 'node:assert/strict';
import { terminologyErrors } from '../src/lib/chinese-terminology.mjs';

test('NIA in immigration guidance uses the agency name even if a nearby mention is correct', () => {
  for (const name of ['National Immigration Administration', 'NIA']) {
    assert.deepEqual(terminologyErrors(name, '国家移民管理局'), []);
    assert.ok(terminologyErrors(name, '国家情报机构').length);
    assert.ok(terminologyErrors(name, '国家移民管理局和国家情报局').length);
  }
  assert.deepEqual(terminologyErrors('NIA 12367 app', '“移民局12367”应用'), []);
  assert.deepEqual(terminologyErrors('See en.nia.gov.cn', '见 en.nia.gov.cn'), []);
  assert.deepEqual(terminologyErrors('National Investigation Agency (NIA)', '国家调查局'), []);
});

test('distinguishes similar permits, regional scope and financial institutions', () => {
  for (const [source, good, bad] of [
    ['Mainland Travel Permit for Hong Kong and Macao Residents (non-Chinese citizens)', '港澳居民来往内地通行证（非中国籍）', '港澳居民来往内地通行证'],
    ['Mainland Travel Permit for Taiwan Residents', '台湾居民来往大陆通行证', '往来台湾通行证'],
    ['Foreign Permanent Resident ID Card', '外国人永久居留身份证', '外国人居留许可'],
    ['to a third country or region', '前往第三国或地区', '前往第三国'],
    ['People’s Bank of China', '中国人民银行', '中国银行'],
    ['between mainland China and Hong Kong', '往返中国内地与香港', '往返中国与香港'],
    ['Hong Kong, Macao and Taiwan residents', '港澳及台湾居民', '港澳居民'],
  ]) {
    assert.deepEqual(terminologyErrors(source, good), []);
    assert.ok(terminologyErrors(source, bad).length);
  }
  assert.deepEqual(terminologyErrors('a national intelligence agency', '国家情报机构'), []);
  assert.deepEqual(terminologyErrors('Bank of China', '中国银行'), []);
  assert.ok(terminologyErrors('Hong Kong, Macao and Taiwan residents', '香港、澳门和台湾这三个国家的居民').length);
});
