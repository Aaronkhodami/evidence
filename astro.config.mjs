import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import { figurePlugin } from './src/lib/rehype-figure.mjs';

// This blog is served at https://aaronkhodami.org/evidence/ (a GitHub Pages
// project site under the aaronkhodami.org custom domain). Both values are fixed
// here on purpose so canonical URLs, the sitemap and RSS are always correct,
// whether the build runs locally or in GitHub Actions.
const site = process.env.SITE_URL || 'https://aaronkhodami.org';
const base = process.env.BASE_PATH || '/evidence';
const basePrefix = base === '/' ? '' : base.replace(/\/$/, '');

// --- Sitemap <lastmod> from each post's front matter ----------------------
const postsDir = new URL('./src/content/posts/', import.meta.url);
const lastmodBySlug = new Map();
let newest = 0;
for (const file of fs.readdirSync(postsDir)) {
  if (!/\.mdx?$/.test(file)) continue;
  const text = fs.readFileSync(new URL(file, postsDir), 'utf8');
  const field = (name) => text.match(new RegExp(`^${name}:\\s*["']?([^"'\\r\\n#]+)`, 'm'))?.[1]?.trim();
  if (/^draft:\s*true/m.test(text)) continue;
  const slug = (field('slug') || file.replace(/\.mdx?$/, '')).toLowerCase();
  const stamp = new Date(field('updated') || field('date') || '');
  if (Number.isNaN(stamp.valueOf())) continue;
  lastmodBySlug.set(slug, stamp);
  newest = Math.max(newest, stamp.valueOf());
}

// Old URLs that were already public before posts moved to /evidence/<slug>/.
const legacyNewsSlugs = [
  'how-the-brain-keeps-the-visual-world-still',
  'when-organoids-begin-to-signal',
  'why-confidence-and-accuracy-come-apart',
  'working-memory-is-not-a-storage-box',
];
const redirects = {
  '/news/': `${basePrefix}/archive/`,
  ...Object.fromEntries(legacyNewsSlugs.map((slug) => [`/news/${slug}/`, `${basePrefix}/${slug}/`])),
};

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      // Keep utility pages out of the index: 404, internal search, redirect stubs.
      filter: (page) => !/\/(404|search|news)\/$/.test(page),
      serialize(item) {
        const path = new URL(item.url).pathname.slice(basePrefix.length).replace(/^\/|\/$/g, '');
        const stamp = lastmodBySlug.get(path) || (path === '' || path === 'archive' ? newest && new Date(newest) : undefined);
        if (stamp) item.lastmod = stamp.toISOString();
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
    processor: satteri({ hastPlugins: [figurePlugin] }),
  },
});
