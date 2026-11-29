# Handoff: where the build stands (2026-11-29)

Read this with `CLAUDE.md` (the spec) at the start of a new session.

## Done
- **Milestone 1**: Astro 7 + React + TypeScript + Tailwind 4, GSAP/ScrollTrigger + Lenis (`src/scripts/motion.ts`), base layout, header/footer, floating WhatsApp/Call buttons, placeholder home sections, `/about` `/contact` `/privacy` stubs, `netlify.toml`, `scripts/make-frames.sh`.
- **Milestone 2**: content collections (`src/content.config.ts`) seeded from the live site: 4 packages with full specs, steps, services, partners/clients, gallery (8 photos), calculator rates, settings, about. Images in `src/assets/seed/`. Open questions for the owner are in `docs/CONTENT_NOTES.md`.
- Design inspiration from the owner's Instagram reels: `docs/DESIGN_REFERENCES.md` (patterns only, never copy their sites or media).

- **Milestone 3**: `src/components/sections/` Packages (4 cards + "Compare all": sticky-header table on desktop, accordion on phones; rows aligned by `buildComparison` in `src/lib/packages.ts`), Services (snap-scroll cards), Trust (banks, clients, rental/resale banner; testimonials render once files exist), Contact (Netlify Forms `site-visit`, prefilled from `?package=`; hidden `estimate` field ready for the calculator). Pages: `/packages/[slug]` with Product schema, `/contact`, `/thanks`.
- Palette switched to charcoal / off-white / orange (`src/styles/global.css`). `text-orange-dark` is the orange for text on light backgrounds (AA).

## Next
- **Milestone 4**: cost calculator (`src/content/calculator.json`). On "Get exact quote", save the estimate text in `sessionStorage['aarav-estimate']` and go to `/contact`: the form already picks it up.
- Then milestone 5 (projects) per CLAUDE.md §9.

## Not yet done / blocked
- Not deployed to Netlify yet.
- WhatsApp number and email are `TODO` in `src/content/settings.json`.
- AI build videos for the hero not made yet (see `VIDEO_PROMPTS.md`).

## Commands
- `npm install` then `npm run dev` (http://localhost:4321)
- `npm run build` runs `astro check` and then the build
