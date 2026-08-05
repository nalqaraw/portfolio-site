# Resume / Portfolio Site

Personal portfolio and resume site for software engineering job applications. Built with
Next.js (App Router), TypeScript, and Tailwind CSS.

**Live:** https://portfolio-site-nalqaraws-projects.vercel.app

## Features

- Dark/light mode (`next-themes`)
- Client-side project filtering by category
- Scroll-reveal animations
- Contact form that opens a pre-filled `mailto:` link (no backend, no data collected)

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

All copy lives in `src/data/` — edit these files, not the components, to update content:

- `site.ts` — name, tagline, contact links
- `skills.ts`
- `projects.ts`
- `experience.ts`

Search the codebase for `TODO` to find placeholders that still need real content (name, resume
PDF, GitHub/LinkedIn links, About bio, work experience).

## Deploying

Deploys as a static/SSR app anywhere Next.js is supported (e.g. Vercel):

```bash
npm run build
npm run start
```
