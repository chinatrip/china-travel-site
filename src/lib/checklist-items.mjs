export const checklistItems = [
  { id: 'visa-free-confirm', category: 'visa', title: 'Check the exemption for your passport', description: 'Match the purpose, length of stay and travel dates to the applicable exemption.', link: '/guides/visa-types/', conditions: { nationalities: ['visa-free-30'] }, priority: 'high' },
  { id: 'visa-transit-confirm', category: 'visa', title: 'Check each stop on your transit route', description: 'Confirm the entry and exit ports, onward ticket and permitted stay area.', link: '/guides/china-transit-area-check/', conditions: { nationalities: ['transit-240'] }, priority: 'high' },
  { id: 'visa-apply', category: 'visa', title: 'Check the tourist visa checklist', description: 'Use the instructions of the office accepting your application.', link: '/guides/visa-types/', conditions: { nationalities: ['visa-required'] }, priority: 'high' },
  { id: 'passport-validity', category: 'visa', title: 'Check your passport and entry route', description: 'Use the passport-validity rule for your own route and travel dates.', link: '/guides/visa-types/', priority: 'high' },
  { id: 'hotel-confirmation', category: 'accommodation', title: 'Confirm your hotel booking', description: 'Ask about the check-in document and accepted payment method.', link: '/guides/accommodation/', conditions: { concerns: ['accommodation'] }, priority: 'high' },
  { id: 'esim-buy', category: 'connectivity', title: 'Check your mobile plan', description: 'Ask the operator which service it can activate for your handset and travel dates.', link: '/guides/sim-card/', conditions: { concerns: ['connectivity'] }, priority: 'high' },
  { id: 'vpn-setup', category: 'connectivity', title: 'Plan access to essential services', description: 'Ask your provider and, for work travel, your employer about supported connections. Keep an offline copy of important information.', link: '/guides/internet-connectivity/', conditions: { concerns: ['connectivity'] }, priority: 'high' },
  { id: 'offline-maps', category: 'connectivity', title: 'Save a route for offline use', description: 'Save the hotel address and the last part of the route. Test your saved map or screenshot with mobile data off.', link: '/apps/amap/', conditions: { concerns: ['connectivity'] }, priority: 'medium' },
  { id: 'translation-app', category: 'connectivity', title: 'Try a translation app', description: 'Try translating a menu photo or speaking an address. Save important phrases in both languages.', link: '/guides/language-barrier/', conditions: { concerns: ['connectivity'] }, priority: 'medium' },
  { id: 'payment-learn', category: 'payment', title: 'Check card support and fees', description: 'Compare linked-card fees at checkout and check your issuer’s own charges.', link: '/guides/mobile-payment/', conditions: { concerns: ['payment'] }, priority: 'high' },
  { id: 'alipay-setup', category: 'payment', title: 'Set up Alipay for merchant payments', description: 'Register and follow the card-linking prompts while you can receive verification messages.', link: '/apps/alipay/', conditions: { concerns: ['payment'] }, priority: 'high' },
  { id: 'wechat-setup', category: 'payment', title: 'Set up WeChat Pay if you plan to use it', description: 'Check card support with your issuer and check the fee shown for your purchase.', link: '/apps/wechat/', conditions: { concerns: ['payment'] }, priority: 'high' },
  { id: 'cash-prepare', category: 'payment', title: 'Prepare a payment backup', description: 'Carry some RMB in smaller notes if convenient. Choose the amount to fit your plans.', link: '/guides/foreign-exchange/', conditions: { concerns: ['payment'] }, priority: 'medium' },
  { id: 'bank-notify', category: 'payment', title: 'Check travel settings with your bank', description: 'Save the support number and ask about overseas use, verification and fees.', link: '/guides/payment-failures/', conditions: { concerns: ['payment'] }, priority: 'medium' },
  { id: 'app-alipay', category: 'apps', title: 'Install Alipay (支付宝) for payments', description: 'Follow the setup guide if you plan to scan merchant payment codes.', link: '/apps/alipay/', priority: 'high' },
  { id: 'app-wechat', category: 'apps', title: 'Install WeChat (微信) for messaging', description: 'Exchange contact details with a host or companion before travelling.', link: '/apps/wechat/', priority: 'high' },
  { id: 'app-amap', category: 'apps', title: 'Save your destination in Amap', description: 'Keep the Chinese name and address of your accommodation for the journey.', link: '/apps/amap/', priority: 'high' },
  { id: 'app-didi', category: 'apps', title: 'Install DiDi (滴滴出行) to book rides', description: 'Save the Chinese destination and check the pickup point in the app.', link: '/apps/didi/', priority: 'medium' },
  { id: 'app-12306', category: 'apps', title: 'Use Railway 12306 (铁路12306) for train tickets', description: 'Check the exact station and the identity document on your booking.', link: '/apps/12306/', conditions: { concerns: ['transport'] }, priority: 'medium' },
  { id: 'app-meituan', category: 'apps', title: 'Install Meituan (美团) for food delivery', description: 'Tap 外卖 to browse nearby restaurants. Ask where your accommodation accepts deliveries.', link: '/apps/meituan/', priority: 'low' },
  { id: '12306-register', category: 'transport', title: 'Prepare for a rail booking', description: 'Carry the original document you used to buy your ticket.', link: '/apps/12306/', conditions: { concerns: ['transport'] }, priority: 'high' },
  { id: 'metro-payment', category: 'transport', title: 'Choose how to pay for a metro ride', description: 'Look up local ticket options, first and last trains, and the station exit you need.', link: '/guides/transportation/', conditions: { concerns: ['transport'] }, priority: 'medium' },
  { id: 'airport-transfer', category: 'transport', title: 'Arrange your pickup', description: 'Confirm your meeting point and exact destination.', link: '/apps/didi/', conditions: { concerns: ['transport'] }, priority: 'high' },
  { id: 'hotel-foreigner', category: 'accommodation', title: 'Confirm arrival arrangements with the property', description: 'Ask about late check-in, the exact entrance and any deposit so you can plan your arrival.', link: '/guides/accommodation/', conditions: { concerns: ['accommodation'] }, priority: 'high' },
  { id: 'passport-copy', category: 'accommodation', title: 'Keep a secure backup of travel documents', description: 'Save a protected copy separately from your passport and carry the original where required.', link: '/guides/accommodation/', conditions: { concerns: ['accommodation'] }, priority: 'medium' },
  { id: 'travel-insurance', category: 'health', title: 'Check medical coverage', description: 'Ask your insurer about treatment and evacuation for your itinerary.', link: '/guides/health-medical/', conditions: { concerns: ['health'] }, priority: 'high' },
  { id: 'emergency-numbers', category: 'health', title: 'Save emergency numbers', description: 'Save 110 for police, 119 for fire and 120 for emergency medical assistance.', link: '/guides/emergency-safety/', conditions: { concerns: ['health'] }, priority: 'high' },
  { id: 'vaccines-check', category: 'health', title: 'Discuss travel health before departure', description: 'Give a travel clinician your itinerary, planned activities and vaccination history.', link: '/guides/health-medical/', conditions: { concerns: ['health'] }, priority: 'medium' },
  { id: 'tibet-permit', category: 'visa', title: 'Check the permit for your Tibet itinerary', description: 'Confirm current requirements for the route and dates before booking.', link: '/guides/tibet-permits/', conditions: { cities: ['tibet'] }, priority: 'high' },
  { id: 'tibet-altitude', category: 'health', title: 'Plan for high altitude', description: 'Discuss your route with a travel clinician and check evacuation coverage with your insurer.', link: '/guides/tibet-permits/', conditions: { cities: ['tibet'] }, priority: 'high' },
  { id: 'private-registration', category: 'accommodation', title: 'Plan private accommodation registration', description: 'Decide with your host who will complete registration.', link: '/guides/residence-registration/', conditions: { concerns: ['accommodation'] }, priority: 'high' },
];

