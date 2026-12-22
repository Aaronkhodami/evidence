---
title: "Markdown style guide: everything a post can contain"
description: "A working reference for writing on EVIDENCE: headings, images with captions, tables, code, footnotes and quotes, all rendered exactly as readers will see them."
date: 2026-12-22
author: "Aaron Khodami"
category: "Writing"
tags: ["Style Guide", "Markdown"]
image: "../../assets/images/saccadic-vision.png"
imageAlt: "Abstract illustration of an eye and the paths of rapid eye movements"
imageCaption: "The cover image is optional, but posts with one get a proper social card."
imageCredit: "EVIDENCE / generated editorial artwork"
draft: true
---

This post is a living reference. It is marked `draft: true`, so it shows up in `npm run dev` but never in the published site. Delete it, or keep it as your own cheat sheet.

## Headings build the contents list

Every `##` heading becomes an entry in the "In this post" sidebar and gets its own anchor link, which Google can show as a jump-to link in search results.

### Use `###` for sub-sections

Sub-headings stay out of the sidebar so it remains short.

## Images with captions

Put images in `src/assets/images/` and reference them with a relative path. Astro resizes them, converts them to WebP and lazy-loads them automatically. The text in square brackets is the **alt text** (what a screen reader or Google Images reads); the text in quotes at the end becomes the visible **caption**.

![A human profile surrounded by repeating shapes linked through a changing neural network](../../assets/images/working-memory.png "Figure 1. Captions come from the quoted title after the image path.")

An image with no caption works too:

![An eye merging with visual-cortex layers and a network of neural signals](../../assets/images/vision-neural-signal.png)

## Quotes, lists and emphasis

> A blockquote is styled as a pull quote, so use it for the one sentence you want readers to remember.

You can write **bold**, *italic*, and [links to other sites](https://aaronkhodami.org). Lists work as expected:

- Behavioural results
- Neural measurements
- Computational models

1. State the question.
2. Describe the task.
3. Report the result and its uncertainty.

## Tables

| Measure | Typical use | Notes |
| --- | --- | --- |
| Accuracy | Proportion correct | Ignores confidence |
| Response time | Speed of decisions | Skewed; analyse with care |
| Pupil size | Arousal and effort | Sensitive to luminance |

## Code

Inline code like `fixation_duration` and fenced blocks with syntax highlighting both work:

```python
import numpy as np

def mean_fixation(durations_ms):
    """Average fixation duration in milliseconds."""
    return float(np.mean(durations_ms))
```

## Footnotes

Footnotes are collected at the bottom of the post.[^1] They are useful for citations and asides.

[^1]: Like this one. Linked back to the sentence that cites it.

---

### The takeaway

Write in Markdown, drop images in a folder, and the site handles the responsive images, SEO tags and structured data for you.
