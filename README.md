# cesargcm01.github.io

Professional website of Cesar Castro, live at <https://cesargcm01.github.io>.

Built with [Astro](https://astro.build) and plain CSS. The output is static HTML, hosted on GitHub Pages.

## Run it locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev       # local site with live reload
npm run build     # type-check, then write the site to dist/
npm run preview   # serve the built site
```

## Edit the content

| To change | Edit |
| --- | --- |
| Name, links, areas of work, jobs, education, skills | `src/data/profile.ts` |
| Home page text | `src/pages/index.astro` |
| Projects | `src/content/projects/` (`.md`, or `.mdx` to place components in the text) |
| Colors, fonts, spacing | `src/styles/global.css` |
| Photo | `src/assets/profile.jpg` |
| Failure-rate chart data | Run `python scripts/secom_weekly_failures.py <folder with secom_labels.data>` |

### Add a project

Create `src/content/projects/my-project.md`. The file name becomes the address: `/projects/my-project/`.

```md
---
title: Project title
summary: One or two sentences for the project list.
status: In progress
order: 3
context: Where or when it was done
tools: Python, PostgreSQL
repo: https://github.com/cesargcm01/my-project
demo: https://example.com
---

The write-up, in Markdown.
```

`status` is `In progress` or `Complete`. `context`, `tools`, `repo` and `demo` are optional. Lower `order` values are listed first.

## Publishing

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.
