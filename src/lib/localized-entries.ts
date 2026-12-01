import { getCollection } from 'astro:content';

// Walk the English collection once so both languages use the same published
// entries and order, even when the translated titles sort differently.
export async function localizedEntries(section: 'guides' | 'apps', chinese: boolean) {
  const published = ({ data }: { data: { status: string } }) => data.status === 'audited';
  const english = await getCollection(section, published);
  const translations = chinese
    ? await getCollection(section === 'guides' ? 'guidesZh' : 'appsZh', published)
    : [];
  const byId = new Map(translations.map(entry => [entry.id, entry]));
  return english.map(source => {
    const translated = byId.get(source.id);
    const entry = translated ?? source;
    const href = (translated ? '/zh/' : '/') + section + '/' + source.id + '/';
    return {
      ...entry,
      href,
      sourceTitle: source.data.title,
      data: {
        ...entry.data,
        title: chinese && !translated ? source.data.title + '（英文）' : entry.data.title,
      },
    };
  });
}
