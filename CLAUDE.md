# Aarav Construction Company — Website Rebuild (Build Spec)

Put this file in the root of the project folder. Claude Code reads `CLAUDE.md` automatically at the start of every session.

## 1. Goal
Rebuild **aaravconstructioncompany.com** as a premium, cinematic, scroll-driven site that makes visitors feel they are *watching their home being built*. Keep **all existing content** (packages, calculator, projects, partners, lead form) but present it far better. Most visitors arrive from **Instagram on phones**, so the site is **mobile-first** and must stay fast.

The owner (non-developer) must be able to update prices, packages, photos, videos and project entries **without touching code**.

## 2. Tech stack (decided)
| Need | Choice | Why |
|---|---|---|
| Framework | **Astro** + React islands, TypeScript | Static, very fast, easy content collections |
| Styling | Tailwind CSS | Speed |
| Scroll animation | **GSAP + ScrollTrigger**, **Lenis** smooth scroll | Industry standard for these effects |
| "3D" build scenes | **Canvas image-sequence scrubbing** (AI video → WebP frames) | Looks photoreal, runs on cheap phones, no WebGL needed |
| Optional true 3D | React Three Fiber (phase 2 only, desktop only) | Only if budget allows |
| CMS (self-maintained) | **Decap CMS** at `/admin` (git-based, free) | Owner edits in a browser form |
| Hosting | **Netlify** (free tier); admin login via **GitHub through Netlify OAuth** (decided 2026-11-29, instead of Netlify Identity, which Netlify is phasing out) | Works natively with Decap |
| Leads | Netlify Forms → email + Google Sheet (via Zapier/Apps Script) + WhatsApp click-to-chat | No backend to maintain |
| Analytics | GA4 + Meta Pixel (for their Instagram ads) | |

## 3. Content model (all editable in /admin)
Stored as Markdown/JSON in `src/content/`:
- `settings.json` — company name, logo, phone, WhatsApp number, email, address, social links, hero stats (25+ homes, 400+ quality checks, 100% safe money transaction)
- `packages/*.md` — one file per package: `name`, `pricePerSqft`, `order`, `highlight` (bool), and spec groups: Design, Project Management, Structure, Flooring, Tiles & Faucets, Doors & Windows, Painting, Electrical (each a list of bullet strings)
- `steps.json` — How It Works (6 steps): Raise a Request, Meet our Expert, Book with Us, Receive Designs, Track & Transact, Settle In
- `services/*.md` — Residential, Commercial, Industrial, Renovation, Building Maintenance (title, image, short text)
- `projects/*.md` — title, location, status (completed / ongoing), cover, gallery[], beforeImage, afterImage, videoUrl, sqft, package used
- `partners.json` — banking partners (Sundaram Finance, SBI Home Loans, HDFC) + client logos (KVB, Jay Dheep, etc.)
- `calculator.json` — rates and formula inputs (see §6) so prices can change without code
- `testimonials/*.md` — name, text, photo (optional), project link

### Seed content
**First task:** fetch the live site aaravconstructioncompany.com and copy every package spec bullet, About text, services and project photos into the content files above. Do not invent specs. Fix typos ("Transction" → "Transaction", "constuction" → "construction").

Known packages (verify against live site):
| Package | ₹/sqft |
|---|---|
| Builders Choice | 1699 |
| Smart Start | 2099 |
| Essential Living | 2299 |
| Pioneer | 2599 |

