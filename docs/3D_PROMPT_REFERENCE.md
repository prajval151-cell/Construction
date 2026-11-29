# Claude Code Prompt — Aarav Construction Company: Premium 3D Scroll Website

Paste everything below into Claude Code.

---

You are building a premium, cinematic, 3D scroll-driven website for **Aarav Construction Company** (aaravconstructioncompany.com). The client said: "I don't want a basic website." The goal is that a visitor feels like they are **walking onto a real construction site and watching a building go up**, from empty land to a finished, lit-up home. It should look like a $10M project's website: fast, cinematic, and built to win bigger contracts.

Before writing code, ask me for (or leave clearly marked placeholders for): company tagline, services list, city/regions served, years in business, number of projects completed, project photos, phone, WhatsApp, email, address, logo file, and brand colors.

## 1. Tech stack
- **Next.js (App Router) + TypeScript + Tailwind CSS**
- **Three.js via React Three Fiber + @react-three/drei** for 3D scenes
- **GSAP + ScrollTrigger** for every scroll-linked animation
- **Lenis** for smooth, inertia scrolling
- **Framer Motion** only for small UI micro-interactions
- All editable content (text, services, projects, stats, contact details) lives in `/content/*.json` or markdown files, so I can update the site myself without touching components. Add a `README.md` explaining how to edit content, swap images, and deploy to Vercel.

## 2. Design direction (premium, not template-looking)
- **Two warm colours only, plus neutrals.** Restraint looks like luxury; too many colours look cheap. Suggested palette: deep charcoal `#111111`, warm concrete/off-white `#EFEBE4`, one accent of safety orange / amber `#E8833A` (used only for CTAs, progress lines, and highlights).
- Typography: a large elegant serif for headlines (e.g. "Instrument Serif" or "Playfair Display") paired with a clean sans for body (e.g. "Inter" or "Manrope"). Huge headline sizes, generous whitespace.
- Short, confident editorial copy, e.g. "The site comes first.", "Bring us the site.", "A considered home. A considered build.", "Make it yours.", "One crew on the site."
- Floating **glassmorphism cards** (blurred background, thin border, soft shadow) for information that sits over 3D/video scenes.
- Sticky, minimal transparent navbar (logo left; About, Services, Projects, Process, Contact; orange "Start a project" pill button right). Turns solid on scroll.
- Thin orange scroll-progress line at the top, plus a section counter like `01 / 07`.

## 3. Page structure: one continuous scroll story

### Section 0: Preloader
Blueprint-style loader: white grid lines on dark navy that draw themselves (SVG stroke animation) into the company logo, with a 0–100% counter. Then the blueprint "lifts away" to reveal the hero.

### Section 1: Hero, "Fly onto the site"
- A full-screen **scroll-scrubbed camera flythrough**: the camera starts above empty land at golden hour, dust in the air, cranes on the horizon, then glides low through concrete columns and slabs of a structure under construction.
- Build it as an **image-sequence scrub on `<canvas>`** (150–250 WebP frames exported from a video, preloaded progressively), driven by GSAP ScrollTrigger with the section pinned. Leave a `/public/sequences/hero/` folder with clear instructions for dropping in my own frames (from drone footage or an AI video tool).
- Headline over the scene: "The site comes first." with a sub-line and two buttons: "Start a project" (orange) and "View our work" (ghost).
- Text fades and changes as the camera moves: "Bring us the site." then a glass card "One crew on the site", plus a short paragraph.

### Section 2: Logo crane-lift moment
One letter of the "AARAV" wordmark is a **real 3D object hanging from a crane hook**. As the user scrolls, the crane lowers the letter into place to complete the logo. Build it in R3F with simple low-poly geometry: crane, cable, hook, extruded letter.

### Section 3: "Watch it rise", building assembles on scroll
- A **3D building in R3F that builds itself floor by floor** as you scroll: foundation, then columns, slabs, brick walls, windows and glass, then final paint and lighting. Scaffolding appears, then disappears at the end.
- On the side, a glass panel with build stages (Foundation, Structure, Masonry, MEP, Finishing, Handover), each highlighting as its stage is reached.
- A **live "Day" counter** linked to scroll progress: `day = round(1 + progress * 639)`. It reads "Day 1" to "Day 640 – Handover".
- Bonus: an alternative **3D cutaway view** where the building rotates slowly and the front wall slices away to show the interiors.

### Section 4: Truck and container section transition
Split-screen moment: on the top half, a **3D construction truck drives in**; the bottom half slides sideways like a panel. The camera then **flies through a shipping container / site office door** into the next section. Use this kind of "fly-through-an-object" transition between at least two major sections.

### Section 5: Services, 3D tilt cards
Services (e.g. Residential Construction, Commercial Buildings, Renovation, Interiors, Turnkey Projects, Project Management) as cards with **3D tilt / parallax on hover** (vanilla-tilt-style, done with Framer Motion or plain JS). Each card shows a photo with layered depth, an icon, a title, and one line of copy. On mobile they become a swipeable carousel.

