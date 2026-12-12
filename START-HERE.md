# LITTLE LEARNING ACADEMY — MAIN PROJECT
## ONE MASTER GUIDE • START HERE
**Updated:** 12 December 2026 (Qatar)  
**This is the single active handover file.** Historical PDFs, chat ZIPs, staging repositories and dated review notes are references only. They do not replace the published app or this file.

### 1. Where the ONE current app lives
- **Published website (one main link):** https://rahman1388.github.io/little-learners-academy/
- **Authoritative code:** https://github.com/Rahman1388/little-learners-academy/tree/main
- **Master reference:** https://github.com/Rahman1388/little-learners-academy/blob/main/START-HERE.md (this file).
- **Project folder / ongoing conversation label:** `LITTLE LEARNING ACADEMY — MAIN PROJECT`. Use a single active conversation for future decisions.
- **Working public app name:** Little Learners Academy. The user also calls the project **Little Learning Academy**. Permanent public rebranding and trademark/app-store checks are not finalized, so do not silently change repository names, existing URLs or identity across every page.
- **Existing separate adult review/staging repo:** https://github.com/Rahman1388/Little-learners-review-staging . Do not mistake draft test audio and provisional phonics clips there for publicly approved educational content.
- **Source of truth for code:** GitHub `main`, not a download ZIP attached to an older ChatGPT chat.

### 2. Latest code updates — 12 December 2026
Changes saved in the existing main GitHub application, not a new app:
- Home and shared styles use the approved **forest teal `#005B50`**, **midnight navy `#16324A`**, **warm ivory `#FFF9EF`**, golden `#FFD166`, bilingual typography fallbacks, accessible visible focus, and **56px-or-larger primary controls** on shared home/lesson UI. Individual secondary pages still need a full accessibility audit; this is not WCAG certification.
- A new scalable **`icon.svg`** has an **open book, growing leaves and golden rising sun**. Qatar flag remains separate to avoid an official-affiliation implication.
- Homepage slogan uses the owner-approved **Learn • Discover • Grow**. Earlier documents may still say "Learn • Explore • Grow"; use the new approved design direction going forward.
- The homepage has a parent-facing note that English/Arabic audio and curriculum content still need human verification. All original recording files, child progress keys and teaching activities remain unchanged.
- PWA manifest colours reflect teal and ivory; the service-worker cache is now `lla-v91` for the visible update.
- Lossless WebP design exports were generated in the working conversation as separate downloadable assets (512px, 1024px, 2048px icon and 600x200 / 1200x400 horizontal lockups). **GitHub currently uses the scalable SVG icon**; do not claim WebP was deployed to the live app unless it has actually been uploaded and checked.

### 12 December 2026 — Horizontal header display correction
- The owner reported that the earlier full-width logo preview was **not actually appearing** on the public website. The prior release only enlarged the icon-and-text header. This was a mismatch between preview and deployed HTML.
- Added **`academy-header.svg`**: a compact, scalable horizontal lockup with open book, green leaves, golden sun and two-line "Little Learners Academy" wordmark with "Learn • Discover • Grow".
- The live-app homepage **`index.html` now references `./academy-header.svg` directly** instead of the old miniature icon plus inline text; responsive rules were added to `styles.css` for mobile/tablet/desktop.
- `sw.js` precaches the new file, and its cache was bumped to **`lla-v92`**. This is a **vector recreation of the approved composition**, not the originally exported WebP raster. The reference WebP file remains a downloadable design preview until deliberately uploaded.
- These code changes preserve learning content, stored progress keys, audio recordings and existing navigation. Automated workflow and actual iPhone display checks are separate release gates; do not imply public visibility until GitHub Pages deployment and browser refresh are confirmed.

### Homepage design audit — 12 December 2026
- **Review method:** Inspected the current GitHub `main` source for `index.html`, `styles.css`, `academy-header.svg`, `icon.svg`, `sw.js`, and sampled four supplementary pages. Direct external browsing of the public GitHub Pages site was **not available**, so do not describe this as a real-device screenshot audit or full site-wide WCAG certification.
- **Text contrast calculation:** navy `#16324A` on ivory `#FFF9EF` 12.62:1, white on forest teal `#005B50` 8.04:1, teal link on ivory 7.67:1, cream action text `#604914` on `#FFF1BD` 7.55:1, and navy on mint `#E2F5E9` 11.62:1. These specific combinations meet WCAG 2.2 AA normal-text contrast (4.5:1); they do **not** validate every state, background, overlay, or secondary page.
- **Logo:** The pale sun in both vector logos had low visibility on ivory. Added a darker gold ray and outline (`#9C6100`; approximate contrast 4.86:1 on ivory) while retaining yellow fill and the book/leaf shapes.
- **Header dimensions:** Original `academy-header.svg` remains a scalable 1200 × 400 graphic (3:1 aspect). Its text-in-SVG slogan was too small when scaled to small phone widths, so increased the slogan from 32 to 60 SVG units. CSS now constrains display width to **360px desktop**, **330px tablet**, **320px ordinary phones**, and **280px narrow phones**; the resulting image heights are approximately 120px, 110px, 107px and 93px. Actual rendered viewport heights, focus behavior and text legibility still need visual verification.
- **Touch controls:** Main navigation menu and close buttons have at least **56px height** and menu links at least 56px height (our child-first target; WCAG 2.2 AA pointer minimum is 24 × 24 CSS pixels subject to exceptions).
- **Small-phone navigation:** Hide redundant Grades 1–6 header shortcut under 600px to prevent wrapping. It remains available within the menu and in the homepage Grade selector.
- **Representative other pages examined:** `choose-grade.html`, `activity-library.html`, `grade2-four-skills.html`, and `audio-review.html`. Their sampled primary button and note text colour combinations met 4.5:1. Several of these pages rely on their **own independent styles**, some labels remain 12–14px, and they require a separate consistent-theme and actual accessibility audit.
- **Automation:** Added `scripts/check-home-design.cjs` and linked it to the app-validation GitHub Actions workflow. It checks chosen colour pair ratios, logo presence/size, responsive CSS guardrails, and selected touch target rules. This is a source regression check, not a measured browser layout or WCAG conformance certification.
- **PWA:** Service worker cache now `lla-v94`; existing progress keys, learning content, pronunciation clips and privacy behavior were preserved.
- **Still pending:** Confirm GitHub Pages deployment; actual Safari/Android 390/768/1440px layout and 200% text zoom; screen-reader and keyboard tests; typography/font delivery; WebP export integration, and systematic review of all standalone pages.

