export const checklistItems = [
  // VISA
  { id: 'visa-free-confirm', category: 'visa', title: 'Confirm your visa-free eligibility', description: '50 countries qualify for 30-day unilateral visa-free entry to mainland China — check the current NIA list.', link: '/guides/visa-types/', conditions: { nationalities: ['visa-free-30'] }, priority: 'high' },
  { id: 'visa-transit-confirm', category: 'visa', title: 'Check 240-hour transit-free policy', description: 'US citizens can transit through China for up to 240 hours without a visa at 65 ports.', link: '/guides/visa-types/', conditions: { nationalities: ['transit-240'] }, priority: 'high' },
  { id: 'visa-apply', category: 'visa', title: 'Apply for a tourist (L) visa', description: 'Apply at your nearest Chinese embassy or consulate. Processing takes 4-7 business days.', link: '/guides/visa-types/', conditions: { nationalities: ['visa-required'] }, priority: 'high' },
  { id: 'passport-validity', category: 'visa', title: 'Check passport validity (6+ months)', description: 'Your passport must be valid for at least 6 months beyond your planned stay.', link: '/guides/visa-types/', priority: 'high' },
  { id: 'hotel-confirmation', category: 'visa', title: 'Print hotel booking confirmations', description: 'Immigration may ask for proof of accommodation at entry.', link: '/guides/accommodation/', priority: 'medium' },

  // CONNECTIVITY
  { id: 'esim-buy', category: 'connectivity', title: 'Buy an eSIM for China', description: 'Foreign eSIMs bypass the Great Firewall — no VPN needed. Airalo, Holafly, Ubigi are popular choices.', link: '/guides/sim-card/', conditions: { concerns: ['connectivity'] }, priority: 'high' },
  { id: 'vpn-setup', category: 'connectivity', title: 'Download and test a VPN', description: 'If using a local SIM, you need a VPN for Google, WhatsApp, Instagram, etc. Set up BEFORE arrival.', link: '/guides/internet-connectivity/', conditions: { concerns: ['connectivity'] }, priority: 'high' },
  { id: 'offline-maps', category: 'connectivity', title: 'Download Amap (offline maps)', description: 'Google Maps is blocked in China. Amap works offline and has English UI.', link: '/apps/amap/', conditions: { concerns: ['connectivity'] }, priority: 'medium' },
  { id: 'translation-app', category: 'connectivity', title: 'Install a translation app', description: 'Baidu Translate or Microsoft Translator work without VPN in China.', link: '/guides/internet-connectivity/', conditions: { concerns: ['connectivity'] }, priority: 'medium' },

  // PAYMENT
  { id: 'payment-learn', category: 'payment', title: 'Learn where each payment method works', description: 'Alipay/WeChat vs foreign card vs cash — which one works at taxis, metro, street stalls, hospitals, and government offices.', link: '/guides/mobile-payment/', conditions: { concerns: ['payment'] }, priority: 'high' },
  { id: 'alipay-setup', category: 'payment', title: 'Download Alipay and bind your card', description: 'Link an eligible international card. The standard fee is waived up to and including ¥200; above ¥200 it is 3% of the full transaction.', link: '/apps/alipay/', conditions: { concerns: ['payment'] }, priority: 'high' },
  { id: 'wechat-setup', category: 'payment', title: 'Download WeChat Pay and bind your card', description: 'Same fee structure as Alipay. WeChat is also essential for communication.', link: '/apps/wechat/', conditions: { concerns: ['payment'] }, priority: 'high' },
  { id: 'cash-prepare', category: 'payment', title: 'Bring some cash (¥500-1000)', description: 'Small vendors and some transport may not accept mobile pay. ATMs available at airports.', link: '/guides/foreign-exchange/', conditions: { concerns: ['payment'] }, priority: 'medium' },
  { id: 'bank-notify', category: 'payment', title: 'Notify your bank about China travel', description: 'Prevent your card from being blocked for suspicious foreign transactions.', link: '/guides/foreign-exchange/', conditions: { concerns: ['payment'] }, priority: 'medium' },

  // APPS
  { id: 'app-alipay', category: 'apps', title: 'Install Alipay', description: 'Essential for payments everywhere in China.', link: '/apps/alipay/', priority: 'high' },
  { id: 'app-wechat', category: 'apps', title: 'Install WeChat', description: 'Messaging, payments, mini-programs, and daily life in China.', link: '/apps/wechat/', priority: 'high' },
  { id: 'app-amap', category: 'apps', title: 'Install Amap (Gaode Maps)', description: 'Best navigation app in China. Google Maps does not work.', link: '/apps/amap/', priority: 'high' },
  { id: 'app-didi', category: 'apps', title: 'Install DiDi', description: 'Ride-hailing (like Uber). Works with Alipay/WeChat Pay.', link: '/apps/didi/', priority: 'medium' },
  { id: 'app-12306', category: 'apps', title: 'Install 12306 (train tickets)', description: 'Official China Railway booking app. Register with passport before departure.', link: '/apps/12306/', conditions: { concerns: ['transport'] }, priority: 'medium' },
  { id: 'app-meituan', category: 'apps', title: 'Install Meituan', description: 'Food delivery, hotel booking, bike rental. Often 20-30% cheaper than international OTAs.', link: '/apps/meituan/', priority: 'low' },

  // TRANSPORT
  { id: '12306-register', category: 'transport', title: 'Register on 12306 with your passport', description: 'Do this before arrival — verification can take 1-2 days.', link: '/apps/12306/', conditions: { concerns: ['transport'] }, priority: 'high' },
  { id: 'metro-payment', category: 'transport', title: 'Learn how to pay for metro rides', description: 'Most cities: Alipay QR code at turnstile, or buy single-journey tickets at machines.', link: '/guides/transportation/', conditions: { concerns: ['transport'] }, priority: 'medium' },
  { id: 'airport-transfer', category: 'transport', title: 'Plan airport-to-city transfer', description: 'Options: metro, airport bus, DiDi, or taxi. Metro is cheapest; DiDi is most convenient.', link: '/guides/transportation/', conditions: { concerns: ['transport'] }, priority: 'medium' },

  // ACCOMMODATION
  { id: 'hotel-foreigner', category: 'accommodation', title: 'Confirm hotel accepts foreigners', description: 'Not all hotels are licensed to host foreign guests. Verify before booking.', link: '/guides/accommodation/', conditions: { concerns: ['accommodation'] }, priority: 'high' },
  { id: 'passport-copy', category: 'accommodation', title: 'Prepare passport copies', description: 'Hotels photocopy your passport at check-in for police registration. Carry a spare copy.', link: '/guides/residence-registration/', conditions: { concerns: ['accommodation'] }, priority: 'medium' },

  // HEALTH & SAFETY
  { id: 'travel-insurance', category: 'health', title: 'Buy travel insurance', description: 'Cover medical emergencies and trip disruption. Check if it covers China specifically.', link: '/guides/health-medical/', conditions: { concerns: ['health'] }, priority: 'high' },
  { id: 'emergency-numbers', category: 'health', title: 'Save emergency numbers', description: 'Police: 110 | Ambulance: 120 | Fire: 119 | Your embassy number.', link: '/guides/emergency-safety/', conditions: { concerns: ['health'] }, priority: 'medium' },
  { id: 'vaccines-check', category: 'health', title: 'Check recommended vaccinations', description: 'Hepatitis A, Typhoid recommended. Rabies if visiting rural areas.', link: '/guides/health-medical/', conditions: { concerns: ['health'] }, priority: 'medium' },

  // TIBET SPECIAL
  { id: 'tibet-permit', category: 'visa', title: 'Apply for Tibet Travel Permit', description: 'Required for all foreign visitors. Must book through a licensed travel agency. Apply 20+ days ahead.', link: '/guides/tibet-permits/', conditions: { cities: ['tibet'] }, priority: 'high' },
  { id: 'tibet-altitude', category: 'health', title: 'Prepare for altitude sickness', description: 'Lhasa is 3,650m. Consider Diamox (prescription). Get travel insurance with evacuation cover.', link: '/guides/tibet-permits/', conditions: { cities: ['tibet'] }, priority: 'high' },
];

