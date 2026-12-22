// Ordinary passports, tourism in mainland China. Each agreement is inbound.
// Never infer a stay from the reciprocal allowance for Chinese visitors abroad.
export const lastVerified = '2026-12-22';
export const sources = {
  extension: 'https://www.mfa.gov.cn/wjbzwfwpt/kzx/tzgg/202612/t20261201_12070696.html',
  unilateral: 'https://www.nia.gov.cn/n741440/n741577/c1829939/content.html',
  bilateral: 'https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html',
  transit: 'https://www.nia.gov.cn/n741440/n741577/c1731205/content.html',
  conditions: 'https://www.nia.gov.cn/n741440/n741542/c1751080/content.html',
  regions: 'https://www.safe.gov.cn/safe/file/file/20260710/56639663fdce4d2f9635da58de58b37b.pdf#page=18',
  visa: 'https://consular.mfa.gov.cn/VISA/',
};

export const agreements = {
  AE: { days: 30, source: 'https://ae.china-embassy.gov.cn/lsyw/zytz/202612/t20261211_12077929.htm' },
  AG: { days: 30, rolling: true, source: 'https://ag.china-embassy.gov.cn/chn/lsfw/zytz/202404/t20240429_11291150.htm' },
  AL: { days: 90, rolling: true, source: 'https://al.china-embassy.gov.cn/lsfw/lszj/lhqz/202303/t20230301_11033372.htm' },
  AM: { days: 90, rolling: true, source: 'https://am.china-embassy.gov.cn/lsqw/lszj/fhqz/202502/t20250221_11560280.htm' },
  AZ: { days: 30, rolling: true, source: 'https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/asbj_645896/rjjl_645906/qzrj_645908/201109/t20110908_933651.shtml' },
  BA: { days: 90, rolling: true, source: 'https://ba.china-embassy.gov.cn/qzfw/201805/t20180528_2317748.htm' },
  BB: { days: 30, source: 'https://treaty.mfa.gov.cn/tykfiles/20211123/1637651289103.pdf#page=1' },
  BS: { days: 30, source: 'https://bs.china-embassy.gov.cn/eng/sggg/202601/t20260101_11796767.htm' },
  BY: { days: 30, annual: true, source: 'https://by.china-embassy.gov.cn/chn/lsfw/lingshizhengjian/laihuaqianzheng/202611/t20261102_12051687.htm' },
  DM: { days: 30, source: 'https://dm.china-embassy.gov.cn/lsyw/lszj/qz/202303/t20230317_11043343.htm' },
  EC: { days: 30, source: 'https://treaty.mfa.gov.cn/tykfiles/20210712/1626076687819.pdf#page=2' },
  FJ: { days: 30, source: 'https://treaty.mfa.gov.cn/tykfiles/20180718/1531877038138.pdf#page=1' },
  GD: { days: 30, source: 'https://gd.china-embassy.gov.cn/eng/zggmfw_1/zgqz/202604/t20260416_11892724.htm' },
  GE: { days: 30, rolling: true, source: 'https://ge.china-embassy.gov.cn/chn/lsfw/202405/t20240527_11312566.htm' },
  KZ: { days: 30, rolling: true, source: 'https://kz.china-embassy.gov.cn/lsfw/zhengjian/qianzheng/202604/t20260424_11899223.htm' },
  MU: { days: 60, source: 'https://mu.china-embassy.gov.cn/eng/lsfw/visa/201706/t20170601_6782717.htm' },
  // The Maldivian MFA confirms 30 days but sometimes blocks automated requests.
  // https://foreign.gov.mv/index.php/en/consular/for-maldivian/visa-information/visa/china
  MV: { days: 30, source: 'https://mv.china-embassy.gov.cn/eng/lsfw/fac/' },
  MY: { days: 30, rolling: true, source: 'https://my.china-embassy.gov.cn/eng/fwzc/lsyw/qz/202508/t20250801_11681401.htm' },
  QA: { days: 30, source: 'https://qa.china-embassy.gov.cn/chn/lsfw/lszj/fhqz/202611/t20261102_12051036.htm' },
  RS: { days: 30, source: 'https://treaty.mfa.gov.cn/tykfiles/20211123/1637650229386.pdf#page=1' },
  SB: { days: 30, rolling: true, source: 'https://sb.china-embassy.gov.cn/lsfw/lszytz/202412/t20241228_11522971.htm' },
  SC: { days: 30, source: 'https://sc.china-embassy.gov.cn/eng/ywzn/lsfw/201306/t20130625_8137442.htm' },
  SG: { days: 30, source: 'https://sg.china-embassy.gov.cn/eng/lsfwx/va/zgqz/202609/t20260918_12025190.htm' },
  SM: { months: 3, source: 'https://treaty.mfa.gov.cn/tykfiles/20180718/1531876592724.pdf#page=1' },
  SR: { days: 30, source: 'https://sr.china-embassy.gov.cn/sbgxyw/202105/t20210501_9054752.htm' },
  TH: { days: 30, rolling: true, source: 'https://th.china-embassy.gov.cn/chn/zgqz/zytz/202401/t20240129_11235311.html' },
  TO: { days: 30, source: 'https://cs.mfa.gov.cn/zggmcg/ljmdd/dyz_658636/tj_660002/fwxx/201608/t20160815_955386.shtml' },
  UZ: { days: 30, rolling: true, source: 'https://uz.china-embassy.gov.cn/lsfw/lstz/202505/t20250523_11631125.htm' },
  WS: { days: 30, rolling: true, source: 'https://cs.mfa.gov.cn/zytz/202607/t20260721_11988495.html' },
};

// NIA, 20 August 2026. Regions are listed in the order of the official table.
export const transit = new Set([
  ...'AT BE CZ DK EE FI FR DE GR HU IS IT LV LT LU MT NL PL PT SK SI ES SE CH MC RU GB IE CY BG RO UA RS HR BA ME MK AL BY NO'.split(' '),
  ...'US CA BR MX AR CL AU NZ KR JP SG BN AE QA ID VN KG'.split(' '),
]);

export const passports = {
  AU: 'australia', BR: 'brazil', CA: 'canada', FR: 'france', DE: 'germany',
  IN: 'india', IT: 'italy', JP: 'japan', MY: 'malaysia', NL: 'netherlands',
  NZ: 'new-zealand', RU: 'russia', SG: 'singapore', KR: 'south-korea',
  ES: 'spain', TH: 'thailand', GB: 'united-kingdom', US: 'united-states',
};

// Feed the build from the same audited policy_rules used in the visa facts API.
export function unilateralByPassport(rules) {
  return Object.fromEntries(Object.values(rules).flat()
    .filter(rule => rule.scheme === 'unilateral' && rule.applies_to.purposes.includes('tourism'))
    .flatMap(rule => rule.applies_to.passport_nationalities.map(code => [code, {
      days: rule.applies_to.max_stay_days, start: rule.effective_from, end: rule.effective_until,
    }])));
}

export function screen({ code, days, onward, date, unilateral }) {
  if (!code || !Number.isSafeInteger(days) || days < 1 || !date || date < lastVerified) return 'incomplete';
  if (code === 'other') return 'manual';
  if (unilateral && (date < unilateral.start || (unilateral.end && date > unilateral.end))) return 'outside';
  if (unilateral && days <= unilateral.days) return 'unilateral';
  const agreement = agreements[code];
  if (agreement?.months) return 'months';
  if (agreement && days <= agreement.days) return 'bilateral';
  if (unilateral || agreement) return 'long';
  if (!transit.has(code)) return 'visa';
  if (!onward) return 'return';
  return days <= 10 ? 'transit' : 'longTransit';
}
