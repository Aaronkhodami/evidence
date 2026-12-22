// Usage: npm run new -- "My post title"
// Creates src/content/posts/<slug>.md as a draft, ready to write in.

import fs from 'node:fs';
import path from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Give the post a title, e.g.  npm run new -- "Why eye tracking needs a good calibration"');
  process.exit(1);
}

const slug = title
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');

const reserved = ['about', 'archive', 'categories', 'tags', 'search', 'news', 'pagefind'];
if (!slug || reserved.includes(slug)) {
  console.error(`"${slug}" cannot be used as a post address. Pick a different title.`);
  process.exit(1);
}

const file = path.join('src', 'content', 'posts', `${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`${file} already exists.`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const safeTitle = title.replace(/"/g, '\\"');

fs.writeFileSync(
  file,
  `---
title: "${safeTitle}"
description: "One or two sentences, about 110-160 characters, that make someone want to click from a Google result."
date: ${today}
category: "Cognitive Science"
tags: ["Tag one", "Tag two"]
draft: true
# Optional cover image. Put the file in src/assets/images/ (1200x630 or larger).
# imageAlt is required whenever image is set.
# image: "../../assets/images/${slug}.jpg"
# imageAlt: "Describe what the image shows"
# imageCaption: "Optional caption under the cover image"
---

Start with the question or the finding, in the first sentence.

## First section

Write in Markdown. Add figures with a caption like this:

<!-- ![Alt text describing the image](../../assets/images/${slug}.jpg "Figure 1. Caption shown under the image.") -->
`,
);

console.log(`Created ${file}`);
console.log(`Preview it with: npm run dev  ->  http://localhost:4321/evidence/${slug}/`);
console.log('It is a draft. Set draft: false (or delete the line) when it is ready to publish.');