## 4. Page structure (single long home page + sub-pages)
### Home `/`
1. **Hero — "Built from open ground."** Full-screen canvas. Scrolling scrubs the *build sequence*: empty plot → footing → RCC columns & steel → brick walls with scaffolding → roof slab → plastered & painted finished home at dusk. Pinned for ~300vh. Headline lines swap per stage. Stats counters fade in at the end. CTA: "Get Free Estimate" + WhatsApp.
2. **How It Works — the build story.** The 6 steps appear one at a time, each paired with a construction stage frame (sticky image left, steps scroll right; stacked on mobile). Progress bar 1–6.
3. **Inside your home — cutaway explorer.** Isometric cutaway house image (AI-generated, matches hero house). Tappable hotspots: Kitchen, Bathroom, Bedroom, Living, Staircase, Terrace, Electrical panel. Tapping opens a sheet showing what **each of the 4 packages** gives in that room (pulled from package specs). Package toggle at top swaps the interior image finish level.
4. **Packages.** 4 cards (price, 3 key highlights, "View full specs"). "Compare all" toggle → sticky-header comparison table grouped by spec category. Accordion details on mobile.
5. **Cost calculator.** See §6. Live total, breakdown, "Send this estimate on WhatsApp" button (prefilled message) and "Get exact quote" (opens lead form with estimate attached).
6. **Projects.** Filter (Completed / Ongoing). Card grid → project page. Featured before/after slider.
7. **Services.** Horizontal scroll cards.
8. **Trust strip.** Banking partners, client logos, "We also do Property Rental & Resale" banner, testimonials carousel.
9. **Contact / Book a site visit.** Name, Mobile, Location, Plot size (optional), Package interest (optional). Floating WhatsApp + Call buttons on every page.

### Merged additions (from `docs/3D_PROMPT_REFERENCE.md`, decided 2026-11-29)
The owner chose to **keep this spec's stack and content** and add the phone-friendly ideas from the 3D prompt. Placement:
- **Preloader**: blueprint grid lines draw themselves into the logo with a 0–100% counter, then lift away. Under 1.5 s, skipped on repeat visits and for reduced motion.
- **Hero**: a stage rail (Plot · Footing · Frame · Walls · Roof · Home) and a **"Day" counter** tied to scrub progress (`day = round(1 + progress × (totalDays − 1))`, totalDays in `settings.json`), with glass caption cards.
- **Floor plan draw**: an SVG plan outline draws itself on scroll (stroke-dashoffset), then room labels and dimensions fade in. Sits before the cutaway explorer.
- **Finish picker** = the cutaway's package toggle: chips crossfade the interior render per package (the "Make it yours." headline).
- **Time-lapse crossfade**: the same plot in 5 images (land → footing → frame → finished → night) crossfading on scroll, inside Projects. Per-project before/after slider as already planned.
- **Day-to-night slider** on the featured finished home (golden hour → windows light up).
- **How It Works** becomes a pinned horizontal scroll on desktop, stacked cards on mobile.
- **Phase 2, desktop only, optional**: real-time 3D in React Three Fiber (crane lowering a letter of the logo, a building assembling floor by floor, a truck/container fly-through transition, tower floor picker). Never loaded on phones or with reduced motion.
- Not adopted: Next.js/Vercel, hand-edited JSON instead of the CMS, generic services list, ambient sound.

### Owner decision 2026-11-29 (overrides §4.1 and §5 for the hero)
The owner wants the home page to feel like the reference reels (cinematic, everything builds as you scroll), **not real site photos**. So:
- The hero is a **procedural real-time 3D build in Three.js** (`src/scripts/build-scene.ts`, `Hero3D.astro`, text in `src/content/scenes/build3d.json`) on **all devices**, with a reduced-motion still. No video or AI assets needed. Every detail chip must come from the package specs.
- Real project photos are **off the home page**; they live on `/projects` and `/projects/[slug]`.
- The image-sequence hero (`Hero.astro`, `scripts/update-hero.sh`) is kept, unused, in case a real build video is wanted later.

### Other pages
- `/projects/[slug]` — gallery (lightbox, swipe), video, before/after, details, CTA
- `/packages/[slug]` — full spec page per package (good for SEO + sharing on WhatsApp)
- `/about`, `/contact`, `/privacy`
- `/admin` — Decap CMS

## 5. Scroll scenes — implementation rules
- Source: MP4 clips from `VIDEO_PROMPTS.md`. Convert with ffmpeg into WebP frame sequences:
  - Desktop: 1920w, ~120–150 frames, quality 70
  - Mobile: 9:16 version, 828w, ~60–80 frames, quality 65
  - Script: `scripts/make-frames.sh input.mp4 outDir width count`
- Component `<ScrollSequence frames basePath pinLength captions[] />`: draws to `<canvas>` with `object-fit: cover` math, preloads first 10 frames eagerly then the rest progressively, uses `requestAnimationFrame`, picks mobile set by viewport.
- Before frames load: show poster (frame 1). `prefers-reduced-motion`: show static stage images with captions, no pinning.
- Budget: hero total ≤ 6 MB mobile, ≤ 12 MB desktop. Lazy-load later sequences.
- Scenes stored in CMS as `scenes/*.md` (name, framesFolder, frameCount, captions) so the owner can replace a scene later.

