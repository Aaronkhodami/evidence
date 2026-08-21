import type { CollectionEntry } from 'astro:content';

export const SITE = {
  name: 'EVIDENCE',
  tagline: 'Mind, brain and vision',
  description: 'Independent reporting on psychology, cognitive science, neuroscience, vision and computational models of the mind.',
  author: 'EVIDENCE Editorial Desk',
  locale: 'en_US',
};

const rawBase = import.meta.env.BASE_URL || '/';
export const basePath = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

export function withBase(path = '/') {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${basePath}${cleanPath}` || '/';
}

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
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function sortPosts(posts: CollectionEntry<'posts'>[]) {
  return [...posts].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function getTaxonomy(posts: CollectionEntry<'posts'>[], field: 'tags' | 'category') {
  const counts = new Map<string, number>();
  posts.forEach((post) => {
    const values = field === 'tags' ? post.data.tags : [post.data.category];
    values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
  });
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, slug: slugify(name) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
