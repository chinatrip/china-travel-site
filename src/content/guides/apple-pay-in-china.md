---
title: 'Can I Use Apple Pay, Visa and Mastercard in China?'
description: 'Check when Apple Pay, Visa or Mastercard may work in China, how to pay at a QR-only counter and what to do before retrying a declined payment.'
date: "2026-12-22"
last_verified: "2026-12-22"
verified_against:
  - 'https://support.apple.com/zh-cn/120364'
  - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
  - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
  - 'https://www.mofcom.gov.cn/ztxx/art/2026/art_90fd4865144d4ddab192742bf386bbd1.html'
  - 'https://www.airalo.com/blog/best-esim-for-china'
  - 'https://eng.gdd.gov.cn/gdd/2024-03/07/c_1024186.htm'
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
  - q: Will every Apple Pay terminal accept my foreign card?
    a: A shop must accept the payment network on your card as well as Apple Pay. Ask about both before tapping.
    sources:
      - 'https://support.apple.com/zh-cn/120364'
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
    fact_number: 1
    checked_at: "2026-12-22"
  - q: Can I tap my iPhone on a printed merchant QR code?
    a: Use the Scan option in the wallet shown on the code. Apple Pay needs a compatible reader for a tap.
    sources:
      - 'https://support.apple.com/zh-cn/120364'
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
    fact_number: 2
    checked_at: "2026-12-22"
  - q: Can I link a Visa or Mastercard to Weixin Pay?
    a: You can try either network with WeChat Pay. The bank that issued your particular card has to approve the link.
    sources:
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
      - 'https://www.mofcom.gov.cn/ztxx/art/2026/art_90fd4865144d4ddab192742bf386bbd1.html'
    fact_number: 3
    checked_at: "2026-12-22"
  - q: Should I scan again after a pending payment?
    a: Wait until the shop and your wallet agree on whether the first payment went through. A second scan could charge you twice.
    sources:
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
    fact_number: 4
    checked_at: "2026-12-22"
  - fact_number: 5
    checked_at: "2026-12-22"
    q: What happens if a wallet payment exceeds RMB 200?
    a: The usual fee on an eligible linked overseas card is 3% of the full purchase above RMB 200. At or below that threshold the platform normally waives it. Use the amount shown at checkout.
    sources:
      - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
---

# Can I Use Apple Pay, Visa and Mastercard in China?

International hotels, airport shops and some large malls often take Visa or Mastercard, but for everyday meals, small shops and rides, expect to scan a QR code with [[wiki/entities/alipay.md|Alipay]] or [[wiki/entities/wechat.md|WeChat Pay]]. You can also try [Apple Pay](https://support.apple.com/zh-cn/120364) where the terminal accepts both contactless payments and your card network.

## What should I set up before I leave?

1. Open the wallet you plan to use. Follow the [[wiki/concepts/mobile-payment.md|card setup guide]] and add a supported overseas card. WeChat Pay lists Visa and Mastercard. Your issuer still needs to verify the card.
2. Keep the phone number your bank uses available for verification. A data-only travel eSIM won’t receive texts for your home number. Check [[wiki/concepts/internet-connectivity.md|roaming and SMS options]] before you fly.
3. Carry the physical card separately and set aside some [[wiki/concepts/foreign-exchange.md|RMB cash]] for your first meal or taxi.

## How much does a linked card cost?

Under the [standard wallet fee rules](https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html), an eligible overseas card linked to Alipay or WeChat Pay generally incurs **no platform fee up to and including RMB 200**. Above RMB 200, the standard fee is **3% of the entire payment**, subject to waivers. Check the fee displayed before you confirm. Your bank may charge separately.

For example, a dinner costing RMB 201 would cost RMB 6.03 in platform fees at the standard rate. The fee is calculated on 201 yuan, even though the bill is just one yuan over the threshold.

## What’s in front of me at checkout?

| At the counter | Your next move |
|---|---|
| Contactless reader | Look for [your card’s network logo](https://eng.gdd.gov.cn/gdd/2024-03/07/c_1024186.htm) and ask whether the shop accepts Apple Pay before tapping. |
| Card machine | If the phone fails, ask to insert the physical card. |
| Printed merchant QR | Open Scan in your wallet. If you see a personal transfer, ask for the shop code instead. |
| Cashier holding a scanner | Open your wallet’s payment code for the cashier to scan. |

A printed QR code cannot take an Apple Pay tap. Ask “请问有商家收款码吗？” for a merchant code. If the screen says pending, compare your transaction history with the cashier’s record to avoid a double charge. Use [[wiki/concepts/payment-failures.md|the failed payment checklist]] if the charge remains unclear.