## 6. Cost calculator (replicate current logic, make it editable)
Inputs: No. of floors (Ground, G+1, G+2, G+3), Package (4 options), built-up area per floor (sqft), RCC water sump (litres; hint "a 4-member family needs ~6000 L"), septic tank (litres), compound wall (length × height ft).
Total = Σ(area per floor × package rate) + sump litres × sumpRate + septic litres × septicRate + (wall length × height × wallRate).
Rates (from the live site, stored in `calculator.json`): sump ₹24/L, septic ₹18/L, compound wall ₹400 per sq ft of wall. Floors go up to G+6, as on the live site. Show itemised breakdown + "Approximate estimate, final quote after site visit" note. Format in Indian numbering (₹12,34,567).

## 7. Design direction
- Mood: premium, warm, trustworthy, local (Tamil Nadu homes, not Dubai towers).
- Palette (decided 2026-11-29): **two warm colours plus neutrals.** Charcoal `#111111` (dark sections, text), warm off-white `#EFEBE4` (page background), concrete grey `#8A8D91` (muted text, lines), and **one accent: safety orange `#E8833A`**, used only for CTAs, progress lines and highlights. Restraint reads as premium.
- Type: a serif display (e.g. "Fraunces" or "Playfair Display") for headlines, "Inter" for body.
- Big imagery, generous spacing, short headlines per stage ("Built from open ground." "Steel set with care." "Walls that last." "Ready to welcome you home.").
- Micro-interactions: magnetic CTA buttons, counters, image reveal masks, line-by-line headline reveals, underline-draw link hovers. Desktop only: custom dot+ring cursor, subtle film grain/vignette on dark sections. Nothing that blocks reading on mobile.
- Glassmorphism cards (blur, thin border, soft shadow) for text that sits over scenes. Thin orange scroll-progress line at the top of the page.

## 8. Performance, SEO, accessibility
- Lighthouse mobile ≥ 85 performance, ≥ 95 accessibility/SEO.
- All images via Astro `<Image>` (AVIF/WebP, responsive sizes). Videos: lazy, muted, `playsinline`, poster set (current site's videos show blank on mobile — fix this).
- Must work inside the **Instagram in-app browser** (test: no `100vh` bugs → use `100svh`, no autoplay-with-sound).
- SEO: titles/descriptions per page, LocalBusiness + Product schema for packages, sitemap, OG images for WhatsApp sharing. Target "house construction in Chennai", "construction cost per sqft Chennai", package names.
- Alt text on all images, keyboard-reachable hotspots, contrast AA.

## 9. Build order (one milestone per session; commit after each)
1. Scaffold Astro + Tailwind + GSAP/Lenis, layout, header/footer, floating WhatsApp/Call. Deploy to Netlify preview.
2. Content collections + seed content from the live site.
3. Static sections: Packages (cards + compare), Services, Trust, Contact form (Netlify Forms).
4. Cost calculator.
5. Projects listing + project pages + lightbox + before/after.
6. Preloader + `ScrollSequence` component with placeholder frames → real frames when videos are ready. Hero (stage rail, Day counter) + How It Works (horizontal on desktop).
7. Floor-plan draw + cutaway explorer with hotspots + finish picker. Time-lapse crossfade + day-to-night slider.
8. Decap CMS `/admin` + GitHub login via Netlify OAuth (see `docs/LAUNCH.md`); write `ADMIN_GUIDE.md` (screenshots-style steps in simple English for the owner).
9. SEO, analytics, performance pass, Instagram-browser testing.
10. Domain switch: point aaravconstructioncompany.com DNS to Netlify, keep old site backup.
11. (Optional, desktop only) R3F phase 2 pieces listed above.

## 10. Open questions for the owner (Aarav)
- Logo files (SVG/PNG) and brand colours
- Original project photos/videos (full resolution) and which project should be the hero house
- WhatsApp number + email for leads
- Sump / septic / compound wall rates for the calculator
- Current hosting + domain registrar login
- Testimonials (2–5) with permission to publish
