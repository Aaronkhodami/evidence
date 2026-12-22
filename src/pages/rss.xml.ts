import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, absoluteUrl, getPublishedPosts, postPath } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${SITE.name}: ${SITE.tagline}`,
    description: SITE.description,
    site: absoluteUrl('/'),
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: absoluteUrl(postPath(post)),
      categories: [post.data.category, ...post.data.tags],
      author: post.data.author,
    })),
    customData: `<language>en-us</language><atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />`,
  });
}
