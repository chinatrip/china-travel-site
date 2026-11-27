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
    "确认是否符合免签条件",
    "目前有 50 个国家的公民可单方面免签进入中国大陆并停留 30 天。请核对国家移民管理局的最新名单。"
  ],
  "visa-transit-confirm": [
    "核对 240 小时过境免签政策",
    "美国公民可从 65 个口岸免签过境中国，最长停留 240 小时。"
  ],
  "visa-apply": [
    "申请旅游签证（L 字签证）",
    "向就近的中国使领馆申请，办理时间为 4 至 7 个工作日。"
  ],
  "passport-validity": [
    "检查护照有效期（至少六个月）",
    "计划停留期结束后，护照须至少还有六个月有效期。"
  ],
  "hotel-confirmation": [
    "打印酒店预订确认单",
    "入境时，边检人员可能要求出示住宿证明。"
  ],
  "esim-buy": [
    "购买来华使用的 eSIM",
    "境外 eSIM 可绕过网络防火墙，无须使用 VPN。常见选择有 Airalo、Holafly 和 Ubigi。"
  ],
  "vpn-setup": [
    "下载并测试 VPN",
    "使用本地 SIM 卡时，访问 Google、WhatsApp、Instagram 等服务需要 VPN。请在抵达前完成设置。"
  ],
  "offline-maps": [
    "下载高德地图（离线地图）",
    "谷歌地图在中国受到屏蔽。高德地图支持离线使用，并提供英文界面。"
  ],
  "translation-app": [
    "安装翻译应用",
    "百度翻译和微软翻译在中国均可使用，无须 VPN。"
  ],
  "payment-learn": [
    "了解各种付款方式的适用场合",
    "乘出租车、坐地铁、逛摊位、去医院或到政府办事时，分别能用支付宝或微信支付、境外银行卡还是现金？"
  ],
  "alipay-setup": [
    "下载支付宝并绑定银行卡",
    "绑定符合条件的国际银行卡。单笔不超过 200 元（含）免常规手续费，超过 200 元则按整笔金额收取 3%。"
  ],
  "wechat-setup": [
    "下载微信并为微信支付绑卡",
    "收费规则与支付宝相同。微信也是日常沟通的必备工具。"
  ],
  "cash-prepare": [
    "准备一些现金（500 至 1,000 元）",
    "小商贩和部分交通服务可能不接受移动支付。机场有自动取款机。"
  ],
  "bank-notify": [
    "将来华行程告知发卡行",
    "避免银行因境外交易疑似异常而停用你的银行卡。"
  ],
  "app-alipay": [
    "安装支付宝",
    "在中国各地付款时都用得上。"
  ],
  "app-wechat": [
    "安装微信",
    "用来发消息、付款、使用小程序及处理在中国的日常事务。"
  ],
  "app-amap": [
    "安装高德地图（Amap）",
    "这是在中国导航的最佳应用。谷歌地图无法使用。"
  ],
  "app-didi": [
    "安装滴滴",
    "滴滴是类似 Uber 的网约车应用，支持支付宝和微信支付。"
  ],
  "app-12306": [
    "安装铁路 12306（火车票）",
    "这是中国铁路官方订票应用。请在出发前用护照注册。"
  ],
  "app-meituan": [
    "安装美团",
    "可点外卖、订酒店、租单车。价格往往比国际在线旅行平台低 20% 至 30%。"
  ],
  "12306-register": [
    "用护照注册铁路 12306",
    "请在抵达前注册，核验可能需要一到两天。"
  ],
  "metro-payment": [
    "了解地铁如何付费",
    "在多数城市，你可以在闸机扫支付宝乘车码，也可以到售票机购买单程票。"
  ],
  "airport-transfer": [
    "规划从机场到市区的路线",
    "可选地铁、机场巴士、滴滴或出租车。地铁最便宜，滴滴最方便。"
  ],
  "hotel-foreigner": [
    "确认酒店能接待外国旅客",
    "并非所有酒店都持有接待外宾的许可，请在预订前确认。"
  ],
  "passport-copy": [
    "准备护照复印件",
    "入住时，酒店会复印护照以便办理公安住宿登记。请随身带一份备用复印件。"
  ],
  "travel-insurance": [
    "购买旅行保险",
    "选择涵盖医疗急症和行程中断的保险，确认保障范围明确包括中国。"
  ],
  "emergency-numbers": [
    "保存紧急电话号码",
    "报警 110，急救 120，火警 119。也请保存本国驻华使馆电话。"
  ],
  "vaccines-check": [
    "查看建议接种的疫苗",
    "建议接种甲肝和伤寒疫苗。前往农村地区时还建议接种狂犬病疫苗。"
  ],
  "tibet-permit": [
    "申请进藏旅游许可",
    "所有外国旅客均须办理，并须通过有资质的旅行社预订。至少提前 20 天申请。"
  ],
  "tibet-altitude": [
    "为高原反应做准备",
    "拉萨海拔 3,650 米。可考虑使用处方药乙酰唑胺（Diamox），并购买涵盖紧急转运的旅行保险。"
  ]
};

export function itemsForChecklist(zh) {
  if (!zh) return checklistItems;
  return checklistItems.map((item) => {
    const [title, description] = chinese[item.id];
    return { ...item, title, description, link: '/zh' + item.link };
  });
}
