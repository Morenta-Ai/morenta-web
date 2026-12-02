# Morenta website

The public website for Morenta (Pvt) Ltd, a software studio in Colombo, Sri Lanka.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4. Fonts load through `next/font`.

## Getting started

Requires Node 22.

```sh
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

## Scripts

| Script | Does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm run start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route type generation and `tsc` |
| `npm run screenshots` | Full-page screenshots of every route against a running server |

## Configuration

| Variable | Meaning |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, for canonical links, the sitemap and social cards |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Address shown on the site for direct email |

## Project layout

| Path | What it holds |
| --- | --- |
| `src/app` | Routes, the root layout and global styles |
| `src/components` | Page sections, grouped by page, plus shared `ui` and `layout` parts |
| `src/content` | All site copy and data: services, projects, partners, FAQs |
| `src/lib` | Small helpers |
| `public/work` | Project screenshots |

Design rules are in [DESIGN.md](DESIGN.md) and code conventions are in [CONTRIBUTING.md](CONTRIBUTING.md).
