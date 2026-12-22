---
title: 在中国能用 Apple Pay、Visa 和 Mastercard 吗？
description: 在中国内地结账时，Apple Pay、Visa 和 Mastercard 能否使用取决于终端、卡组织与发卡行。看懂碰卡与扫码的区别，备好付款码，避免失败后重复扣款。
date: "2026-12-22"
last_verified: "2026-12-22"
verified_against:
  - 'https://support.apple.com/zh-cn/120364'
  - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
  - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
  - 'https://www.mofcom.gov.cn/ztxx/art/2026/art_90fd4865144d4ddab192742bf386bbd1.html'
  - 'https://www.airalo.com/blog/best-esim-for-china'
related:
  - wiki/concepts/mobile-payment.md
  - wiki/concepts/payment-failures.md
  - wiki/entities/alipay.md
  - wiki/entities/wechat.md
category: guide
volatility: high
review:
  status: audited
  page_audit: "2026-12-22"
  citation_check: "2026-12-22"
faqs:
  - q: 所有支持 Apple Pay 的终端都能用我的境外卡吗？
    a: 中国内地部分商户支持 Visa 和 Mastercard。使用 Apple Pay 时，商户须同时支持 Apple Pay 和所选卡片的支付网络。
    sources:
      - 'https://support.apple.com/zh-cn/120364'
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
    fact_number: 1
    checked_at: "2026-12-22"
  - q: 用 iPhone 碰一下纸质商户码就能用 Apple Pay 吗？
    a: 只有支付宝或微信支付二维码，不代表支持 Apple Pay。请用该商户码支持的钱包支付。
    sources:
      - 'https://support.apple.com/zh-cn/120364'
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
    fact_number: 2
    checked_at: "2026-12-22"
  - q: 微信支付能绑定 Visa 或 Mastercard 吗？
    a: 微信支付列出的支持卡组织包括 Visa 和 Mastercard。具体境外卡能否绑定仍取决于发卡行验证。
    sources:
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
      - 'https://www.mofcom.gov.cn/ztxx/art/2026/art_90fd4865144d4ddab192742bf386bbd1.html'
    fact_number: 3
    checked_at: "2026-12-22"
  - q: 显示处理中时要再扫一次吗？
    a: 重试前先对照钱包记录和商户收款凭证。若交易处理中，先确认状态，避免重复付款。
    sources:
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
    fact_number: 4
    checked_at: "2026-12-22"
lang: zh-CN
source_en: guides/apple-pay-in-china
source_hash: b5e5c5b96a3c37358f359ea188826269100c3bc3b250579882e65716ccbaa366
source_last_verified: "2026-12-22"
---

# 在中国能用 Apple Pay、Visa 和 Mastercard 吗？

中国内地部分商户支持 Visa 和 Mastercard。使用 Apple Pay 时，商户须同时支持 Apple Pay 和所选卡片的支付网络。

## 该碰卡、插卡还是扫码？

| 柜台设备 | 建议操作 |
|---|---|
| 非接触式终端 | 碰卡前先问支持哪些卡组织。 |
| 标有相应卡组织的刷卡机 | 尝试实体卡，按终端提示操作。 |
| 只有二维码 | 询问商户收款码，或请收银员扫你的付款码。 |

只有支付宝或微信支付二维码，不代表支持 Apple Pay。请用该商户码支持的钱包支付。

## 第一笔消费前怎么准备？

微信支付列出的支持卡组织包括 Visa 和 Mastercard。具体境外卡能否绑定仍取决于发卡行验证。

出发前添加卡片，确认境外能收到银行验证提示。仅提供数据的 eSIM 无法代替银行预留手机号。先咨询短信漫游，再在确认付款前查看钱包和发卡行提示的费用。

## 收银员说付款失败怎么办？

重试前先对照钱包记录和商户收款凭证。若交易处理中，先确认状态，避免重复付款。

若屏幕显示个人转账，可以问“请问有商家收款码吗？”现金和实体卡与手机分开放。银行再次拒付时，可看[付款失败排查](/zh/guides/payment-failures/)。
