# Sathish Kumar K — Modern Portfolio Website

Redesigned portfolio website built with **React 18**, **TypeScript**, **Tailwind CSS v4**, and **Vite**, ready for deployment to GitHub Pages (`https://sathish-programmer.github.io/portfolio/`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Design & Tech Highlights (v3)

- Dark-first theme (follows the visitor's OS setting, with a toggle) built on Geist and Geist Mono, a grid background with soft colour glows, and frosted-glass cards
- Hero: rotating role text, a live `engineer.config.ts` code window, and stats that count up as they scroll into view
- Scrolling strip of tech logos (pauses on hover)
- **Architecture** section: clickable reference architecture for FinTech systems, plus code examples (NestJS, Redis cache-aside, PostgreSQL indexing, queue workers)
- **Stack** section: hands-on years for each technology, worked out from the career timeline in `portfolio.ts`
- Cards that glow under the cursor, sections that fade in on scroll, and reduced animation for visitors who turn motion off

## Updating Content

All profile details, career timeline, featured projects, open-source npm packages, skills, architecture layers (`ARCH_NODES`) and code patterns (`CODE_PATTERNS`) live in `src/data/portfolio.ts`. Tech-years bars update automatically when you edit `EXPERIENCES`.

## GitHub Pages Deployment

Push to `main` — `.github/workflows/deploy.yml` automatically builds `dist/` and deploys to GitHub Pages.
