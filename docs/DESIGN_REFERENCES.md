# Design references (from owner-supplied Instagram reels, 2026-11-29)

Five screen-recorded reels of other studios' concept sites were shared as inspiration.
They are third-party content: **do not copy their layouts, text or imagery, and do not put the clips in this repo or on the site.**
Below are the general patterns worth adopting, and where each one fits our build order.

| Reel | What it shows | Pattern to adopt | Milestone |
|---|---|---|---|
| "OPUS" (construction business) | Hero scrubs bare concrete frame → finished villa at sunset; centred serif headline changes per stage; thin timeline along the bottom with stage labels | **Stage rail** under the hero canvas: Plot · Footing · Frame · Walls · Roof · Home, active label lights up as the scrub passes it. Headline swap is already in CLAUDE.md §4.1 | 6 |
| same | "Step inside" leads into a full-bleed interior with one-word caption ("The kitchen.") | After the hero, a short **walk-in** beat (VIDEO_PROMPTS Scene 3) before How It Works; optional, needs the clip | 6 |
| same | Editorial split: image left, serif statement right, small dark badge "25+ years" overlapping the photo | Use for About teaser / trust section with our stats (25+ homes) | 3 |
| "ODESSY" (isometric home) | Light beige page; isometric floor plan assembles piece by piece on scroll (plan → walls → furniture → pool); left headline swaps each step; vertical numbered progress on right | Matches VIDEO_PROMPTS Scene 2. Make the **assemble clip a short scrubbed sequence** that lands on the cutaway still, then the hotspots appear | 7 |
| "MERIDIAN" | Dark, room-by-room full-screen photos with numbered captions ("04 — The bedroom, …") | **Numbered room captions** on project gallery pages | 5 |
| "Reposé" (real-estate) | Aerial → floor plan card; arched image masks; big italic serif statement; amenity list with hover image preview; dark-green "Let's talk" closer | Arch-shaped **image reveal masks** (§7 micro-interactions), a **dark closing CTA band** above the footer, hover-preview list for Services on desktop | 3 / 5 |
| "Abhay Constructions" (construction business) | Hero is real site footage (RCC frame, welding sparks) under a dark overlay; a large statement; numbered process cards 01–04 with site photos; "What clients say after handover" with project photos | Closest match to Aarav's own business. Use **real site footage** as a fallback or alternative hero if the AI clips are delayed. **Numbered step cards** for How It Works on mobile. Testimonials tied to photos of the home | 3 / 6 |
| "3.500€ budget" tower → unit | Tower exterior → isometric flat → camera moves into each room, with a small floating info card per room | Shows the **walk-in** idea (Scene 3) working with info cards. For us: a room card carries "what your package includes here" | 7 |
| "AUREN" villa (sketch → real) | Pencil/line drawing of the house turns into the photoreal render; a thin gold line traces a path through the page; thumbnail strip of rooms; ends on an isometric cutaway | A **blueprint → photo reveal** (one wipe, cheap to do: two images plus a mask) as the intro to the cutaway. Gold line = our amber accent as a scroll path | 7 |
| "SOLCO" (gomore.studio) | Big mixed headlines: bold sans + italic serif ("From nothing, *a form.*" "A room *outdoors.*") over full-bleed photos | **Italic-serif emphasis word** in headlines ("Built from *open ground.*"). Fraunces has a good italic | 6 |
| Villa sections (deepankdesigns) | Each scroll step zooms from the exterior into one room; glass info card on the left; ends on a listings grid | Same as the walk-in idea; listings grid = our Projects cards | 5 / 7 |
| "Built by Ruturaj" | Virtual-tour hero + a promo for a prompt pack | Nothing new beyond the above | n/a |

## Guardrails
- These references are luxury/Dubai-coded (pools, glass towers). CLAUDE.md §7 wins: warm Tamil Nadu homes, red soil, coconut trees, the navy/sand/amber palette.
- Everything above is decorative. On mobile it must not block reading, and `prefers-reduced-motion` gets static frames.
