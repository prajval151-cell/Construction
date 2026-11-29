# Notes on the data files in `src/content/`

Moved out of the JSON so the /admin editor stays clean.

## `settings.json`
WhatsApp number and email are still TODO: the live site shows neither. Confirm which phone number takes WhatsApp. heroTotalDays: how many days a typical build takes; the hero shows a 'Day N' counter once this is set (null hides it).

## `calculator.json`
Rates copied from the live site calculator (Nov 2026). Compound wall = length (ft) x height (ft) x wallRate.

## `explorer.json`
Inside-your-home explorer. Until the AI cutaway render exists (VIDEO_PROMPTS.md Scene 2), the built-in sample floor plan is shown. To use a render: put it in src/assets/explorer/, set `image` to its path (e.g. ../assets/explorer/cutaway.jpg) and move each room's x/y (percent from left/top) onto the right spot. `finishImages` (optional) maps package id to an interior render for the finish picker (Scene 4). `match` lists which package spec lines appear for a room: group + the start of the line's label.

## `scenes/hero.json`
INTERIM scene built from real Aarav photos 19 -> 17 -> 4 (same house). Replace with the AI build video (VIDEO_PROMPTS.md Scene 1): run scripts/make-frames.sh, then update framesPath/frameCount/stages. The stage rail and headlines come from `stages`; `at` is the scroll progress (0-1) where each stage starts.

