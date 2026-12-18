# Slice 1: Home page

**Status:** In progress. Piece 1 done (2026-12-19, open-status checks all pass). Next: Piece 2.
**Depends on:** Slice 0 (app shell): `layout.tsx`, `SiteHeader`, `SiteFooter`, theme colors.
**Data source:** `business-facts.md`. If this plan and that file disagree, the file wins; flag the conflict.

## Goal
Replace the "Website coming soon" placeholder with a real Home page that tells a visitor:
who the shop is, whether it's open right now, what a cut costs, and how to get there.

## Decisions already made (2026-12-18)
| Question | Decision |
|---|---|
| Sections on the Home page | Hero, Hours + "Open now" badge, Services & prices, Location / map |
| Main call to action | "Walk-ins welcome" + a "See services" button (no booking yet) |
| Contact details (phone, Facebook) | Not shown: not in `business-facts.md` yet |

---

## Piece 1: one place for business data (new files)

### `src/data/business.ts`
- Weekly hours per day, copied from `business-facts.md`:
  - Mon: closed
  - Tue–Fri: 8:00 AM – 5:00 PM
  - Sat–Sun: 8:00 AM – 8:00 PM
- The 4 services and their weekday prices:
  - Taper Fades: 150
  - Short Classics: 150
  - Textured & French Crops: 200
  - Volume & Slicked Styles: 200
- `WEEKEND_SURCHARGE = 50` and a `weekendPrice()` helper (150 → 200, 200 → 250).
  **Rule:** no page ever types a weekend price by hand; it always calls the helper.
- Location text: "Dolores, Capas, Tarlac (in front of Waltermart)".

### `src/lib/open-status.ts`
- A plain function: give it a moment in time, and it returns the shop's status, e.g.
  - "Open · closes 5:00 PM"
  - "Closed · opens Tue 8:00 AM"
- Always uses **Philippine time** (`Asia/Manila`), even if the visitor is abroad.
- Reads hours from `business.ts`, so it never repeats them.

## Piece 2: page sections (new files in `src/components/home/`)

| File | Shows |
|---|---|
| `Hero.tsx` | "Ponga Barbers", a short tagline (placeholder), the location line, **Walk-ins welcome**, and a **See services** button that scrolls down to the price list (`#services`) |
| `HoursSection.tsx` | The weekly hours table plus the `OpenNowBadge` |
| `OpenNowBadge.tsx` | The live Open/Closed badge (see Piece 3) |
| `ServicesSection.tsx` | Each service with its weekday price and weekend price, plus a line explaining the weekend +50 |
| `LocationSection.tsx` | The address, an embedded Google Map, and a **Get directions** link (no API key needed) |

## Piece 3: why the badge is special

- `cacheComponents` is on in `next.config.ts`. That means Next.js **builds the page once
  in advance** and serves the same copy to every visitor, which makes it fast.
- A badge baked in at build time would soon be wrong, so `OpenNowBadge` is a
  **client component**: a piece of the page that runs in the visitor's browser instead of
  on the server.
- How it works: it shows a neutral placeholder first, then reads the clock in a `useEffect`
  and shows the real status, refreshing every minute.
- Reference: `node_modules/next/dist/docs/messages/blocking-prerender-current-time-client.md`
  (section "Move into effect or event handler").
- Result: the rest of the page stays pre-built (static) and fast.

## Piece 4: the one existing file that changes

- **`src/app/page.tsx`:** replace the placeholder with the five sections.
  - Why: this file *is* the home page, and its own comment says the real page is built in Slice 1.
- No other existing file changes. The header already has a "Home" link.

---

## Known gaps / flags
1. **The map pin is approximate.** It points at "Waltermart Capas, Tarlac". Ask Ponga for the shop's exact Google Maps link.
2. **The tagline is a placeholder.** The owner can change it.
3. **Holidays aren't handled.** On Christmas Day the badge would say "Open". This depends on the
   "who updates the site" TODO in `business-facts.md`, so it's out of scope here.
4. **No phone number, Facebook page, photos or logo** until Ponga provides them.

## Out of scope for Slice 1
- Separate Services, Hours, Barbers and Contact pages (later slices)
- Online booking
- Barber profiles

## How to check it (definition of done)
- [ ] `npm run build` passes, and `/` is listed as pre-built (static).
- [ ] `npm run lint` passes.
- [ ] A throwaway script (in the scratchpad, not the repo) runs `open-status` against test times and gets the right text:
  - Monday 10:00 AM → Closed, opens Tue 8:00 AM
  - Tuesday 4:59 PM → Open, closes 5:00 PM
  - Tuesday 5:00 PM → Closed, opens Wed 8:00 AM
  - Saturday 7:30 PM → Open, closes 8:00 PM
  - Sunday 8:00 PM → Closed, opens Tue 8:00 AM
- [ ] Weekend prices show 200 / 250 and weekday prices show 150 / 200.
- [ ] `npm run dev`, then the owner reviews http://localhost:3000 on desktop and phone width.
- [ ] Work is left uncommitted until the owner reviews it.
