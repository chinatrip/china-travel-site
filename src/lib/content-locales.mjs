// Collection names are internal. Public routes use short prefixes, while
// language metadata uses BCP 47 tags.
export const contentLocales = {
  guides:   { section: 'guides', prefix: '',    lang: 'en' },
  apps:     { section: 'apps',   prefix: '',    lang: 'en' },
  guidesEs: { section: 'guides', prefix: '/es', lang: 'es' },
  guidesZh: { section: 'guides', prefix: '/zh', lang: 'zh-CN' },
  appsZh:   { section: 'apps',   prefix: '/zh', lang: 'zh-CN' },
};

export const contentSources = Object.entries(contentLocales).map(([collection, { section, prefix }]) => ({
  collection, dir: `src/content/${section}${prefix}`,
}));

export function routeBase(collection) {
  const { prefix, section } = contentLocales[collection];
  return `${prefix}/${section}`.slice(1);
}

// Both the Astro loader and the alternate-language manifest read this gate.
// A file on disk may be a draft even when its top-level status is omitted.
export function isPublishedPage(page) {
  return (page.status ?? 'audited') === 'audited'
    && page.review?.status === 'audited'
    && Array.isArray(page.verified_against)
    && page.verified_against.length > 0;
}
