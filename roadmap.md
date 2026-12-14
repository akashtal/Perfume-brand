# DU Jardin — roadmap

## Phase 1 — Assets (Higgsfield / Lovable image + video)
- [x] Niche 3 Galet (reference for the rest)
- [x] Niche 1 Ambre (ref: galet)
- [x] Niche 2 Rose (ref: galet)
- [x] Niche 4 Saphir (ref: galet)
- [x] Niche 5 Souverain (ref: galet)
- [x] Stone wall (ref: galet)
- [x] Smoke video — Seedance 2.5, 720p, 10s, 21:9, no audio

## Phase 2 — Process (Pillow + ffmpeg) -> jardin/img/
- [x] Crop 5 niches to box 40,24 - 984,1988 -> JPEG q86 progressive
- [x] Wall: 2560x1440, flatten lighting (blur r220), seamless tile -> wall.jpg q82
- [x] Smoke: curves + loop xfade -> smoke.mp4, then vp9 -> smoke.webm

## Phase 3 — Build jardin/index.html (single file, inline CSS + vanilla JS)
- [x] World: wall, floor, 5 carved niches, glows, reflections, smoke, overlays
- [x] UI: logo, glass pill, hero, status line
- [x] Interactions: hover light only, camera drift, click zoom, detail panel, pager, keys
- [x] Mobile <=760px, prefers-reduced-motion, keyboard focus

## Phase 4 — Check
- [x] Screenshots 1180x650 + 390x844 for all 7 views
- [x] Confirm the 7 checks, fix failures
- [x] Zip index.html + img/ to /mnt/documents

## Phase 5 — Run in the Lovable preview
- [x] Serve the showroom from public/showroom/ and render it at /
- [x] Verify hover, click, pager, Esc and phone detail in the preview
- [x] Hide the wall label while a perfume is open

## Phase 6 — Scrollable perfume storefront
- [x] Preserve the showroom as the homepage hero and add editorial sections
- [x] Product listing, individual product pages and a working local cart
- [x] About, Contact, shared navigation and footer with validated enquiry form
- [x] Verify desktop/mobile shopping and page navigation
- [ ] Email and postal address — awaiting owner details (phone added)
- [x] Add owner-provided public phone number 9365224458

## Phase 7 — Brand and currency
- [x] Use DU Jardin as the only brand across the shop and showroom
- [x] Display all product prices and cart totals in INR
- [x] Verify rupee formatting and shopping flow

## Phase 8 — Expanded homepage and About
- [x] Add Home to the header navigation
- [x] Homepage: About-in-brief (pillars + figures), smoke "Made after dark" banner, choose-by-mood tiles, evening ritual
- [x] About: principles, making process, collection-at-a-glance table, care tips, FAQ, enquiry CTA
- [x] Verify desktop (1440) and mobile (375) with no horizontal overflow
