// Markdown plugin (Astro 7 / Sätteri hast plugin).
//
// Turns a Markdown image that sits alone in a paragraph into <figure>, and uses the
// optional Markdown title as the visible <figcaption>:
//
//   ![Alt text describing the image](../../assets/images/post/chart.png "Figure 1. The caption.")
//
// Alt text is for accessibility and image search; the quoted title is the caption.

const isBlankText = (node) => node.type === 'text' && !node.value.trim();

export const figurePlugin = {
  name: 'evidence-figure',
  element: {
    filter: ['p'],
    visit(node, ctx) {
      const meaningful = node.children.filter((child) => !isBlankText(child));
      const only = meaningful[0];
      if (meaningful.length !== 1 || only.type !== 'element' || only.tagName !== 'img') return;

      const properties = { ...only.properties };
      const caption = properties.title;
      delete properties.title;

      const children = [{ type: 'element', tagName: 'img', properties, children: [] }];
      if (caption) {
        children.push({
          type: 'element',
          tagName: 'figcaption',
          properties: {},
          children: [{ type: 'text', value: String(caption) }],
        });
      }
      ctx.replaceNode(node, {
        type: 'element',
        tagName: 'figure',
        properties: { className: ['post-figure'] },
        children,
      });
    },
  },
};
