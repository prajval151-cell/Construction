#!/usr/bin/env bash
# Swap the hero to the AI build video (VIDEO_PROMPTS.md Scene 1) in one go.
#
#   scripts/update-hero.sh phone-9x16.mp4 [desktop-16x9.mp4]
#
# - Phone set: 828 px wide, 72 frames, quality 60  -> public/frames/hero-m/
# - Desktop set (optional): 1920 px wide, 132 frames, quality 64 -> public/frames/hero-d/
# - Writes src/content/scenes/hero.json with the six build stages and full-bleed desktop layout.
# The old interim frames in public/frames/hero/ are left in place; delete them once you're happy.
set -euo pipefail
cd "$(dirname "$0")/.."
PHONE="${1:?usage: scripts/update-hero.sh phone-9x16.mp4 [desktop-16x9.mp4]}"
DESK="${2:-}"
rm -rf public/frames/hero-m public/frames/hero-d
bash scripts/make-frames.sh "$PHONE" public/frames/hero-m 828 72 60
ffmpeg -loglevel error -y -i public/frames/hero-m/frame-0001.webp -q:v 4 public/frames/hero-m/poster.jpg
if [ -n "$DESK" ]; then bash scripts/make-frames.sh "$DESK" public/frames/hero-d 1920 132 64; fi
python3 - "$DESK" <<'PY'
import json, sys
desk = sys.argv[1]
p = 'src/content/scenes/hero.json'
s = json.load(open(p))
s.update({
  "_note": "AI build sequence (VIDEO_PROMPTS.md Scene 1). Regenerate with scripts/update-hero.sh. `at` = scroll progress (0-1) where each stage starts.",
  "framesPath": "/frames/hero-m", "frameCount": 72, "ext": "webp", "poster": "/frames/hero-m/poster.jpg", "aspect": "9:16",
  "desktop": {"framesPath": "/frames/hero-d", "frameCount": 132, "ext": "webp"} if desk else None,
  "layout": "full" if desk else "panel",
  "alt": "An Aarav home being built on an empty plot: footings, RCC frame, brick walls, roof slab, then the finished, lit-up house.",
  "stages": [
    {"at": 0,    "label": "Plot",    "title": "Built from open ground.",   "text": "Every home starts with a site visit and a soil test."},
    {"at": 0.16, "label": "Footing", "title": "Foundations first.",        "text": "Footings and plinth beam, cast to the structural drawings."},
    {"at": 0.33, "label": "Frame",   "title": "Steel set with care.",      "text": "RCC columns, beams and slabs from brands you can name."},
    {"at": 0.5,  "label": "Walls",   "title": "Walls that last.",          "text": "Brick and block walls, with openings exactly where you planned."},
    {"at": 0.66, "label": "Roof",    "title": "A roof over your plans.",   "text": "Roof slab, waterproofing, then plaster inside and out."},
    {"at": 0.82, "label": "Home",    "title": "Ready to welcome you home.", "text": "Painted, wired, fitted. 400+ quality checks before handover."}
  ]
})
json.dump(s, open(p, 'w'), indent=2, ensure_ascii=False)
print('Updated', p)
PY
du -sh public/frames/hero-m ${DESK:+public/frames/hero-d}
echo "Check the sizes above against the budget: phone <= 6 MB, desktop <= 12 MB. Then run: npm run build"
