# EVIDENCE

The weblog of Aaron Khodami, published at **https://aaronkhodami.org/evidence/**.

Built with [Astro](https://astro.build), Markdown and [Pagefind](https://pagefind.app). It is fully static and is built and deployed by GitHub Actions to GitHub Pages. Posts live at `aaronkhodami.org/evidence/<post-title>/`.

## How it fits with aaronkhodami.org

- `aaronkhodami.github.io` is the main Jekyll site and owns the `aaronkhodami.org` domain.
- This repository (`evidence`) is a GitHub Pages *project* site. Because the main site has a custom domain, GitHub serves this one under `/evidence/` automatically.
- No `CNAME` file belongs in this repository.
- One-time setting: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Write a post

```bash
npm install          # first time only
npm run new -- "Your post title"
npm run dev          # preview at http://localhost:4321/evidence/
```

`npm run new` creates `src/content/posts/your-post-title.md` as a draft. **The file name is the URL.** Drafts (`draft: true`) are visible in `npm run dev` only; they never appear in the published site, sitemap, RSS feed or search.

To publish: set `draft: false` (or delete the line), then commit and push to `main`. GitHub Actions builds and deploys in about a minute.

### Front matter

```md
---
title: "A precise, inviting headline"
description: "110-160 characters. This is the snippet Google shows."
date: 2026-12-22
updated: 2027-01-05          # optional, shown on the post and sent to Google
category: "Cognitive Science"
tags: ["Eye Tracking", "Attention"]
featured: false              # true = cover story on the home page
image: "../../assets/images/my-cover.jpg"   # optional cover image
imageAlt: "What the image shows"            # required when image is set
imageCaption: "Optional caption"
imageCredit: "Optional credit"
canonical: "https://..."     # only if first published elsewhere
draft: true
---
```

Author defaults to Aaron Khodami. Reading time is calculated automatically.

### Images

Put images in `src/assets/images/` and reference them with a relative path. They are resized, converted to WebP and lazy-loaded automatically. The text in brackets is the alt text; the optional quoted text becomes a visible caption:

```md
![A heat map of fixations across a driving scene](../../assets/images/fixation-map.png "Figure 1. Fixation density across 20 drivers.")
```

A full reference of everything a post can contain (tables, code, footnotes, quotes) is in `src/content/posts/markdown-style-guide.md`. It is a draft, so it is only visible in `npm run dev`. Delete it when you no longer need it.

## SEO that is built in

- Canonical URLs on `aaronkhodami.org/evidence/...`, Open Graph and Twitter cards with a 1200x630 image
- JSON-LD structured data: `BlogPosting`, `BreadcrumbList`, `Blog`, `WebSite` and `Person` (linked to aaronkhodami.org)
- `sitemap-index.xml` with accurate `lastmod` dates, and an RSS feed at `/evidence/rss.xml`
- Semantic HTML, one `h1` per page, descriptive alt text enforced for cover images, responsive images with width/height to avoid layout shift
- Redirects from the old `/news/<slug>/` addresses to `/<slug>/`

### Search Console (do once)

`robots.txt` is only read from the domain root, which belongs to the main site. In Google Search Console, open the `aaronkhodami.org` property → **Sitemaps** → submit `https://aaronkhodami.org/evidence/sitemap-index.xml`.

## Project layout

```text
src/content/posts/       Markdown posts (one file = one post)
src/assets/images/       Cover and in-post images
src/pages/               Routes: home, [slug] posts, archive, tags, categories, search, about, RSS
src/components/          Header, footer, cards, breadcrumbs, pagination
src/lib/config.ts        Site name, description, author details
src/lib/site.ts          URL, date and image helpers
src/lib/seo.ts           Structured data
src/styles/global.css    Entire visual system
scripts/new-post.mjs     `npm run new`
.github/workflows/       GitHub Pages deployment
```

## Commands

| Command | Does |
| --- | --- |
| `npm run dev` | Local preview with drafts, hot reload |
| `npm run new -- "Title"` | Create a draft post |
| `npm run build` | Production build plus search index into `dist/` |
| `npm run preview` | Serve the production build (search works here) |
| `npm run check` | Type and content validation |

## Changing the identity

Name, description and author details: `src/lib/config.ts`. Colours and type: the top of `src/styles/global.css`.
