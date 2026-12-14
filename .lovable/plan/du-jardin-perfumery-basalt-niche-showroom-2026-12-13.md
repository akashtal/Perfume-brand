# du JARDIN PERFUMERY — basalt niche showroom

The work runs in the four phases you set, in order, with nothing skipped or merged.

## Phase 1 — Assets on Higgsfield
- First I check whether a Higgsfield connection is available. If there isn't one, I give you one prompt at a time, with its exact model and settings, and wait for you to upload each result.
- Order:
  1. galet.jpg (GPT Image 2.6, high, 1024x2048)
  2. ambre, rose, saphir, souverain, each with galet as the reference
  3. A side-by-side check of all five, regenerating any that don't match
  4. The wall (4K 16:9, galet as reference)
  5. The smoke (Seedance 2.5, 21:9, 10s, 1080p, no audio)
- All prompts use your template and your per-niche values word for word.

## Phase 2 — Processing
- Niches: crop to 40,24 to 984,1988 and save as JPEG q86, progressive. They are never mirrored or reordered.
- Wall: resize to 2560x1440 and flatten the lighting (divide by a Gaussian-220 blur, multiply by the mean). Then crossfade 360 columns and 220 rows so it tiles, save as q82, and check a 2x2 tile sheet for seams.
- Smoke: run your two ffmpeg commands exactly as given, producing smoke.mp4 and smoke.webm.

## Phase 3 — Build
- One self-contained index.html with inline CSS and vanilla JS, plus an img/ folder.
- Everything from your spec goes in:
  - camera rig, tiled wall, floor and carved niches
  - accent glows, reflections and the two-layer smoke strip
  - vignette, film grain and the load curtain
  - all the UI, the hover lighting (no movement) and the 1400ms log-zoom tween
  - the staggered detail panel with "Back to the wall" first, the pager and arrow keys (1200ms), and Esc / logo / Collection back out
  - the bag count, the Souverain private-viewing variant, the phone layout with swipe, reduced motion and keyboard focus
- I write the five one-line descriptions.

## Phase 4 — Check
- I serve the folder locally and screenshot every view you listed at 1180x650 and 390x844.
- I confirm each of your seven checks, fix anything that fails, and attach the zip (index.html + img/) to my reply.

## Technical details
- The standalone site lives in `public/showroom/` (index.html + img/), so the preview serves it as-is. The home page sends visitors there.
- Processing uses Python/Pillow and ffmpeg in the sandbox.
- Screenshots and checks use Playwright, with console errors captured.
- The zip is saved to /mnt/documents/du-jardin-perfumery.zip.

## Open point
- Brand name: your spec calls the site "du JARDIN PERFUMERY" but the top-left logo says "BASALTE". By default I use "du JARDIN PERFUMERY" as the page title and keep "BASALTE" as the logo, unless you say otherwise.
