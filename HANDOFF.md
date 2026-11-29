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

- **Milestone 6 (part 2)**: `HowItWorks.astro`, pinned horizontal scroll on desktop (section height = track overflow + viewport), stacked cards on phones / reduced motion.
- **Hero switch-over ready**: `scripts/update-hero.sh phone.mp4 [desktop.mp4]` makes both frame sets, writes the six-stage `scenes/hero.json` and switches desktop to full-bleed. Dry-run tested with the interim clip.
- **Milestone 7 (works without renders)**: `Explorer.astro`, a sample plan that draws itself on scroll, room hotspots plus a room list, package chips, and a bottom sheet / side panel showing each package's spec lines per room (mapping in `src/content/explorer.json`). Setting `image` / `finishImages` there switches to the AI cutaway and finish renders.
- **Milestone 8 (built, login untested)**: Decap CMS at `/admin` (`public/admin/config.yml`, pinned decap-cms@3.17.3), GitHub backend via Netlify OAuth. `steps`/`partners`/`gallery` JSON are now `{ "items": [...] }` (the loader unwraps them). Developer notes moved to `docs/DATA_NOTES.md`. `ADMIN_GUIDE.md` (owner) + `docs/LAUNCH.md` (Netlify, OAuth, forms, domain).
- `/about` page built from `src/content/about.md`.

- **Home page redone to match the reference reels (owner decision, see CLAUDE.md)**: `Hero3D.astro` + `src/scripts/build-scene.ts`, a Three.js house (G+1, red-brick feature wall, balcony, pergola, compound wall, palms) that builds over 640svh of scroll: plot strings → footings → frame → walls + bamboo scaffolding → roof → plaster → dusk with lit windows. The camera orbits from aerial to eye level, and `setViewOffset` keeps the house clear of the copy (right on desktop, top on phones). Renders only when progress changes. About 131 KB gz, loaded with a dynamic import. Stage text and details are in `scenes/build3d.json`. The Projects section moved to `/projects`.

- **Realistic hero footage**: `assets-src/1-build-9x16.mp4` (not committed; made with Canva's Locked Transformation from photo #4) → `public/frames/build/` (96 frames, 720w, 4.8 MB). `Hero3D.astro` plays these frames with `ScrollSequence` whenever `scenes/build3d.json` has a `video` block (stage timings in `video.stageAt`); remove that block to fall back to the procedural Three.js house. Desktop shows the upright clip as a tall panel beside the copy. Further footage to make is listed in `docs/ASSET_PROMPTS.md`.

- **Step inside + room tour** (`Tour.astro`, data in `src/content/tour.json`): after the hero, the last build frame zooms through the gate to "Step inside.", then 7 pinned room scenes (living, kitchen, bedroom, bathroom, pooja, staircase, terrace) with a scroll push-in on real photos and per-package spec lines (room → spec mapping reused from `explorer.json`; package choice shared across rooms). Give a room a `video` block (frames from `make-frames.sh`) and it plays the time-lapse instead. `Explorer.astro` (plan + hotspots) is no longer on the home page but is kept.
- Canva: monthly AI limit reached after the hero clip (resets about 2026-12-01). Room clips were not generated. Room photo uploads already in Canva: kitchen MAHcSuCoKMM, bedroom MAHcSktdDEA, bathroom MAHcSjRkzSo, staircase MAHcSpdYhu8.

## Next
- Owner/dev: follow `docs/LAUNCH.md` (deploy, OAuth, collaborators, form email). Then test one save in /admin end to end.
- When AI assets exist: `scripts/update-hero.sh`; explorer renders into `src/assets/explorer/` + `explorer.json`.
- Milestone 7 remainder: time-lapse crossfade (needs 5 matching shots of one plot).
- Milestone 9: SEO (LocalBusiness schema, OG image), GA4 + Meta Pixel, Lighthouse, Instagram in-app browser test.
