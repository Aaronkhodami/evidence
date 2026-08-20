import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE, sortPosts, withBase } from '../lib/site';

export async function GET(context: { site?: URL }) {
  const posts = sortPosts(await getCollection('posts', ({ data }) => !data.draft));
  return rss({
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    site: context.site || 'https://evidence.example.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: withBase(`/news/${post.id}/`),
      categories: [post.data.category, ...post.data.tags],
      author: post.data.author,
    })),
    customData: '<language>en-us</language>',
  });
}
