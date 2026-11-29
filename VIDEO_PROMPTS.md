# AI Video & Image Prompts — Aarav Construction Scroll Scenes

## Method (gives a consistent house across all scenes)
1. Pick the best **finished Aarav project photo** (front elevation, daylight). This is the "hero house".
2. Use an image model (Nano Banana / Flux Kontext / ChatGPT image) with that photo as reference to make **5 keyframe stills** with the *same camera angle*, one per construction stage (prompts below).
3. Use a video model with **start frame + end frame** (Kling 2.x, Veo 3, or Higgsfield) to animate between each pair of stills (5–8 s each).
4. Join the clips in CapCut. Export **16:9 (desktop)** and **9:16 (mobile)** versions, 24–30 fps, no music, no text.
5. Give the MP4s to Claude Code. It converts them to frame sequences (see CLAUDE.md §5).

**Rules for every prompt:** locked camera unless stated, no people faces, no text/logos, no watermark, photoreal, natural Tamil Nadu suburban setting (red soil, coconut trees, neighbouring houses), consistent lighting.

---

## Scene 1 — Hero build sequence (most important)
Camera: fixed 3/4 front view at eye level, ~25 m from the plot.

**Keyframe A — empty plot**
> Photorealistic wide shot of an empty rectangular residential plot in a Chennai suburb, flat red soil, boundary marked with string lines and pegs, coconut trees and two-storey houses on either side, clear morning light, locked tripod camera, 3/4 front angle, no people, no text.

**Keyframe B — foundation**
> Same plot, same camera angle and lighting. Excavated footing pits with steel reinforcement cages and freshly poured concrete footings, column starter bars sticking up, piles of M-sand and jalli at the side, no people, photoreal.

**Keyframe C — RCC frame**
> Same plot and camera. Two-storey RCC column-and-beam frame standing, plinth beam done, first-floor slab with bamboo props underneath, exposed TMT steel at the top, scaffolding on one side, photoreal, no people.

**Keyframe D — brickwork**
> Same plot and camera. Brick and block walls filled in on both floors, window and door openings visible, scaffolding around the front, cement bags stacked, roof slab complete, photoreal.

**Keyframe E — finished home (use the real Aarav photo as reference)**
> Same plot and camera. The finished modern two-storey home exactly matching the reference photo: plastered and painted, glass windows, main door, gate and compound wall, small garden, warm interior lights on at dusk, photoreal architectural photography.

**Video prompt between each pair (Kling/Veo, start + end frame):**
> Smooth construction timelapse from the first image to the second, locked camera, structure grows naturally, materials appear and are used up, light shifts slightly over time, no people, no camera movement, photoreal.

---

## Scene 2 — Cutaway house explorer (still image + short assemble clip)
**Still (for hotspots):**
> Isometric 3D architectural cutaway of the same modern two-storey Tamil Nadu home, roof and front walls removed to reveal furnished rooms: living room, kitchen with granite counter, dining, bedroom, bathroom with wall tiles, staircase, pooja corner, terrace. Warm beige and white interiors, soft studio lighting, clean light background, high detail, no text.

**Assemble clip (end frame = the still above):**
> Floor plan lines on a light background extrude upward into walls, floors stack, furniture drops into place, ending as the isometric cutaway house. Slow smooth camera orbit of 15 degrees, clean studio look.

## Scene 3 — Walk-in (exterior → interior)
> Camera glides from the front gate of the finished home, through the opening main door, into a bright double-height living room, then turns towards the open kitchen. Smooth steady gimbal move, daytime, photoreal, no people.

## Scene 4 — Package finish levels (4 stills, same room, same angle)
Same living room/kitchen, generated 4 times:
- **Builders Choice:** simple 2×2 vitrified tiles, basic flush doors, plain painted walls, standard switches.
- **Smart Start:** better tiles, laminated doors, false-ceiling cove light.
- **Essential Living:** large-format tiles, wooden-finish doors, feature wall, modular kitchen.
- **Pioneer:** premium marble-look tiles, teak main door, designer lighting, glass railing staircase, touch switches.
> Photoreal interior, identical camera angle and room layout in all four, only finishes change.

## Approximate cost (check current pricing)
- Images: free to low cost (Nano Banana / ChatGPT).
- Video: about 6–10 clips × 5–8 s. Kling/Higgsfield credits are usually the cheapest. Budget roughly ₹1,000–3,000.