const chinese = {
  "visa-free-confirm": [
    "确认是否符合单方面免签条件",
    "根据护照签发国、旅行目的和停留时间，查看国家移民管理局最新名单。"
  ],
  "visa-transit-confirm": [
    "核对 240 小时过境免签条件",
    "核对护照、前往第三国或地区的联程客票、出入境口岸和允许停留的区域。"
  ],
  "visa-apply": [
    "办理旅游签证",
    "向受理你所在领区申请的使领馆或签证中心查询材料清单及办理时间。"
  ],
  "passport-validity": [
    "核对护照有效期",
    "检查旅行证件是否满足你的入境方式和签证申请要求。"
  ],
  "hotel-confirmation": [
    "保存住宿预订单",
    "入境时可能需要提供住宿地址或预订凭证。"
  ],
  "esim-buy": [
    "选择上网用的 eSIM",
    "确认手机支持 eSIM，并比较套餐的网络覆盖、漫游路径和流量。"
  ],
  "vpn-setup": [
    "出发前测试网络连接",
    "若使用本地 SIM 卡，提前确认所需的境外服务是否可用。"
  ],
  "offline-maps": [
    "下载离线地图",
    "可在高德地图中提前下载目的地的地图。"
  ],
  "translation-app": [
    "安装翻译工具",
    "提前试用百度翻译或微软翻译，保存常用地址和离线语言包。"
  ],
  "payment-learn": [
    "了解可用的付款方式",
    "查看出租车、地铁、商户和医院分别支持哪些银行卡、钱包或现金支付方式。"
  ],
  "alipay-setup": [
    "开通支付宝并绑定银行卡",
    "境外银行卡向商户付款，通常单笔不超过 200 元免手续费；超过 200 元按全额收取 3%，以付款页为准。"
  ],
  "wechat-setup": [
    "开通微信支付并绑定银行卡",
    "常规手续费与支付宝相同。首次绑定国际卡的优惠请以钱包显示为准。"
  ],
  "cash-prepare": [
    "准备少量人民币现金",
    "携带约 500 至 1,000 元备用，并确认机场是否有支持你的银行卡的取款机。"
  ],
  "bank-notify": [
    "联系发卡银行",
    "出发前确认境外支付设置以及遇到拒付时的联系方式。"
  ],
  "app-alipay": [
    "安装支付宝",
    "用于向商家付款、乘车，以及使用应用内的小程序。"
  ],
  "app-wechat": [
    "安装微信",
    "用于联系旅伴、向商家付款和使用小程序。"
  ],
  "app-amap": [
    "安装高德地图",
    "提前搜索酒店的中文地址，熟悉步行和公共交通路线。"
  ],
  "app-didi": [
    "安装滴滴出行",
    "可在应用中叫车，也可以尝试支付宝或微信内的滴滴入口。"
  ],
  "app-12306": [
    "安装铁路 12306",
    "在铁路官方平台用护照注册账号，准备订票。"
  ],
  "app-meituan": [
    "安装美团",
    "可查看餐馆、外卖、酒店和其他本地服务。"
  ],
  "12306-register": [
    "注册并核验铁路 12306 账号",
    "出发前预留时间办理身份核验，以免影响购票。"
  ],
  "metro-payment": [
    "了解地铁的购票方式",
    "查看当地乘车码，或在车站购买单程票。"
  ],
  "airport-transfer": [
    "安排机场接送或公共交通",
    "比较地铁、机场巴士、出租车和滴滴的运行时间与费用。"
  ],
  "hotel-foreigner": [
    "向住宿方确认入住安排",
    "告知住宿方你将使用护照入住，确认住宿登记方式。"
  ],
  "passport-copy": [
    "携带护照并保存备份",
    "入住时通常要出示护照原件；另存一份复印件以备遗失时使用。"
  ],
  "travel-insurance": [
    "确认旅行保险的保障范围",
    "查看保单是否覆盖在华就医、紧急救援及计划前往的地区。"
  ],
  "emergency-numbers": [
    "保存紧急联系电话",
    "报警 110，急救 120，火警 119。另记下本国使领馆的领事保护电话。"
  ],
  "vaccines-check": [
    "咨询旅行健康建议",
    "根据行程、地区和个人健康状况，提前咨询旅行门诊。"
  ],
  "tibet-permit": [
    "提前办理进藏旅游许可",
    "联系有资质的旅行社办理，预留材料审核时间。"
  ],
  "tibet-altitude": [
    "为高海拔行程做准备",
    "拉萨海拔约 3,650 米。咨询医生，并确认保单是否涵盖高海拔救援。"
  ]
};

export function itemsForChecklist(zh) {
  if (!zh) return checklistItems;
  return checklistItems.map((item) => {
    const [title, description] = chinese[item.id];
    return { ...item, title, description, link: '/zh' + item.link };
  });
}
