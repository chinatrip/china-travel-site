import { existsSync, readFileSync, readdirSync } from 'node:fs';
import matter from 'gray-matter';
import { contentSources, contentLocales, isPublishedPage } from './content-locales.mjs';

export const DEFAULT_LOCALE = 'en';
export const LOCALES = ['en', 'es', 'zh-CN'];

// Endonyms (each language named in itself) for the language switcher. Add a
// locale here + to LOCALES (+ its TRANSLATIONS entries) and the switcher menu
// grows automatically — no switcher markup changes needed.
export const LOCALE_LABELS = {
  en: 'English',
  es: 'Español',
  'zh-CN': '简体中文',
};

// og:locale value per locale (the region form OG crawlers expect).
export const OG_LOCALE = {
  en: 'en_US',
  es: 'es_ES',
  'zh-CN': 'zh_CN',
};

// Static reader pages and published article pairs share one alternate group per English path.
const groups = new Map();
function register(en, lang, path) {
  if (!groups.has(en)) groups.set(en, { en });
  groups.get(en)[lang] = path;
}

register('/', 'es', '/es/');
for (const path of ['/', '/guides/', '/apps/', '/search/', '/checklist/', '/tools/visa-checker/', '/about/', '/editorial-policy/', '/updates/']) {
  register(path, 'zh-CN', '/zh' + path);
}
for (const { collection, dir } of contentSources) {
  const { lang, prefix, section } = contentLocales[collection];
  if (!prefix || !existsSync(dir)) continue;
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.md'))) {
    const source = `src/content/${section}/${file}`;
    if (!existsSync(source)) continue;
    const published = (path) => isPublishedPage(matter(readFileSync(path, 'utf8')).data);
    if (!published(source) || !published(`${dir}/${file}`)) continue;
    const en = `/${section}/${file.slice(0, -3)}/`;
    register(en, lang, prefix + en);
  }
}
export const TRANSLATIONS = [...groups.values()];

// UI chrome strings per locale. Keep keys in sync across locales; t() falls back
// to the default locale (then the raw key) for any gap, so a missing string
// degrades to English rather than throwing.
export const UI = {
  'zh-CN': {
    home: '首页', travelGuides: '旅行指南', essentialApps: '实用应用', lastVerified: '最近核验',
    by: '核验方', faqHeading: '常见问题', relatedHeading: '相关指南', sourcesHeading: '来源与核验',
    sourcesIntro: '本页参考了以下来源。', editorialPre: '了解我们的', editorialLink: '编辑与核验政策', editorialPost: '。',
  },
  en: {
    home: 'Home',
    travelGuides: 'Travel Guides',
    essentialApps: 'Essential Apps',
    lastVerified: 'Last verified',
    by: 'by',
    faqHeading: 'Frequently Asked Questions',
    relatedHeading: 'Related Guides',
    sourcesHeading: 'Sources & verification',
    sourcesIntro: 'This guide was checked against the following sources:',
    editorialPre: 'Learn how we verify and update our guides in our ',
    editorialLink: 'editorial policy',
    editorialPost: '.',
  },
  es: {
    home: 'Inicio',
    travelGuides: 'Guías de viaje',
    essentialApps: 'Aplicaciones esenciales',
    lastVerified: 'Última verificación',
    by: 'por',
    faqHeading: 'Preguntas frecuentes',
    relatedHeading: 'Guías relacionadas',
    sourcesHeading: 'Fuentes y verificación',
    sourcesIntro: 'Esta guía se contrastó con las siguientes fuentes:',
    editorialPre: 'Consulta cómo verificamos y actualizamos nuestras guías en nuestra ',
    editorialLink: 'política editorial',
    editorialPost: '.',
  },
};

/** A localized UI string, falling back to the default locale then the raw key. */
export function t(locale, key) {
  return UI[locale]?.[key] ?? UI[DEFAULT_LOCALE][key] ?? key;
}

/** The section-hub URL for a locale (default locale lives at the site root). */
export function localeHome(locale) {
  return { en: '/', es: '/es/', 'zh-CN': '/zh/' }[locale];
}

/**
 * Only offer actual counterparts of the current page.
 *
 * @param {string} pathname
 * @returns {{ locale: string, label: string, href: string, current: boolean }[]}
 */
export function localeSwitchTargets(pathname) {
  const current = localeOf(pathname);
  const alts = alternatesFor(pathname);
  return (alts ?? [{ hreflang: current, path: normalize(pathname) }])
    .filter(({ hreflang }) => hreflang !== 'x-default')
    .map(({ hreflang: locale, path: href }) => ({
      locale, href, label: LOCALE_LABELS[locale], current: locale === current,
    }));
}

/**
 * Whether a translated page is stale relative to its English source: true when
 * the English source has been re-verified more recently than the translation
 * recorded. Missing translation date → treated as stale (needs attention);
 * missing source date → not stale (nothing to compare against). ISO YYYY-MM-DD
 * strings compare lexicographically.
 *
 * @param {string | undefined} sourceLastVerified - translation's recorded source_last_verified
 * @param {string | undefined} enLastVerified - the English source's current last_verified
 * @returns {boolean}
 */
export function isTranslationStale(sourceLastVerified, enLastVerified) {
  if (!enLastVerified) return false;
  if (!sourceLastVerified) return true;
  return enLastVerified > sourceLastVerified;
}

/** Canonical trailing-slash form used for all registry lookups. */
function normalize(pathname) {
  if (!pathname) return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/**
 * Locale of a pathname, inferred from its leading path segment. Only a real
 * `/<locale>/` segment counts, so English slugs that merely start with the
 * locale letters (e.g. /guides/esim/) stay English.
 *
 * @param {string} pathname
 * @returns {string} a member of LOCALES
 */
export function localeOf(pathname) {
  const p = normalize(pathname);
  for (const loc of LOCALES) {
    if (loc === DEFAULT_LOCALE) continue;
    if (p.startsWith(localeHome(loc))) return loc;
  }
  return DEFAULT_LOCALE;
}

/**
 * Reciprocal hreflang alternates for a pathname, or `null` when the page has no
 * translation (English-only pages keep their historical head untouched).
 *
 * @param {string} pathname
 * @returns {{ hreflang: string, path: string }[] | null} includes an
 *   `x-default` entry pointing at the English URL, or null.
 */
export function alternatesFor(pathname) {
  const p = normalize(pathname);
  const group = TRANSLATIONS.find((g) =>
    Object.values(g).some((v) => normalize(v) === p),
  );
  if (!group) return null;

  const alts = [];
  for (const loc of LOCALES) {
    if (group[loc]) alts.push({ hreflang: loc, path: normalize(group[loc]) });
  }
  // x-default → the default-locale (English) URL.
  if (group[DEFAULT_LOCALE]) {
    alts.push({ hreflang: 'x-default', path: normalize(group[DEFAULT_LOCALE]) });
  }
  return alts;
}
