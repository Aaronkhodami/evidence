// Pure data only (no Astro imports) so it can be used from content.config.ts too.

export const SITE = {
  name: 'EVIDENCE',
  tagline: 'Mind, brain and vision',
  description:
    'EVIDENCE is the weblog of Aaron Khodami: writing on psychology, cognitive science, neuroscience and vision, and the evidence behind each claim.',
  // Fallback only. The real value comes from `site` in astro.config.mjs.
  url: 'https://aaronkhodami.org',
  locale: 'en_US',
  language: 'en',
  twitter: '@aaronkhodami',
};

export const OWNER = {
  name: 'Aaron Khodami',
  role: 'Postdoctoral researcher, University of Jyväskylä',
  affiliation: 'University of Jyväskylä',
  bio: 'I am a postdoctoral researcher at the University of Jyväskylä, Finland, working on Drive-in-lab to understand the visual aspects of driving.',
  url: 'https://aaronkhodami.org',
  sameAs: [
    'https://orcid.org/0000-0003-0130-7752',
    'https://scholar.google.com/citations?user=WCqPnS4AAAAJ&hl=en',
    'https://www.linkedin.com/in/aaronkhodami/',
    'https://x.com/aaronkhodami',
    'https://github.com/Aaronkhodami',
  ],
};
