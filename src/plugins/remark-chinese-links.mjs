import { alternatesFor } from '../lib/i18n.mjs';

// Markdown and wiki links share the same published counterparts as the navbar.
export default function remarkChineseLinks() {
  return (tree, file) => {
    if (file.data.astro?.frontmatter?.lang !== 'zh-CN') return;
    function visit(node) {
      if (node.type === 'link' && /^\/(?:zh\/)?(?:guides|apps|about|editorial-policy|updates|checklist|search)(?:[/#?]|$)/.test(node.url)) {
        const url = new URL(node.url, 'https://chinaguide.ai');
        const english = url.pathname.replace(/^\/zh(?=\/)/, '');
        const chinese = alternatesFor(english)?.find((alternate) => alternate.hreflang === 'zh-CN');
        node.url = (chinese?.path ?? english) + url.search + url.hash;
        if (!chinese) node.children.push({ type: 'text', value: '（英文）' });
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