const chinese = {
  "visa-free-confirm": [
    "核对所持护照的免签条件",
    "核对旅行目的、停留时间和出行日期是否符合适用的免签规定。"
  ],
  "visa-transit-confirm": [
    "逐站核对过境路线",
    "确认入境和出境口岸、续程客票以及允许停留的区域。"
  ],
  "visa-apply": [
    "查看旅游签证材料清单",
    "以受理你申请的机构公布的说明为准。"
  ],
  "passport-validity": [
    "核对护照和入境方式",
    "按你自己的路线和日期确认护照有效期要求。"
  ],
  "hotel-confirmation": [
    "确认酒店预订",
    "询问入住时要出示什么证件，以及酒店接受哪些付款方式。"
  ],
  "esim-buy": [
    "核对手机套餐",
    "告诉运营商你的手机型号和出行日期，询问可以开通什么服务。"
  ],
  "vpn-setup": [
    "安排重要服务的访问方式",
    "向运营商确认支持哪些连接方式。因公出行时也问问雇主。重要信息请离线保存。"
  ],
  "offline-maps": [
    "保存可离线查看的路线",
    "保存酒店地址和最后一段路线，关闭移动数据测试地图或截图。"
  ],
  "translation-app": [
    "试用翻译应用",
    "试着翻译菜单照片或用语音说出地址。把重要短语的两种语言都保存下来。"
  ],
  "payment-learn": [
    "核对银行卡的支持范围和费用",
    "结账时比较绑卡手续费，并查询发卡行另收的费用。"
  ],
  "alipay-setup": [
    "开通支付宝以便向商家付款",
    "趁还能接收验证码时注册，并按提示绑定银行卡。"
  ],
  "wechat-setup": [
    "如计划使用微信支付，提前完成设置",
    "向发卡行确认支持情况，付款时查看界面显示的手续费。"
  ],
  "cash-prepare": [
    "准备备用付款方式",
    "方便的话带些小面额人民币，根据自己的行程决定金额。"
  ],
  "bank-notify": [
    "向银行确认境外用卡设置",
    "保存客服电话，询问境外使用、身份验证和费用。"
  ],
  "app-alipay": [
    "安装支付宝用于付款",
    "如果准备扫码向商家付款，按指南完成设置。"
  ],
  "app-wechat": [
    "安装微信用于联系他人",
    "出发前与接待人或同行者交换联系方式。"
  ],
  "app-amap": [
    "在高德地图中保存目的地",
    "保存住宿地点的中文名称和地址，方便路上查找。"
  ],
  "app-didi": [
    "安装滴滴出行用于叫车",
    "保存目的地中文地址，并在应用中核对上车点。"
  ],
  "app-12306": [
    "用铁路 12306 订火车票",
    "核对预订记录上的车站全名和身份证件。"
  ],
  "app-meituan": [
    "安装美团用于点外卖",
    "点击“外卖”浏览附近餐馆。询问住宿地点在哪里接收外卖。"
  ],
  "12306-register": [
    "准备购买火车票",
    "随身携带购票时使用的证件原件。"
  ],
  "metro-payment": [
    "选择地铁付款方式",
    "查询当地票种、首末班车时间和所需的车站出口。"
  ],
  "airport-transfer": [
    "安排接车",
    "确认会合地点和目的地的准确位置。"
  ],
  "hotel-foreigner": [
    "与住宿方确认抵达安排",
    "询问能否晚到入住、入口在哪里，以及是否需要押金。"
  ],
  "passport-copy": [
    "安全备份旅行证件",
    "妥善保存备份，与护照原件分开放置。需要时携带原件。"
  ],
  "travel-insurance": [
    "核对医疗保险范围",
    "就你的行程询问保险公司是否承保治疗和紧急转运。"
  ],
  "emergency-numbers": [
    "保存紧急求助电话",
    "报警 110，火警 119，医疗急救 120。"
  ],
  "vaccines-check": [
    "出发前咨询旅行健康问题",
    "把行程、计划参加的活动和疫苗接种情况告诉旅行医学专业人员。"
  ],
  "tibet-permit": [
    "核对进藏行程所需许可",
    "预订前按路线和日期确认现行要求。"
  ],
  "tibet-altitude": [
    "为高海拔行程做准备",
    "和旅行医学专业人员讨论路线，并向保险公司核对紧急转运保障。"
  ],
  "private-registration": [
    "安排私人住所住宿登记",
    "与留宿人商量由谁办理登记。"
  ]
};

export function itemsForChecklist(zh) {
  if (!zh) return checklistItems;
  return checklistItems.map((item) => {
    const [title, description] = chinese[item.id];
    return { ...item, title, description, link: '/zh' + item.link };
  });
}