### Section 6: Projects, "Step inside"
- **Fullscreen scroll-snap gallery**: each project fills the screen with `object-fit: cover` photography, a big serif title, location, sq.ft, and year.
- On "Step inside", the camera **zooms from an aerial exterior shot into the building and moves room by room** (living room, kitchen, bedroom, bathroom), with large titles like "The living room", "Level 3 · The bedroom", "The primary bathroom".
- **Interactive tower floor picker**: on a photo of a tall building, moving the mouse vertically highlights a **glowing band one floor tall** (floor height = tower height in px / number of floors; mouse Y picks the floor). Clicking zooms 6x into that floor and opens its details.

### Section 7: Floor plans drawn on scroll
**SVG path animation**: architectural floor-plan outlines draw themselves line by line as you scroll (stroke-dasharray/dashoffset with ScrollTrigger). Room labels and dimensions fade in after the lines finish.

### Section 8: "Make it yours", finish configurator
An interior view (kitchen or bathroom) with option chips at the bottom: flooring, wall colour, countertop, lighting. Clicking a chip crossfades to the matching render. Headline "Make it yours.", then "Pick your retreat." for the bathroom. Images live in `/content/configurator.json`, so I can add more options myself.

### Section 9: Before → After time-lapse
The same street/plot shown as **5 images crossfading on scroll**: empty land, foundation, structure, finished, night with lights on. Add a draggable before/after slider version for individual projects.

### Section 10: Day-to-night slider
A slider (or scroll) that moves a finished villa from **golden hour to night**, with interior lights turning on window by window.

### Section 11: Trust and stats
Animated count-up numbers (years of experience, projects delivered, sq.ft built, happy families), a client logo strip, and testimonials in glass cards. All values come from content JSON.

### Section 12: Process
A horizontal-scroll pinned section: Consultation, Design & Approval, Estimation, Construction, Quality Check, Handover. Each step is a large numbered card with an icon and a short description.

### Section 13: Contact / CTA, "Bring us the site"
Large serif headline over a dusk site photo. Form fields: Name, Phone, Email, Project type (dropdown), Plot location, Budget range, Message. Add a WhatsApp click-to-chat button, phone, an embedded Google Map, and office address. Form submits to an API route (email via Resend or Formspree; make this configurable via `.env`).

### Footer
Minimal and dark: logo, short line, quick links, contact, social icons, copyright.

## 4. Micro-interactions and polish
- Custom cursor: a small dot plus a ring that grows on links and shows "View" / "Drag" labels.
- Magnetic buttons, underline-draw hover on links, and text reveal (line-by-line mask slide-up) on every headline.
- Subtle film grain / noise overlay and soft vignette on dark sections.
- Floating dust particles in the hero (R3F points, very light).
- Optional ambient site sound toggle (muted by default).

## 5. Performance (non-negotiable)
- Lighthouse 90+ on desktop. Lazy-load all 3D canvases and image sequences with **IntersectionObserver**, so high-resolution photos never slow the page.
- Use draco-compressed GLB models; keep total initial JS small and code-split each 3D section.
- WebP/AVIF images via `next/image`; progressive frame loading for sequences (load every 4th frame first, then fill in).
- **Mobile fallback**: on phones and low-power devices (or with `prefers-reduced-motion`), replace heavy WebGL with lightweight video loops / static images and simpler fades. The site must still look premium on mobile.
- Pause rendering of off-screen canvases.

## 6. SEO and basics
- Proper meta tags, Open Graph image, LocalBusiness / GeneralContractor JSON-LD schema, sitemap, robots.txt.
- Semantic HTML, alt text, keyboard navigation, visible focus states, and colour contrast that passes WCAG AA.
- Separate routes: `/` (the story), `/projects/[slug]` (project detail pages from content files), `/contact`.

## 7. Asset notes
- Use clearly marked placeholder images/models for now, with a list in the README of every asset I need to replace (hero frame sequence, building GLB, project photos, configurator renders, time-lapse images).
- Suggest how to generate the cinematic frames: drone footage of a real Aarav site, or AI image/video tools. Keep all imagery consistent: the same golden-hour light, the same materials, so every shot looks like part of the same building.

## 8. How to work
1. First show me the folder structure and a short build plan, then build in phases: (a) layout, design system, navbar, smooth scroll; (b) hero sequence + preloader; (c) building-assembly 3D section + day counter; (d) services, projects, floor-picker, floor plans; (e) configurator, time-lapse, day/night; (f) contact, SEO, performance pass, mobile fallback.
2. After each phase, run it locally and tell me what to check in the browser.
3. Keep components small and well named (`HeroSequence`, `BuildingAssembly`, `CraneLogo`, `FloorPicker`, `FloorPlanDraw`, `FinishConfigurator`, `TimelapseCrossfade`, `DayNightSlider`) so I can maintain and extend the site myself.
