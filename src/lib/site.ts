import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import defaultCover from '../assets/images/vision-neural-signal.png';
import { SITE, OWNER } from './config';

export { SITE, OWNER };
export type Post = CollectionEntry<'posts'>;

const rawBase = import.meta.env.BASE_URL || '/';
export const basePath = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');
export const siteOrigin = String(import.meta.env.SITE || SITE.url).replace(/\/$/, '');

/** Paths that belong to the site itself. A post may not use these as its slug. */
export const RESERVED_SLUGS = new Set([
  'about', 'archive', 'categories', 'tags', 'search', 'news',
  'rss.xml', 'sitemap-index.xml', 'sitemap-0.xml', '404', 'pagefind', '_astro',
]);

export function withBase(path = '/') {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${basePath}${cleanPath}` || '/';
}

/** Absolute URL on the public domain, e.g. https://aaronkhodami.org/evidence/my-post/ */
export function absoluteUrl(path = '/') {
  return new URL(withBase(path), `${siteOrigin}/`).toString();
}

export const postPath = (post: Pick<Post, 'id'>) => `/${post.id}/`;
export const postUrl = (post: Pick<Post, 'id'>) => withBase(postPath(post));

export function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function sortPosts(posts: Post[]) {
  return [...posts].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * All published posts, newest first.
 * Drafts are visible only in the local dev server (`npm run dev`) so you can preview
 * them; they never appear in a production build, sitemap, RSS feed or search index.
 */
export async function getPublishedPosts() {
  return sortPosts(await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft));
}

export function getTaxonomy(posts: Post[], field: 'tags' | 'category') {
  const counts = new Map<string, number>();
  posts.forEach((post) => {
    const values = field === 'tags' ? post.data.tags : [post.data.category];
    values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
  });
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, slug: slugify(name) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Word count of the Markdown source, ignoring code blocks and image syntax. */
export function wordCount(post: Post) {
  return (post.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

export function readingMinutes(post: Post) {
  return post.data.readingMinutes ?? Math.max(1, Math.round(wordCount(post) / 225));
}

/** The post's cover image, or the site default so every card and social share has art. */
export function getCover(post: Post): { src: ImageMetadata; alt: string; isDefault: boolean } {
  return post.data.image
    ? { src: post.data.image, alt: post.data.imageAlt ?? '', isDefault: false }
    : { src: defaultCover, alt: '', isDefault: true };
}

export { defaultCover };

/** 1200x630 JPEG for Open Graph, Twitter cards and JSON-LD. Returns an absolute URL. */
export async function socialImageUrl(src: ImageMetadata) {
  const optimized = await getImage({ src, width: 1200, height: 630, fit: 'cover', format: 'jpg' });
  return new URL(optimized.src, `${siteOrigin}/`).toString();
}

/** Posts that share the most tags/category with `post`, best first. */
export function getRelated(post: Post, all: Post[], limit = 2) {
  const score = (other: Post) =>
    other.data.tags.filter((tag) => post.data.tags.includes(tag)).length * 2 +
    Number(other.data.category === post.data.category);
  return all
    .filter((other) => other.id !== post.id)
    .sort((a, b) => score(b) - score(a) || b.data.date.valueOf() - a.data.date.valueOf())
    .slice(0, limit);
}
