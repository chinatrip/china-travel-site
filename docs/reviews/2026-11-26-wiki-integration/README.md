# Final Wiki integration — 26 November 2026

This PR is aligned to Wiki #131 commit `f60643a8a80bbbcf6ea5f9295c9216bc704a51a0`, which includes main payment fixes #133/#136 and the preserved W48 drift report. Scope: five English guides, including travel apps, the inclusive CNY 200 fee threshold and CNY 201 example, checkout/personal-transfer handling, and the 90-day first-card Weixin promotion. No guide or FAQ was deleted in this increment. Site also updates two Spanish payment guides, including cash-rule translation alignment.

Full source-by-source integration and preservation evidence: [Wiki review](https://github.com/chinatrip/foreigner-visiting-china-wiki/tree/f60643a8a80bbbcf6ea5f9295c9216bc704a51a0/docs/reviews/2026-11-26-main-integration).

Validation: Wiki 53 tests and lint (86 pages, 0 high severity); Site 424 tests/71 routes and 16 Chromium checks; Bot 55 tests, builds and compiled-service smoke. Actual readback compared 52 Wiki/Site/Bot documents and 498 English FAQs, 564 Site fact endpoints, 34 topic bookmarks and 31 retained tips. Eight synthetic questions through the real DeepSeek local Telegram/Agent/MCP/outbox path all completed and were reviewed. No real Telegram messages were sent.

The unmodified Site sync script was exercised with the prepared source: 52 pages, zero conflicts, both site-native pages preserved; bodies and FAQ sets were unchanged. Site-owned FAQ fields require this PR's explicit updates; do not assume a Wiki-only automatic sync replaces old FAQs.

Merge order: review/merge Wiki #131 first, then reconcile any generated Site sync PR with Site #169, and merge the explicitly aligned Site/Bot changes only after review. If Wiki changes, revalidate these consumers. No production deployment performed. Remaining source-monitoring and editorial coverage gaps are documented in the Wiki report; these checks do not certify every policy forever.

Also preserved concurrent maintainer updates through Wiki `23af0ac` and Site `f12b047`; validation above was repeated after reconciliation. No force push or history replacement.
