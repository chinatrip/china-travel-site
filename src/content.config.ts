import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { isPublishedPage } from './lib/content-locales.mjs';

// Coerce dates to strings since YAML auto-parses date-like values as Date objects
const dateOrString = z.union([z.date().transform((d) => d.toISOString().slice(0, 10)), z.coerce.string()]);

// Policy windows are civil dates in the destination, not timestamps or review deadlines.
const policyRule = z.object({
  id: z.string().min(1),
  scheme: z.enum(['unilateral', 'bilateral']),
  applies_to: z.object({
    destination: z.string().regex(/^[A-Z]{2}$/),
    passport_nationalities: z.array(z.string().regex(/^[A-Z]{2}$/)).min(1),
    passport_type: z.literal('ordinary'),
    passport_valid_for_stay: z.boolean().optional(),
    purposes: z.array(z.string()).min(1).optional(),
    prior_approval_activities: z.literal('excluded').optional(),
    max_stay_days: z.number().int().positive(),
  }),
  effective_from: z.iso.date().nullable(),
  effective_until: z.iso.date().nullable(),
  end_status: z.enum(['dated', 'no_fixed_end', 'not_stated']),
  verified_at: z.iso.date(),
  sources: z.array(z.string().url()).min(1),
}).refine(rule => (rule.end_status === 'dated') === (rule.effective_until !== null),
  'A dated policy must specify its last covered entry date')
  .refine(rule => !rule.effective_from || !rule.effective_until || rule.effective_from <= rule.effective_until,
    'End of policy coverage precedes its start');

// Flexible schema matching the wiki's actual front matter format
const contentSchema = z.object({
  title: z.string(),
  policy_rules: z.record(z.string().regex(/^[1-9]\d*$/), z.array(policyRule).min(1)).optional(),
  description: z.string().optional(),
  faqs: z.array(z.object({ q: z.string(), a: z.string(), sources: z.array(z.string().url()).optional(), checked_at: dateOrString.optional(), fact_number: z.number().int().positive().optional(), aliases: z.array(z.object({ q: z.string(), fact_number: z.number().int().positive() })).optional() })).optional(),
  date: dateOrString.optional(),
  reader_question_numbers: z.record(z.string(), z.number().int().positive()).optional(),
  last_verified: dateOrString.optional(),
  verified_against: z.array(z.string()).optional(),
  verified_by: z.string().optional(),
  sources: z.array(z.string()).optional(),
  related: z.array(z.string()).optional(),
  status: z.string().default('audited'),
  category: z.string().optional(),
  volatility: z.string().optional(),
  // i18n (translated pages only): locale + provenance link back to the English
  // source, so the freshness check can flag a translation when its source page
  // is re-verified. See src/lib/i18n.mjs + scripts/check-translation-freshness.mjs.
  lang: z.string().optional(),
  source_en: z.string().optional(),
  source_hash: z.string().optional(),
  source_last_verified: dateOrString.optional(),
  review: z.object({
    status: z.string().optional(),
    page_audit: dateOrString.optional(),
    citation_check: dateOrString.optional(),
    notes: z.string().optional(),
  }).optional(),
}).transform((page) => ({
  ...page,
  status: isPublishedPage(page) ? 'audited' : 'draft',
}));

// Top-level `*.md` only, so a `<collection>/es/` translation subfolder is NOT
// pulled into the English collections — every `getCollection('guides')` across
// the site stays English-only with no per-call-site filtering. Translated pages
// load via the parallel `guidesEs` collection and render under /es/guides/.
const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '*.md' }),
  schema: contentSchema,
});

const apps = defineCollection({
  loader: glob({ base: './src/content/apps', pattern: '*.md' }),
  schema: contentSchema,
});

const guidesEs = defineCollection({
  loader: glob({ base: './src/content/guides/es', pattern: '*.md' }),
  schema: contentSchema,
});

const guidesZh = defineCollection({
  loader: glob({ base: './src/content/guides/zh', pattern: '*.md' }), schema: contentSchema,
});
const appsZh = defineCollection({
  loader: glob({ base: './src/content/apps/zh', pattern: '*.md' }), schema: contentSchema,
});
export const collections = { guides, apps, guidesEs, guidesZh, appsZh };
