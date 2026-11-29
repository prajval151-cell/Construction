# Realistic footage for the scroll story: shot list + prompts

The home page plays these clips **frame by frame as the visitor scrolls**, like the reference reels.
Make each clip, download the MP4 (no music needed), and send it in the chat. The developer converts it with
`scripts/make-frames.sh` and wires it into the page.

## Free tools that make this quality
| Tool | Free? | Best for | Watch out |
|---|---|---|---|
| **Google Gemini app / Google Flow (Veo)** | a few free generations | most realistic video, good camera moves | short daily limit |
| **Kling AI** (klingai.com) | free daily credits | **start frame + end frame** time-lapses (best for the build) | free plan adds a watermark: crop it, or use 1 month paid (~₹800) |
| **Hailuo / MiniMax** (hailuoai.video) | free credits | interiors, smooth gimbal moves | watermark on free plan |
| **Luma Dream Machine** | free tier | camera fly-throughs | |
| **Canva** (already connected here) | uses your monthly AI limit | time-lapse from your own photo | 15 s max per clip |
| **Gemini (Nano Banana) / ChatGPT images** | free | the still keyframes and interiors | |
| **CapCut** (free) | | join clips, export 9:16 and 16:9 | turn off auto-captions and music |

**Every clip:** no text, no logos, no watermark, no people's faces, **locked or slow steady camera**, photoreal,
**Tamil Nadu suburban setting** (red soil, coconut palms, neighbouring 2–3 storey houses, overhead wires),
24–30 fps, **1080 × 1920 (9:16) for phones**, and if you can also **1920 × 1080 (16:9) for desktop**.

Keep **one house** throughout. Use **photo #4** (the finished three-storey house in the gallery,
`src/assets/seed/projects/photo-4.jpg`) as the reference/end frame, or the house from clip 1 once it's made.

---

## The scroll story (in order)

### 1. Build time-lapse: empty plot → finished house (12–15 s) ★ most important
Being made in Canva now (9:16). For a 16:9 version, or to redo it in Kling with start + end frames:

**Start frame (image prompt):**
> Photorealistic street-level photo of an empty residential plot in a Chennai suburb, flat red soil with string lines and wooden pegs marking a house outline, a white two-storey house on the left and a pale yellow-green building on the right, overhead electric wires, concrete road in front, soft overcast daylight, no people, no text.

**End frame:** photo #4 (finished house).

**Video prompt (start + end frame):**
> Smooth construction time-lapse from the first image to the second, camera completely locked. Workers with faces turned away dig footings, tie steel, pour concrete columns and slabs on bamboo props floor by floor, lay red brick walls behind bamboo scaffolding, then plaster and paint; scaffolding comes down and the finished house remains. Real physics, nothing morphs, clouds move across an overcast sky, no text, no logos.

### 2. Day → night of the same house (5–6 s)
> Same locked camera as the finished house photo. Time-lapse from soft afternoon to blue-hour dusk: the sky darkens, warm interior lights switch on window by window, the gate light and wall lights turn on. Nothing else changes. Photoreal, no people, no text.

### 3. Walk-in: gate → main door → living room (8–10 s)
> Camera glides at eye level from the street through the open black gate of this finished house, up two steps, through the opening teak main door, into a bright double-height living room with white marble-look floor tiles, warm cove lighting and a sofa, then turns slowly toward an open modular kitchen. Smooth steady gimbal move, daytime, photoreal, no people, no text.

### 4. Interior tour (one clip per room, 5–6 s each, same style and light)
Use the same house and interior style in all of them (warm white walls, marble-look floor, teak wood, soft daylight):
- **Kitchen:** "Slow dolly along an L-shaped modular kitchen with black granite counter, stainless steel sink, glossy white cabinets, chimney and hob, morning light from a grilled window, photoreal, no people, no text."
- **Bedroom:** "Slow push-in to a master bedroom with a queen bed, full-height wardrobe with sliding glossy doors, AC above the window, soft evening lamp light, photoreal, no people, no text."
- **Bathroom:** "Slow pan across a bathroom with full-height blue marble-look wall tiles, wall-hung toilet, counter-top wash basin, glass shower partition, warm downlights, photoreal, no people, no text."
- **Pooja room:** "Slow push-in to a small pooja room with a carved wooden jali door, brass lamp glowing, white marble floor, warm light, photoreal, no people, no text."
- **Staircase:** "Camera rises slowly up a staircase with dark granite steps and a steel and glass railing, a skylight with a decorative jali pattern above, photoreal, no people, no text."
- **Terrace:** "Camera walks out onto a terrace with red clay tiles, white parapet and a pergola, coconut palms and the neighbourhood beyond at golden hour, photoreal, no people, no text."

### 5. Isometric cutaway (one still + one 6–8 s clip), for "Make it yours"
**Still (image prompt):**
> Isometric 3D architectural cutaway of the same modern three-storey Tamil Nadu home, roof and front walls removed to reveal furnished rooms: living room, kitchen with granite counter, dining, bedroom, bathroom with wall tiles, staircase, pooja corner, terrace. Warm beige and white interiors, soft studio lighting, clean light-beige background, high detail, no text.

**Clip (end frame = the still):**
> Floor-plan lines on a light beige background extrude upward into walls, floors stack, furniture drops into place, ending exactly as the isometric cutaway house. Slow smooth camera orbit of 15 degrees, clean studio look, no text.

### 6. Four finish levels (4 stills, same living room, same angle), for the package picker
Same prompt four times, only the finishes change:
> Photoreal interior of a living room and open kitchen in a Tamil Nadu home, identical camera angle and room layout, eye level, daylight. **[finish]**. No people, no text.
- **Builders Choice:** 2×2 ft vitrified floor tiles, white panel doors, plain painted walls, standard white switches, simple sliding aluminium windows.
- **Smart Start:** 2×2 ft glossy vitrified tiles, flush doors, UPVC windows, a false-ceiling cove light, steel railing.
- **Essential Living:** large 4×2 ft tiles, wooden-finish doors, a textured feature wall, modular kitchen, glass balcony railing.
- **Pioneer:** 6×6 ft quartz-look tiles, designer teak main door, glass-touch switches, designer pendant lights, glass staircase railing.

### 7. (Optional) Opening aerial (5–6 s)
> Drone shot at golden hour slowly descending over a green Chennai suburb with coconut palms and low houses toward one empty red-soil plot, smooth, photoreal, no text.

---

## What to send
- The MP4s (any size up to ~200 MB each), named by number, e.g. `1-build-9x16.mp4`, `3-walkin-16x9.mp4`.
- The stills as JPG/PNG (`5-cutaway.jpg`, `6-pioneer.jpg` …).
- If you only manage some, send **1, 2 and 3 first**: they carry the hero.
