---
title: 'Thai Passports: Visa-Free Travel to China'
description: 'Check China’s visa-free stay for Thai passports, count repeat visits from Bangkok and avoid assuming a Thai QR code works the same way in China.'
date: "2026-12-22"
last_verified: "2026-12-22"
verified_against:
  - 'https://th.china-embassy.gov.cn/chn/zgqz/zytz/202401/t20240129_11235311.html'
  - 'https://s.nia.gov.cn/mps/mbzcjd/202506/t20250550_1009.html'
  - 'https://www.nia.gov.cn/n741440/n741577/c1731205/content.html'
  - 'https://www.bot.or.th/en/news-and-media/news/news-20251030.html'
  - 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html'
  - 'https://consular.mfa.gov.cn/VISA/'
related:
  - wiki/concepts/mobile-payment.md
  - wiki/concepts/china-arrival-card.md
  - wiki/concepts/chengdu-tianfu-transit.md
category: guide
volatility: high
review:
  status: audited
  page_audit: "2026-12-22"
  citation_check: "2026-12-22"
faqs:
  - q: How long can Thai tourists stay in China without a visa?
    a: 'The bilateral waiver allows Thai ordinary passport tourists up to 30 days at a time. Count past visits too, since the combined limit is 90 days in any 180.'
    sources:
      - 'https://th.china-embassy.gov.cn/chn/zgqz/zytz/202401/t20240129_11235311.html'
      - 'https://s.nia.gov.cn/mps/mbzcjd/202506/t20250550_1009.html'
    fact_number: 1
    checked_at: "2026-12-22"
  - q: Can a Thai passport use 240-hour transit instead?
    a: 'No. Thailand is outside the 57 eligible nationalities, even for a confirmed trip to a third destination.'
    sources:
      - 'https://th.china-embassy.gov.cn/chn/zgqz/zytz/202401/t20240129_11235311.html'
      - 'https://www.nia.gov.cn/n741440/n741577/c1731205/content.html'
    fact_number: 2
    checked_at: "2026-12-22"
  - q: Can I take a fourth trip after three full 30-day stays?
    a: 'If all three stays still count, you have used the 90 days. A short break abroad won’t give you another 30.'
    sources:
      - 'https://th.china-embassy.gov.cn/chn/zgqz/zytz/202401/t20240129_11235311.html'
      - 'https://s.nia.gov.cn/mps/mbzcjd/202506/t20250550_1009.html'
    fact_number: 3
    checked_at: "2026-12-22"
  - q: Does the Thai QR announcement guarantee checkout in China?
    a: The October 2025 notice covers payments in Thailand. Ask your bank about China and prepare another method before leaving.
    sources:
      - 'https://www.bot.or.th/en/news-and-media/news/news-20251030.html'
    fact_number: 4
    checked_at: "2026-12-22"
policy_rules:
  '1':
    - id: bilateral-th
      scheme: bilateral
      applies_to:
        destination: CN
        passport_nationalities:
          - TH
        passport_type: ordinary
        purposes:
          - tourism
        max_stay_days: 30
      effective_from: '2024-03-01'
      effective_until: null
      end_status: not_stated
      verified_at: "2026-12-22"
      sources:
        - 'https://th.china-embassy.gov.cn/chn/zgqz/zytz/202401/t20240129_11235311.html'
        - 'https://s.nia.gov.cn/mps/mbzcjd/202506/t20250550_1009.html'
---

# Thai Passports: Visa-Free Travel to China

Flying Bangkok → Chengdu → Bangkok? Thai ordinary passport tourists can use the [bilateral agreement](https://th.china-embassy.gov.cn/chn/zgqz/zytz/202401/t20240129_11235311.html) for up to 30 days per visit, subject to 90 days in any 180 days. Try the [visa checker](/tools/visa-checker/) before adding another flight.

## Would flying on to Singapore change my allowance?

Thailand is absent from the [official 57-country list for 240-hour transit](https://www.nia.gov.cn/n741440/n741577/c1731205/content.html). Adding Singapore won’t make a Thai passport eligible for that separate [[wiki/concepts/visa-types.md|transit scheme]]. Use the bilateral rules for your holiday. For study or employment, arrange the appropriate [visa](https://consular.mfa.gov.cn/VISA/) before travelling.

Before paying for another trip, put earlier entry and exit dates on a calendar. Use the [official calculation](https://s.nia.gov.cn/mps/mbzcjd/202506/t20250550_1009.html) to count back 180 days from each planned day, including that day. Three 30-day visits still inside that window use all 90 days. A weekend away doesn’t reset the limit. Recheck after any flight change.

## Will the QR scanner I use in Bangkok work?

The [Bank of Thailand’s October 2025 announcement](https://www.bot.or.th/en/news-and-media/news/news-20251030.html) describes visitors from China scanning Thai merchant codes in Thailand. Ask your bank specifically whether your app can pay a mainland Chinese merchant. A Thai QR logo back home doesn’t answer that question.

1. At home, add an eligible card to [[wiki/entities/wechat.md|WeChat Pay]] and practise finding the payment code. Keep the physical card and some [[wiki/concepts/foreign-exchange.md|RMB cash]] apart from your phone.
2. On arrival, use the [[wiki/concepts/chengdu-tianfu-transit.md|Tianfu transport table]] to choose the metro or a car. Its transit restrictions apply only to that separate entry scheme.
3. At a shop, ask whether to scan or show your own code. Follow the [[wiki/concepts/mobile-payment.md|two payment flows]] and [[wiki/concepts/payment-failures.md|check a pending charge]] before paying again.
