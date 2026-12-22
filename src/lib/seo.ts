import { OWNER, SITE, absoluteUrl } from './site';

const personId = `${OWNER.url}/#person`;
const blogId = () => `${absoluteUrl('/')}#blog`;

/** schema.org Person for the blog's author, linked to the main aaronkhodami.org site. */
export function personSchema() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: OWNER.name,
    url: OWNER.url,
    jobTitle: 'Postdoctoral researcher',
    affiliation: { '@type': 'Organization', name: OWNER.affiliation },
    sameAs: OWNER.sameAs,
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${absoluteUrl('/')}#website`,
    name: SITE.name,
    description: SITE.description,
    url: absoluteUrl('/'),
    inLanguage: SITE.language,
    publisher: { '@id': personId },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${absoluteUrl('/search/')}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function blogSchema() {
  return {
    '@type': 'Blog',
    '@id': blogId(),
    name: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: absoluteUrl('/'),
    inLanguage: SITE.language,
    author: { '@id': personId },
    publisher: { '@id': personId },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export { blogId, personId };
