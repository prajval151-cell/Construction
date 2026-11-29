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
| "Built by Ruturaj" | Virtual-tour hero + a promo for a prompt pack | Nothing new beyond the above | n/a |

## Guardrails
- These references are luxury/Dubai-coded (pools, glass towers). CLAUDE.md §7 wins: warm Tamil Nadu homes, red soil, coconut trees, the navy/sand/amber palette.
- Everything above is decorative. On mobile it must not block reading, and `prefers-reduced-motion` gets static frames.
