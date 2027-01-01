# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Serve the production build
npm run lint     # ESLint
```

There is no test suite.

### Docker (desarrollo sin instalar Node)

```bash
docker compose up         # Levanta el dev server en http://localhost:3000 (agrega -d para background)
docker compose up --build # Reconstruye la imagen (necesario tras cambiar package.json o Dockerfile.dev)
docker compose down       # Detiene y elimina el contenedor
docker compose logs -f web  # Sigue los logs del dev server
```

El código se monta como volumen, así que **los cambios recargan en caliente** sin reconstruir. Notas no obvias del setup ([Dockerfile.dev](Dockerfile.dev) + [docker-compose.yml](docker-compose.yml)):

- El contenedor corre `next dev --webpack` (no Turbopack) a propósito: el watcher de Turbopack no detecta cambios a través del volumen montado en Windows. Webpack respeta `WATCHPACK_POLLING=true` y sí recarga.
- `node_modules` y `.next` viven en volúmenes anónimos para no mezclar binarios del host (Windows) con los del contenedor (Linux). Por eso, tras cambiar dependencias hay que `docker compose up --build`.

## Architecture

Single-page personal portfolio built with **Next.js 16 (App Router) + React 19 + Tailwind CSS v4**. The site is one page in two languages: `/` (Spanish, `app/(es)`) and `/en` (English, `app/en`). Both render [components/home-page.tsx](components/home-page.tsx), which is a fixed sequence of full-width section components (`Hero`, `About`, `ProjectBento`, `ResearchSpotlight`, `CybersecurityHub`, `TechStack`, `Contact`, `Footer`). To reorder or add a section, edit this file — there is no routing or CMS.

- **Section components** live flat in [components/](components/) and are mostly `"use client"`. Content (projects, links, social handles, copy) is hardcoded as in-file arrays/objects, so editing portfolio content means editing the relevant component directly.
- **Bands** ([components/feature-band.tsx](components/feature-band.tsx)): every project, competition, event and research item is a row (short title, result, photo) that expands in place into a full-width cover plus its content. `glance`, `shortTitle` and `rowPosition` control the closed row. [components/bands-provider.tsx](components/bands-provider.tsx) keeps one band open at a time and mirrors it in the URL hash (`/#hacklab`), so slugs are public links: do not rename them.
- **Terminal and Michi (the cat)**: [components/terminal.tsx](components/terminal.tsx) appears twice: as an auto-typed intro in the hero, and `interactive` in Ciberseguridad, where it is a toy terminal (commands resolve in the browser) with a hidden flag, hinted at by the bytes in [components/hex-background.tsx](components/hex-background.tsx). The flag is intentionally in the client code.
- **UI primitives** in [components/ui/](components/ui/) are shadcn/ui (New York style, Radix-based). Most are unused by the actual page — treat them as a library to draw from, not as load-bearing code.
- **Layout & theming** are set in [components/root-document.tsx](components/root-document.tsx), shared by both root layouts: loads Instrument Sans (`--font-instrument`), Big Shoulders (`--font-shoulders`, giant titles via the `.display` class) and JetBrains Mono (`--font-mono`) via `next/font`, and renders a fixed full-screen glow div behind all content. Light and dark themes come from `next-themes`; the hero, section openers, open covers and the terminal are always dark because they carry the `dark` class themselves. The page background is intentionally transparent so the glow shows through (see `bg-transparent` on `main`).

### Styling
- Tailwind v4 — **no `tailwind.config.js`**. All design tokens (colors as `oklch`, fonts, radius) are CSS variables defined in [app/globals.css](app/globals.css) via `@theme inline`. Change theme colors there, not in a config file.
- **`app/globals.css` is the live stylesheet** (imported by `components/root-document.tsx`). `styles/globals.css` is a stale, unimported duplicate — do not edit it expecting changes to take effect.
- Use the `cn()` helper from [lib/utils.ts](lib/utils.ts) (clsx + tailwind-merge) for conditional classes.
- Icons come from `lucide-react`; custom SVG icons (e.g. the X/Twitter logo) are defined inline within components.

### Conventions
- Path alias `@/*` maps to the repo root (e.g. `@/components/hero`, `@/lib/utils`).
- TypeScript build errors are **ignored at build time** (`next.config.mjs` → `typescript.ignoreBuildErrors: true`) and `images.unoptimized: true`. A successful `npm run build` does not mean the code is type-clean — run type checks separately if correctness matters.
- Remote images are only allowed from `i.ibb.co` (configured in `next.config.mjs`).
- UI copy is **bilingual**: write every user-facing text as `t("español", "English")`, with `t` from `useLanguage()` ([components/language-provider.tsx](components/language-provider.tsx)). Data arrays that contain text are functions that receive `t` (e.g. `getProjects(t)`). Section ids stay in Spanish in both languages, so anchors match.

## v0 / Deployment

This repo is linked to a [v0](https://v0.app) project and auto-deploys on every merge to `main`. v0 can push commits directly, so expect generated/AI-authored code and occasional regenerated files.
