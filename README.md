# Fajri Khairan Masti — Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, **shadcn/ui** and **Framer Motion**. The page is statically rendered, so all content and SEO metadata are in the HTML.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Script           | What it does                         |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the dev server                 |
| `pnpm build`     | Production build                     |
| `pnpm start`     | Serve the production build           |
| `pnpm lint`      | ESLint (next/core-web-vitals + TS)   |
| `pnpm typecheck` | TypeScript, no emit                  |

## Environment

Copy `.env.example` to `.env.local` and set:

| Variable               | Purpose                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Production URL, used for canonical URL, Open Graph, sitemap and robots. |

On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when `NEXT_PUBLIC_SITE_URL` is not set.

## Editing content

All copy lives in `src/data/`. Components never hold content.

| File                         | Section                                  |
| ---------------------------- | ---------------------------------------- |
| `src/data/profile.ts`        | Hero, About, metrics, socials, email, SEO description |
| `src/data/experience.ts`     | Experience                               |
| `src/data/skills.ts`         | Stack                                    |
| `src/data/projects.ts`       | Projects (screenshots go in `src/assets/`) |
| `src/data/education.ts`      | Education and Mentoring                  |
| `src/data/certifications.ts` | Certifications                           |

Section order, numbering and navbar links are defined in `src/lib/sections.ts`.

## Project structure

```
src/
  app/           layout (metadata, fonts, JSON-LD), page, OG image, icon, sitemap, robots
  components/
    ui/          shadcn/ui components
    sections/    one file per page section
    motion/      Reveal (fade-in) and Parallax wrappers
  data/          content
  lib/           helpers (site URL, sections, cn)
  assets/        images imported through next/image
```

## Deploy

Push to GitHub and import the repository in Vercel. Set `NEXT_PUBLIC_SITE_URL` once the production domain is known.
