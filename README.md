# herculewu.github.io

My personal website: CV, projects, and life notes. Built with [Astro](https://astro.build) and deployed to GitHub Pages automatically on every push to `main`.

## Editing content (no coding needed)

You can edit any of these files directly on GitHub (pencil icon → commit). The site rebuilds in about a minute.

| What | Where |
|---|---|
| Name, intro, email, social links, avatar, CV PDF | `src/site.config.ts` |
| CV page | `src/pages/cv.md` |
| Projects (one file each) | `src/content/projects/*.md` |
| Life / blog posts (one file each) | `src/content/life/*.md` |
| Images, PDFs, avatar | `public/` (e.g. `public/images/x.png` → `/images/x.png`) |

### New project

Create `src/content/projects/my-project.md`:

```md
---
title: My project
summary: One sentence shown on the card.
date: 2026-11-30
tags: [python, simulation]
repo: https://github.com/HerculeWu/my-project   # optional
link: https://arxiv.org/abs/xxxx.xxxxx          # optional
featured: true                                  # show on home page
---

Write about the project here in Markdown.
```

### New life post

Create `src/content/life/2026-12-trip.md`:

```md
---
title: A weekend in the mountains
description: Optional short summary.
date: 2026-12-05
tags: [travel]
cover: /images/mountains.jpg   # optional
---

Your story here.
```

Add `draft: true` to the front matter of any project or post to hide it.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
