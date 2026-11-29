# Handoff: where the build stands (2026-11-29)

Read this with `CLAUDE.md` (the spec) at the start of a new session.

## Done
- **Milestone 1**: Astro 7 + React + TypeScript + Tailwind 4, GSAP/ScrollTrigger + Lenis (`src/scripts/motion.ts`), base layout, header/footer, floating WhatsApp/Call buttons, placeholder home sections, `/about` `/contact` `/privacy` stubs, `netlify.toml`, `scripts/make-frames.sh`.
- **Milestone 2**: content collections (`src/content.config.ts`) seeded from the live site: 4 packages with full specs, steps, services, partners/clients, gallery (8 photos), calculator rates, settings, about. Images in `src/assets/seed/`. Open questions for the owner are in `docs/CONTENT_NOTES.md`.
- Design inspiration from the owner's Instagram reels: `docs/DESIGN_REFERENCES.md` (patterns only, never copy their sites or media).

- **Milestone 3**: `src/components/sections/` Packages (4 cards + "Compare all": sticky-header table on desktop, accordion on phones; rows aligned by `buildComparison` in `src/lib/packages.ts`), Services (snap-scroll cards), Trust (banks, clients, rental/resale banner; testimonials render once files exist), Contact (Netlify Forms `site-visit`, prefilled from `?package=`; hidden `estimate` field ready for the calculator). Pages: `/packages/[slug]` with Product schema, `/contact`, `/thanks`.
- Palette switched to charcoal / off-white / orange (`src/styles/global.css`). `text-orange-dark` is the orange for text on light backgrounds (AA).

- **Milestone 4**: `src/components/sections/Calculator.astro` (vanilla TS, no React). Floors drive per-floor area inputs; live total + itemised breakdown in Indian format; "Send on WhatsApp" builds a prefilled message (falls back to /contact while `whatsapp` is TODO); "Get exact quote" stores the summary in `sessionStorage['aarav-estimate']` and the contact form attaches it. Tested: G+1, 1200+1000 sq ft, 6000 L sump, 3000 L septic, 140×5 ft wall on Builders Choice = ₹42,15,800.

- **Milestone 6 (part 1)**: `Preloader.astro` (blueprint draw, ≤1.5 s, once per session), `Hero.astro` + `src/scripts/scroll-sequence.ts` (canvas scrub, sticky 320svh, stage rail, swapping headlines, glass card on desktop, stats at the end, reduced-motion stills), orange scroll-progress line in `Base.astro`. **Interim frames** in `public/frames/hero/` are made from real photos 19 → 17 → 4 (the same house going up); config in `src/content/scenes/hero.json`. Swap in the AI clip later with `scripts/make-frames.sh`. Day counter shows once `heroTotalDays` is set in settings.
- All 37 live-site gallery photos are in `src/assets/seed/projects/`. Photos 21 (day, housewarming) and 31 (night) are the same house: use them for the day-to-night slider. 19 (under construction) → 4 (finished) is a real before/after.
- Tailwind v4 note: `scale-x-*` classes use the CSS `scale` property, so JS that sets `style.transform` must not also have a `scale-*` class.

- **Milestone 5**: `Projects.astro` (status filter appears once there are ongoing projects; featured before/after 19 → 4; project cards; day-to-night 21 → 31; "Inside the homes" masonry gallery of 32 interior photos), `BeforeAfter.astro` (wipe by default, `fade` available), `Gallery.astro` (native `<dialog>` lightbox: arrows, swipe, Esc), `/projects/[slug]`. Two projects in `src/content/projects/`; titles are descriptive because names, locations and sizes are still unknown.

## Next
- **Milestone 6 (part 2)**: How It Works as a pinned horizontal scroll on desktop, stacked cards on mobile.
- **Milestone 7**: floor-plan draw + cutaway explorer + finish picker (needs the AI cutaway/finish renders from VIDEO_PROMPTS.md Scenes 2 and 4).

## Not yet done / blocked
- Not deployed to Netlify yet.
- WhatsApp number and email are `TODO` in `src/content/settings.json`.
- AI build videos for the hero not made yet (see `VIDEO_PROMPTS.md`).

## Commands
- `npm install` then `npm run dev` (http://localhost:4321)
- `npm run build` runs `astro check` and then the build
