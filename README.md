# EVIDENCE

An editorial publication about psychology, cognitive science, neuroscience and vision, built with Astro, Markdown and Pagefind. It is fully static and configured to deploy on GitHub Pages.

## What is included

- Markdown stories with validated title, description, author, dates, category, tags, images and draft status
- High-impact responsive homepage, story archive, article layout, search and editorial information pages
- Automatically generated routes for every category and tag
- Browser-side full-text search with no hosted search service
- Responsive WebP/AVIF-ready image processing, featured art and Markdown body images
- Canonical URLs, Open Graph/Twitter cards, JSON-LD Article data, sitemap, RSS and robots.txt
- Accessible navigation, semantic HTML, reduced-motion support and a custom 404 page
- GitHub Actions deployment with automatic support for both project Pages and `username.github.io` repositories

## Run locally

```bash
npm install
npm run dev
```

The development server does not contain a Pagefind index yet. To test search exactly as it will work in production:

```bash
npm run build
npm run preview
```

Run the type/content checks with:

```bash
npm run check
```

## Publish on GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push a commit or run the **Deploy EVIDENCE to GitHub Pages** workflow manually.

The build calculates the correct base path from `GITHUB_REPOSITORY`, so a repository named `mind-brain-journal` is published under `/mind-brain-journal/`. A repository named `yourname.github.io` is published at `/`.

For a custom domain, set repository variables named `SITE_URL` and `BASE_PATH`, then expose them in the workflow build step, or update the fallback values in `astro.config.mjs`.

## Write a story

Create a new `.md` file in `src/content/posts/`. The filename becomes the URL slug.

```md
---
title: "A precise, inviting headline"
description: "A search-friendly summary under 180 characters."
date: 2026-08-20
updated: 2026-08-21 # optional
author: "Your Name"
authorRole: "Cognitive Science Correspondent"
category: "Cognitive Science"
tags: ["Attention", "Working Memory"]
featured: false
image: "../../assets/images/your-feature-image.jpg"
imageAlt: "A useful description of the image"
imageCaption: "Credit or context for the featured image."
readingMinutes: 6
draft: false
---

Your article starts here.

## A section heading

Markdown images are processed responsively when their path is relative:

![Descriptive alternative text](../../assets/images/an-in-article-image.jpg)
```

New category and tag pages are created automatically during the next build. Set `draft: true` to keep an unfinished post out of all public routes, feeds and indexes.

## Main project locations

```text
src/content/posts/       Markdown stories
src/assets/images/       Featured and in-article source images
src/pages/               Routes, RSS and robots.txt
src/components/          Reusable publication components
src/styles/global.css    Entire visual system
src/lib/site.ts          Name, description and URL helpers
.github/workflows/       GitHub Pages deployment
```

## Customize the identity

Change the publication name, tagline and description in `src/lib/site.ts`. The palette and type system live at the top of `src/styles/global.css`. The `public/favicon.svg` mark and footer/header wordmarks are intentionally simple to replace.
