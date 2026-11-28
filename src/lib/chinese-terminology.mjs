// Compare the English and Chinese in the same reader-visible unit. URLs are
// evidence links, not mentions of the organisations that own their domains.
const rules = [
  [/\bNational Immigration Administration\b/i, /国家移民管理局/, '国家移民管理局'],
  [/\bMinistry of Public Security\b/i, /公安部/, '公安部'],
  [/\bPeople['’]s Bank of China\b|\bPBOC\b/i, /中国人民银行|人民银行/, '中国人民银行'],
  [/\bState Taxation Administration\b/i, /国家税务总局/, '国家税务总局'],
  [/\bForeign Permanent Resident ID Card\b/i, /外国人永久居留身份证/, '外国人永久居留身份证'],
  [/\bMainland Travel Permit for Hong Kong and Maca[ou] Residents\b/i, /港澳居民来往内地通行证/, '港澳居民来往内地通行证'],
  [/\bMainland Travel Permit for Hong Kong and Maca[ou] Residents\s*\(non-Chinese citizens\)/i, /港澳居民来往内地通行证[（(]非中国籍[）)]/, '港澳居民来往内地通行证（非中国籍）'],
  [/\bMainland Travel Permit for Taiwan Residents\b/i, /台湾居民来往大陆通行证/, '台湾居民来往大陆通行证'],
  [/\bthird country (?:or|\/) (?:a )?region\b/i, /第三(?:个)?国(?:家)?(?:或|（或）|\/)地区|第三国[（(]地区[）)]/, '第三国或地区'],
  [/\b(?:mainland Chin(?:a|ese)|Chinese mainland)\b/i, /内地|大陆/, '中国内地／中国大陆'],
  [/\bHong Kong\b/i, /香港|港澳|港珠澳|港铁|广深港/, '香港'],
  [/\bMaca[ou]\b/i, /澳门|港澳|港珠澳/, '澳门'],
  [/\bTaiwan\b/i, /台湾|台胞证/, '台湾'],
];

const wrongAgency = /(?:国家|中央|中国)(?:情报(?:机构|部门|局|署)|安全部|调查局)/;
const intelligenceInSource = /\b(?:intelligence|national investigation agency|ministry of state security)\b/i;
const regionAsCountry = /(?:香港|澳门|台湾)(?:(?:、|和|及|与|或)(?:香港|澳门|台湾))*(?:这[三个两]*|均为|都是|是一个)国家/;
function prose(text) {
  return String(text ?? '').replace(/https?:\/\/[^\s)）]+|\b(?:[\w-]+\.)+[\w-]+(?:\/[^\s)）]*)?/gi, ' ');
}

export function terminologyErrors(english, chinese) {
  const source = prose(english);
  const translation = prose(chinese);
  const errors = [];
  // In this corpus NIA is the immigration authority. Keep another authority's
  // explicitly expanded acronym meaningful when a future page quotes one.
  if (/\bNIA\b/.test(source) && !intelligenceInSource.test(source)
      && !/国家移民管理局|移民局\s*12367/.test(translation)) {
    errors.push('请核对 NIA 在本段的指代（国家移民管理局）');
  }
  for (const [when, expected, term] of rules) {
    if (when.test(source) && !expected.test(translation)) errors.push('应核对译名「' + term + '」');
  }
  if (wrongAgency.test(translation) && !intelligenceInSource.test(source)) {
    errors.push('译文引入了原文没有的情报、调查或国家安全机构');
  }
  if (regionAsCountry.test(translation) && /Hong Kong|Maca[ou]|Taiwan/i.test(source)) {
    errors.push('请核对国家和地区的指代范围');
  }
  return errors;
}

export function checkTerminology(english, chinese, location) {
  const errors = terminologyErrors(english, chinese);
  if (errors.length) throw new Error(location + ' — ' + errors.join('；') + '\nEN ' + english + '\nZH ' + chinese);
}
