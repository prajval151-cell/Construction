# Seed content: source and open issues (milestone 2, 2026-11-29)

Everything in `src/content/` was copied from the live site (www.aaravconstructioncompany.com, a Next.js build) on 2026-11-29: the visible page text, and the package specs and calculator logic from the site's JavaScript. Images are in `src/assets/seed/`.

## Cleaned up (meaning unchanged)
- Typos: "Transction" → "Transaction", "constuction" → "construction", "Quarts" → "Quartz", "Coramandel" → "Coromandel", "lightening" → "lightning".
- Spacing, missing closing brackets, and inch/foot marks the old site dropped (e.g. `6 Thick` → `6" Thick`, `7 X3` → `7'X3'`).
- Bullets the old site split across two lines were rejoined (Essential Living flooring and wall tiles; Pioneer architect, plumbing, overhead tank, electrical points).
- Pioneer: an unlabelled door line ("Water Proof Flush Door with Designer Laminates | 8'X3'") is now labelled **Bathroom Door**, following the pattern of the other packages. **Confirm.**
- About text: the live site repeats the same sentence three times; kept one copy.

## Needs the owner's answer
1. **"DEEJOS" appears in the Essential Living and Pioneer structure specs** ("As per DEEJOS Structural Detailing"). DEEJOS is another builder's name, so this text looks copied from their site. Replace it with your own wording before launch.
2. **Smart Start flooring** is identical, word for word, to Builders Choice. Is that right, or was it copied by mistake?
3. **Smart Start painting** has no exterior paint line. Its "Exterior Paint" line actually describes elevation putty.
4. **"25+ homes" (stats) vs "more than 20 projects" (About).** Which number is current?
5. **WhatsApp number and email**: not on the live site. Which of +91 95143 26282 / +91 89393 43994 takes WhatsApp?
6. **Client logo 3** (yellow crest, "Estd. 1903"): name?
7. **Projects**: the live site has 8 unlabelled photos only (now in `gallery.json`). Need titles, locations, status, and which photos belong together.
8. **Stock photos**: the service and how-it-works images are generic stock photos (foreign workers, office meetings). They will be replaced by our own construction-stage frames and project photos.
9. No testimonials on the live site.

## Differences from CLAUDE.md
- Calculator floors go up to **G+6** on the live site (CLAUDE.md says G+3). Kept G+6 to match current behaviour.
- Calculator rates, now known: sump ₹24/L, septic ₹18/L, compound wall ₹400 per sq ft of wall (length × height).
- Services on the live site are Building Construction, Architecture Design, Building Renovation and Building Maintenance (CLAUDE.md lists Residential / Commercial / Industrial / Renovation / Maintenance). Kept the live site's four; residential, commercial and industrial appear as points under Building Construction.
