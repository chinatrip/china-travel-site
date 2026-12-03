# AGENTS.md — chinaguide.ai for AI agents

You are welcome to read, cite, and fetch this site's content. This file explains the
machine-readable interfaces, the provenance model, and how to cite claims accurately.

## What this site is

Source-verified travel guides for foreign visitors to China: visas, mobile payments,
connectivity (VPN/eSIM), transport, accommodation, safety, and essential apps.
Only `status: audited` pages are published. Every page carries `last_verified` and
`verified_against` (the sources it was checked against).

License: **CC BY-NC 4.0** — reuse with attribution for non-commercial use; commercial
republication needs permission. Content is informational, not legal advice.

## Discovery

| What | URL |
|---|---|
| Page index (JSON) | `https://chinaguide.ai/api/v1/pages.json` |
| Page model (JSON) | `https://chinaguide.ai/guides/<slug>.json` · `https://chinaguide.ai/apps/<slug>.json` |
| Spanish page model | `https://chinaguide.ai/es/guides/<slug>.json` |
| One fact (JSON) | `https://chinaguide.ai/api/v1/facts/<fact-id>.json` |
| Change feed (JSON) | `https://chinaguide.ai/api/v1/changes.json` |
| Full text, one file | `https://chinaguide.ai/llms-full.txt` |
| Index for LLMs | `https://chinaguide.ai/llms.txt` |
| Per-page markdown | `https://chinaguide.ai/guides/<slug>.md` |
| Sitemap | `https://chinaguide.ai/sitemap-index.xml` |

All endpoints are static, unauthenticated, JSON-only reads. There are no write APIs,
cookies, or required headers. Cache responses for at most 5 minutes.

## Page model (schema v1)

```json
{
  "schema_version": 1,
  "collection": "guides",
  "slug": "sim-card",
  "lang": "en",
  "title": "SIM Card and eSIM in China for Foreign Visitors",
  "tldr": "one-paragraph answer",
  "url": "https://chinaguide.ai/guides/sim-card/",
  "json_url": "https://chinaguide.ai/guides/sim-card.json",
  "markdown_url": "https://chinaguide.ai/guides/sim-card.md",
  "last_verified": "2026-10-08",
  "stale_after": "2027-01-06",
  "volatility": "high",
  "sources": ["https://..."],
  "facts": [
    {
      "id": "sim-card.faq.1",
      "type": "faq",
      "question": "Where can I get a local SIM card?",
      "claim": "See the published guide for the current answer and its supporting source.",
      "sources": ["https://..."],
      "verified_at": "2026-10-08",
      "stale_after": "2027-01-06",
      "confidence": "audited",
      "volatility": "high",
      "page_json_url": "https://chinaguide.ai/guides/sim-card.json"
    }
  ],
  "sections": [{ "level": 2, "heading": "Should I get an eSIM or a SIM card for China?" }],
  "content_hash": "sha256:..."
}
```

### Field semantics

- `last_verified` — when the page was last checked against its sources. Use this date in citations.
- `stale_after` — after this date the page should be treated as possibly out of date.
  `volatility` drives the window: high = 90 days, medium = 180, low = 365.
- A historical FAQ URL can return `fact.type: "reader_guidance"` and `confidence: "editorial"`. Its answer and section links match the visible reader guide. These entries have no claim verification date and are excluded from the verified facts feed. Preserve attribution and dates when citing a travel account or a worked budget.
- `confidence` — how the claim is verified, **not** how true it is:
  - `audited` — checked against `verified_against` sources on `last_verified`.
  - `verified` — independently verified by a named reviewer.
  - `draft` — published but not fully audited; treat as lower confidence.
- `sources` — primary sources (official/primary wherever available). A claim with an
  empty `sources` array is general guidance, not a sourced fact.
- `content_hash` — changes whenever the page body or verification date changes; use it
  to skip re-fetching unchanged pages.
- `facts[].id` — stable id. Safe to cite (`chinaguide.ai fact sim-card.faq.1`).

## Policy rules on visa FAQ 5

The English, Spanish and Chinese visa waiver FAQ (canonical fact number 5)
includes an optional `fact.rules` list in the [fact response](https://chinaguide.ai/api/v1/facts/visa-types.faq.5.json)
and the page JSON. Rule IDs and values are shared across languages. Existing
clients can still read the original claim and page-level `applies_to` label.

Match a rule's `scheme` and `applies_to` conditions to the traveller: destination,
passport country (ISO 3166-1 alpha-2), passport type, trip purpose, and intended
length of stay. Ask for missing conditions. The Singapore rule describes a
separate bilateral agreement and excludes activities requiring prior approval.

Compare the intended **entry date in China** with `effective_from` and
`effective_until` (both inclusive, dates for this version of the rule).
`max_stay_days` limits the individual visit. `verified_at` on the rule records
when its sources were checked. The fact's `stale_after` schedules editorial
review and supplies no evidence of coverage on a travel date.

For a tourist with an ordinary French or Russian passport who meets the other
conditions, the [1 December 2026 notice](https://www.mfa.gov.cn/wjbzwfwpt/kzx/tzgg/202612/t20261201_12070696.html)
covers entry on 2027-01-01 and 2028-12-31. For entry on 2029-01-01, check for a
later official notice before confirming eligibility.

For Brunei, `no_fixed_end` means the official guidance explicitly sets no fixed
end date. For Singapore, `not_stated` means the cited bilateral guidance gives
no end date. Recheck each rule's own `sources` for future travel.

## Change feed

`/api/v1/changes.json` lists recent content commits (180-day window) with
`date`, `commit`, `subject`, and the affected `{ slug, url, json_url }` entries.
`source: "git"` means real history; `source: "content-dates"` is a degraded
verified-date snapshot (no commit data) — do not present it as a changelog.

## Citation guidance

- Cite the page URL (`https://chinaguide.ai/guides/<slug>/`), not the JSON URL.
- Include `last_verified` when the claim is time-sensitive (visas, payments, policies).
- Prefer `facts[].claim` wording over paraphrasing policy numbers/thresholds.
- If `stale_after` has passed, say the information may be out of date.
- For provider claims (e.g. eSIM "no VPN"), preserve the attribution ("the provider
  states…"); do not upgrade it to an independently verified fact.

## Corrections

Found an error? Open an issue at https://github.com/chinatrip/china-travel-site/issues
or email support@chinaguide.ai. The site's editorial policy and correction log are at
https://chinaguide.ai/editorial-policy/ and https://chinaguide.ai/updates/.
