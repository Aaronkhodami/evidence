import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const [owner = '', repository = ''] = (process.env.GITHUB_REPOSITORY || '/').split('/');
const isGitHubBuild = process.env.GITHUB_ACTIONS === 'true';
const isUserSite = repository.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const base = process.env.BASE_PATH || (isGitHubBuild && !isUserSite ? `/${repository}` : '/');
const site = process.env.SITE_URL || (isGitHubBuild ? `https://${owner}.github.io` : 'https://evidence.example.com');

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
