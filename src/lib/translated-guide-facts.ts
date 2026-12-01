import { getCollection } from 'astro:content';

// source_en identifies the audited English guide that receives Wiki-owned rules.
// Keep translated FAQ text and aliases; only the canonical rule data is shared.
export async function getTranslatedGuidesForFacts(locale: 'guidesEs' | 'guidesZh') {
  const [translations, originals] = await Promise.all([
    getCollection(locale, ({ data }) => data.status === 'audited'),
    getCollection('guides', ({ data }) => data.status === 'audited'),
  ]);
  const rulesBySource = new Map(originals.map(entry => [`guides/${entry.id}`, entry.data.policy_rules]));
  return translations.map(entry => ({
    ...entry,
    data: { ...entry.data, policy_rules: rulesBySource.get(entry.data.source_en ?? '') },
  }));
}
