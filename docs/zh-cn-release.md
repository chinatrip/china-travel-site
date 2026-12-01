# 简体中文对照记录

2026 年 11 月 28 日，对照 Site #169 合入后的英文基线 539732c。54 篇已发布内容都有简体中文对照稿，其中 44 篇指南、10 篇应用说明。八个共用模板页面包括首页、指南目录、应用目录、搜索、出行清单、关于、编辑政策和最近核验记录。中文版本供同事对照英文审阅，本轮使用 Codex 直接翻译。

## 核对结果

- 逐页比较渲染后的段落、标题、表格、列表、链接及章节锚点，并比对英文来源、核验日期，以及页面、FAQPage 结构化数据和 JSON 中的问答。下表的日期沿用英文事实核验记录。
- 502 条中文 FAQ 使用各自的来源和核验日期。另有 35 个旧问法别名及 84 条历史读者问答。基线的 714 个中译前事实接口与联合构建逐个比较，JSON 响应一致。
- 发布过滤和语言切换共用审核条件。每份中文 Markdown 记录 source_en、source_last_verified 和 source_hash。Wiki 同步回归检查了英文修改能进入复核报告，以及同步后站点维护的中文文件字节保持一致。
- npm test 通过 436 项测试及后续构建检查。完整覆盖检查通过 62 个中文页面、502 条 FAQ、119 个历史问答地址。Chrome 在 1280 和 375 像素宽度实测语言切换、表格、搜索「签证」「过境免签」「微信支付」和出行清单的生成、勾选、跨语言持久化、刷新及重置。

## 易错译名与适用条件