### 3. Approved design baseline (12 December 2026)
- Theme: *Growing Through Learning* — nature-inspired, contemporary, warm and safe for young learners.
- Identity: book (knowledge) + leaves (growth) + sun (possibility); a clear, simple icon at mobile and tablet sizes.
- Palette: forest teal `#005B50`, midnight navy `#16324A`, warm ivory `#FFF9EF`, sunshine gold `#FFD166`, literacy sky `#DDF3FF`, nature mint `#E2F5E9`, peach `#FCE3D6`, lavender `#EEE7FF`, Qatar maroon accent `#8A1538`.
- Font preferences: **Nunito Sans** English UI, **Noto Sans Arabic** Arabic UI, **Noto Naskh Arabic** reading. CSS contains fallbacks; bundled licensed WOFF2 assets are **not installed yet**, so don't claim fonts are loaded.
- Design reference widths: mobile 390px, tablet 768px, desktop 1440px; bilingual LTR/RTL, large touch targets, accessible contrast and 200% zoom.
- User preference: WebP for web-delivered raster images with editable SVG master and platform-specific PNG icons when required. The permanent bilingual name and Arabic copy still need native-speaker/trademark review.

### 4. Existing educational features (not a finished national curriculum)
- Grade 1 foundation, English & Arabic learning support, maths, science, life skills, art, phonics, games, rewards, parent progress and PWA/offline foundation.
- **475 audited distinct short multiple-choice practice questions across Grades 1–6**, with **six additional guided Grade 6 writing practice prompts** tracked separately, per the November 2026 milestone. These are short practice items, **not 475 complete lessons** or full approved Grade 1–6 courses.
- Long-term goal is **600 structured lessons and 2,400 substantial interactive activities** for Grades 1–6. It is a target, not completed work.
- Curriculum mapping against relevant Qatar and international standards is in progress. No Qatar MOEHE, school or formal educator certification is claimed.

### 5. Audio: important unresolved safety/quality gate
- The user repeatedly reported unclear English word clips, notably **ring, sing, hand, sand, ball, wall**, and requested **every word** be checked.
- On the **separate staging site**, sixteen short provisional synthetic MP3s were technically inspected. They exist, but have very low-bitrate frames (24 kbps, 24 kHz) and require new clean source recordings and real listening review before approval. Audio files were **not** replaced or certified.
- The main app's English/Arabic recordings and preferred bus voice settings were preserved. Never claim a simulated playback test proves clear child-friendly phonics.
- Needed: licensed adult/educator voice source, native Arabic and English educational review, real iPhone Safari sound checks, cross-device retries, then a controlled replacement of only independently accepted samples.

### 6. Quality and privacy guardrails
- Children should not need accounts or identity collection to try supplementary lessons; no child-facing ads, unauthorized photos, student records or voice recordings.
- Parent controls, accurate educational instructions, gentle feedback, WCAG 2.2 AA target, real-device accessibility and child-security release gates stay priorities.
- Teacher feedback may still be pending. Do not invent approvals, testimonials, classroom outcomes, complete curriculum coverage or perfect Arabic pronunciation.
- Security, educational and accessibility audits are required before production-level claims.

### 7. Next development steps
1. **Confirm latest deployment** of the 12 December logo, homepage styling and PWA cache using GitHub Actions and real iPhone/Safari. Check logo/header reflow at 390px and 768px.
2. **Review the new design visually** with the owner; finalize bilingual wordmark, Arabic wording and WebP assets before wider placement.
3. **Fix unclear audio from source** and review every English/Arabic word with qualified speakers and the owner; preserve existing preferences and progress.
4. **Continue structured Grades 1–6 lessons**, strengthen explanations before quizzes, check answer keys and alignment against relevant national/international frameworks.
5. **Test security, accessibility, privacy, offline support and device behavior** before every significant release.

### 8. Chat and file organization rule
- **ONE active conversation:** `LITTLE LEARNING ACADEMY — MAIN PROJECT`.
- **ONE current master reference file:** `START-HERE.md` in the main GitHub repository.
- **ONE published web-app URL:** https://rahman1388.github.io/little-learners-academy/
- Older conversations should be kept or archived for history at the owner's discretion; they cannot be merged automatically from this interface.
- Keep past markdown/PDF records and snapshots for evidence, but **do not make another competing "current", "final", or "master" document**. Update *this* file after major decisions and feature releases.
- Do not mix this project with Gulf Sport or unrelated tasks.

**Resumption instruction:** Read this file, inspect GitHub `main` and current checks, preserve child progress/audio and curriculum/review boundaries, and continue one verified improvement at a time.
