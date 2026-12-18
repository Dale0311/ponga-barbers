# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project
Website for Ponga Barbers (Dolores, Capas, Tarlac — in front of Waltermart).
Status: Slice 0 done (app shell). Pages are built one "slice" at a time (Home, then Services, Hours, Barbers, Contact).
Open business questions (full service list, who runs the site/bookings, cancellation policy) are in the TODO list of `business-facts.md`. Ask, don't guess.
Slice plans live in `docs/plans/` (e.g. `slice-1-home.md`). Read the current slice's plan before working on it, and keep its Status line up to date.

## Source of truth
`business-facts.md` holds all business data (hours, services, prices, staff, location).
Never hardcode these values from memory; read that file, and flag any conflict with it.
Key rule: weekend (Sat–Sun) surcharge of +50 PHP per cut (150→200, 200→250). Closed Mondays.

## Stack
Next.js (App Router), Tailwind CSS, TypeScript.

## Working rules (from the owner of this repo)
1. Ask for permission before any change.
2. Understand the feature fully before doing anything.
3. Challenge assumptions; say so when something is wrong, and correct it.
4. When creating a feature, prefer adding new files. If an existing file must be modified, first explain which file, what will change, and why it is needed — then ask for permission before touching it.
5. Explain things by breaking big topics into small, digestible pieces.


## Commands
- `npm run dev` — start the local dev server (http://localhost:3000)
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint
- `npm start` — serve the production build

No test runner is set up yet; use `npm run build` + `npm run lint` to check work.

## Next.js 16.5
Read the bundled docs in `node_modules/next/dist/docs/` before writing Next.js code. Agent rules from Next.js:
@AGENTS.md

`next dev` writes and restores the blocks in `AGENTS.md` itself (an uncommitted diff there usually comes from it). Don't hand-edit those blocks.

## Architecture
- `src/app/` holds the App Router routes. `layout.tsx` wraps every page in `SiteHeader`, a `<main>` (max-w-5xl) and `SiteFooter`. The import alias `@/*` points to `src/*`.
- New page: add a route folder under `src/app/`, then add its link to `NAV_LINKS` in `src/components/SiteHeader.tsx`.
- Styling: Tailwind v4, set up CSS-first in `src/app/globals.css`. Its `@theme` block defines the brand colors `ink`, `cream` and `brass` (placeholders until Ponga supplies a brand). There is no `tailwind.config` or PostCSS file; Tailwind runs through a Turbopack loader rule in `next.config.ts`.
- `next.config.ts` turns on `cacheComponents` and `partialPrefetching`. Read the bundled Cache Components docs before writing data-fetching or dynamic code.
- Planned (not built yet): when a slice first needs business data, put it in one typed module (e.g. `src/data/business.ts`) that mirrors `business-facts.md`, and compute the weekend surcharge there in one place, not per page.