- 出入境材料中的 National Immigration Administration（NIA）使用“国家移民管理局”。保留“外国人永久居留身份证”“港澳居民来往内地通行证（非中国籍）”及其适用对象。正文、表格、链接文字和每条问答分别与英文检查。 [国家移民管理局政务服务平台](https://s.nia.gov.cn/zwfwpt/foreignBus/arrival-card/apply) · [国家移民管理局证件公告](https://www.nia.gov.cn/n897453/c1659665/content.html)
- 保留过境目的地“第三国或地区”。240 小时从入境次日零时起算，四川限列出的 11 市，九寨沟所在阿坝州不在其中。24 小时过境如需离开口岸限定区域，须向口岸出入境边防检查机关申请临时入境许可。 [过境免签政策](https://www.nia.gov.cn/n741440/n741577/c1731205/content.html) · [停留区域表](https://toronto.china-consulate.gov.cn/chn/lsfw/HQGR/50/202407/t20240709_11451153.htm) · [起算说明](https://www.yantai.gov.cn/col/col64318/dswqfb/zc/art/2026/art_64a39b65569e4202b70d2162254cbff9.html)
- 符合条件的境外卡商户支付，单笔恰好 200 元通常免平台手续费。单笔 201 元如按整笔收 3%，为 6.03 元，另核对优惠和发卡行收费。微信支付首次绑国际卡优惠自首笔交易起连续 90 个自然日，符合条件的消费每日最多 1,000 元。 [上海支付指南](https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html) · [腾讯公告](https://www.tencent.com/en-us/articles/2202338.html)

## 逐页清单

下表的“已译、已核对”记录本地构建与英文源的对照结果。11 月 28 日首次逐一请求 PR 的 54 个公开文章地址时，34 个返回旧版，20 个新增地址返回 HTTP 404。该轮工作流在检出仓库时中断。后续公开预览复测结果记录在 [PR #171 的验收说明](https://github.com/chinatrip/china-travel-site/pull/171)。[首次失败的 CI 运行](https://github.com/chinatrip/china-travel-site/actions/runs/46152377115/attempts/1)

| 中文预览 | 英文源 | 源页核验日期 | FAQ 数 | 翻译及对照 |
| --- | --- | --- | ---: | --- |
| [在中国住酒店与办理住宿登记](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/accommodation/) | [guides/accommodation](../src/content/guides/accommodation.md) | 2026-11-23 | 6 | 已译、已核对 |
| [来华旅行常用应用](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/app-footprint/) | [guides/app-footprint](../src/content/guides/app-footprint.md) | 2026-11-26 | 7 | 已译、已核对 |
| [北京故宫博物院门票与开放日](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/attraction-ticketing/) | [guides/attraction-ticketing](../src/content/guides/attraction-ticketing.md) | 2026-11-23 | 12 | 已译、已核对 |
| [在中国网上办理私人住所住宿登记](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/china-accommodation-registration-online/) | [guides/china-accommodation-registration-online](../src/content/guides/china-accommodation-registration-online.md) | 2026-11-17 | 2 | 已译、已核对 |
| [中国入境卡：网上填写、纸质表格与免填情形](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/china-arrival-card/) | [guides/china-arrival-card](../src/content/guides/china-arrival-card.md) | 2026-11-23 | 2 | 已译、已核对 |
| [按护照和签证申请地核对赴华入境规定](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/china-entry-country-rules/) | [guides/china-entry-country-rules](../src/content/guides/china-entry-country-rules.md) | 2026-11-17 | 4 | 已译、已核对 |
| [240 小时过境免签：停留区域与离境时限](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/china-transit-area-check/) | [guides/china-transit-area-check](../src/content/guides/china-transit-area-check.md) | 2026-11-23 | 3 | 已译、已核对 |
| [如何办理中国手机号](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/chinese-phone-number/) | [guides/chinese-phone-number](../src/content/guides/chinese-phone-number.md) | 2026-11-19 | 2 | 已译、已核对 |
| [按季节和停留天数规划中国城市行程](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/city-guides/) | [guides/city-guides](../src/content/guides/city-guides.md) | 2026-11-20 | 15 | 已译、已核对 |
| [在华旅行应了解的当地规定](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/cultural-etiquette/) | [guides/cultural-etiquette](../src/content/guides/cultural-etiquette.md) | 2026-11-23 | 8 | 已译、已核对 |
| [从中国回国时的海关免税限额](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/departure-customs/) | [guides/departure-customs](../src/content/guides/departure-customs.md) | 2026-11-20 | 17 | 已译、已核对 |
| [在华紧急求助与护照遗失处理](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/emergency-safety/) | [guides/emergency-safety](../src/content/guides/emergency-safety.md) | 2026-11-23 | 18 | 已译、已核对 |
| [在中国用餐与点外卖](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/food-dining/) | [guides/food-dining](../src/content/guides/food-dining.md) | 2026-11-23 | 24 | 已译、已核对 |
| [人民币现金、换汇与取款机](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/foreign-exchange/) | [guides/foreign-exchange](../src/content/guides/foreign-exchange.md) | 2026-11-23 | 16 | 已译、已核对 |
| [来华就医与行前健康准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/health-medical/) | [guides/health-medical](../src/content/guides/health-medical.md) | 2026-11-23 | 29 | 已译、已核对 |
| [中国个人所得税居民身份](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/individual-income-tax/) | [guides/individual-income-tax](../src/content/guides/individual-income-tax.md) | 2026-11-23 | 13 | 已译、已核对 |
| [在中国上网与使用移动数据](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/internet-connectivity/) | [guides/internet-connectivity](../src/content/guides/internet-connectivity.md) | 2026-11-23 | 6 | 已译、已核对 |
| [如何说明目的地与寻找口译服务](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/language-barrier/) | [guides/language-barrier](../src/content/guides/language-barrier.md) | 2026-11-20 | 22 | 已译、已核对 |
| [在华旅行如何使用小程序](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/mini-programs/) | [guides/mini-programs](../src/content/guides/mini-programs.md) | 2026-11-19 | 6 | 已译、已核对 |
| [使用支付宝与微信支付](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/mobile-payment/) | [guides/mobile-payment](../src/content/guides/mobile-payment.md) | 2026-11-26 | 9 | 已译、已核对 |
| [澳大利亚护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-australia/) | [guides/passport-australia](../src/content/guides/passport-australia.md) | 2026-11-19 | 3 | 已译、已核对 |
| [加拿大护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-canada/) | [guides/passport-canada](../src/content/guides/passport-canada.md) | 2026-11-23 | 3 | 已译、已核对 |
| [法国护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-france/) | [guides/passport-france](../src/content/guides/passport-france.md) | 2026-11-19 | 3 | 已译、已核对 |
| [德国护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-germany/) | [guides/passport-germany](../src/content/guides/passport-germany.md) | 2026-11-19 | 3 | 已译、已核对 |
| [印度护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-india/) | [guides/passport-india](../src/content/guides/passport-india.md) | 2026-11-19 | 4 | 已译、已核对 |
| [日本护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-japan/) | [guides/passport-japan](../src/content/guides/passport-japan.md) | 2026-11-19 | 3 | 已译、已核对 |
| [新加坡护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-singapore/) | [guides/passport-singapore](../src/content/guides/passport-singapore.md) | 2026-11-19 | 3 | 已译、已核对 |
| [韩国护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-south-korea/) | [guides/passport-south-korea](../src/content/guides/passport-south-korea.md) | 2026-11-19 | 2 | 已译、已核对 |
| [英国护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-united-kingdom/) | [guides/passport-united-kingdom](../src/content/guides/passport-united-kingdom.md) | 2026-11-19 | 3 | 已译、已核对 |
| [美国护照：申办准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/passport-united-states/) | [guides/passport-united-states](../src/content/guides/passport-united-states.md) | 2026-11-19 | 3 | 已译、已核对 |
| [支付宝和微信支付绑定境外卡后付款失败怎么办](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/payment-failures/) | [guides/payment-failures](../src/content/guides/payment-failures.md) | 2026-11-26 | 5 | 已译、已核对 |
| [在华停留期间工作](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/remote-work-china/) | [guides/remote-work-china](../src/content/guides/remote-work-china.md) | 2026-11-20 | 4 | 已译、已核对 |
| [在华居留许可与延期](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/residence-permit/) | [guides/residence-permit](../src/content/guides/residence-permit.md) | 2026-11-23 | 12 | 已译、已核对 |
| [在中国办理住宿登记](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/residence-registration/) | [guides/residence-registration](../src/content/guides/residence-registration.md) | 2026-11-23 | 8 | 已译、已核对 |
| [2025 年 9 月四城游：中国旅行日记](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/september-2025-four-city-travel-account/) | [guides/september-2025-four-city-travel-account](../src/content/guides/september-2025-four-city-travel-account.md) | 2026-11-20 | 0 | 已译、已核对 |
| [境外旅客在中国办理离境退税的条件与步骤](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/shopping-tax-refund/) | [guides/shopping-tax-refund](../src/content/guides/shopping-tax-refund.md) | 2026-11-20 | 15 | 已译、已核对 |
| [中国的 SIM 卡与 eSIM 服务](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/sim-card/) | [guides/sim-card](../src/content/guides/sim-card.md) | 2026-11-23 | 6 | 已译、已核对 |
| [外国人在中国就业的社会保险](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/social-insurance/) | [guides/social-insurance](../src/content/guides/social-insurance.md) | 2026-11-19 | 8 | 已译、已核对 |
| [进藏旅游许可与高海拔行前准备](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/tibet-permits/) | [guides/tibet-permits](../src/content/guides/tibet-permits.md) | 2026-11-19 | 10 | 已译、已核对 |
| [中国的火车、网约车和公共交通票券](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/transportation/) | [guides/transportation](../src/content/guides/transportation.md) | 2026-11-23 | 35 | 已译、已核对 |
| [规划中国旅行](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/trip-planning/) | [guides/trip-planning](../src/content/guides/trip-planning.md) | 2026-11-23 | 9 | 已译、已核对 |
| [赴华签证与免签入境：按行程核对条件](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/visa-types/) | [guides/visa-types](../src/content/guides/visa-types.md) | 2026-11-23 | 24 | 已译、已核对 |
| [来华旅行如何选择上网方式](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/vpn-or-esim/) | [guides/vpn-or-esim](../src/content/guides/vpn-or-esim.md) | 2026-11-19 | 2 | 已译、已核对 |
| [外国人来华工作许可](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/guides/work-permit/) | [guides/work-permit](../src/content/guides/work-permit.md) | 2026-11-23 | 17 | 已译、已核对 |
| [用 12306 买火车票：护照、改签与退票](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/12306/) | [apps/12306](../src/content/apps/12306.md) | 2026-11-23 | 15 | 已译、已核对 |
| [来华旅客使用支付宝指南](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/alipay/) | [apps/alipay](../src/content/apps/alipay.md) | 2026-11-26 | 10 | 已译、已核对 |
| [用高德地图进行英文导航](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/amap/) | [apps/amap](../src/content/apps/amap.md) | 2026-11-23 | 8 | 已译、已核对 |
| [用大众点评查找餐馆和商家](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/dianping/) | [apps/dianping](../src/content/apps/dianping.md) | 2026-11-23 | 6 | 已译、已核对 |
| [用滴滴出行叫车](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/didi/) | [apps/didi](../src/content/apps/didi.md) | 2026-11-23 | 11 | 已译、已核对 |
| [在上海用淘宝闪购点外卖](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/eleme/) | [apps/eleme](../src/content/apps/eleme.md) | 2026-11-23 | 5 | 已译、已核对 |
| [用美团点外卖、订酒店和骑共享单车](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/meituan/) | [apps/meituan](../src/content/apps/meituan.md) | 2026-11-23 | 12 | 已译、已核对 |
| [来华旅客使用 TenPayGo 指南](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/tenpaygo/) | [apps/tenpaygo](../src/content/apps/tenpaygo.md) | 2026-11-23 | 7 | 已译、已核对 |
| [用 Trip.com 预订酒店](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/trip-com/) | [apps/trip-com](../src/content/apps/trip-com.md) | 2026-11-23 | 11 | 已译、已核对 |
| [微信支付与微信小程序](https://pr-171-china-travel-site.yiyang-pku.workers.dev/zh/apps/wechat/) | [apps/wechat](../src/content/apps/wechat.md) | 2026-11-26 | 11 | 已译、已核对 |

后续英文正文、问答、历史编号、核验日期或来源变动时，查看同步报告列出的中文页。按英文修订重新对照译文后更新来源指纹。英文疑点记录在 PR 中。
