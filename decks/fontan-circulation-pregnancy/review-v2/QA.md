# Fontan v2 validation — December 6, 2026

## Fontan pregnancy v2

Revises the presentation into a 30-slide case-based teaching sequence for MFM, ACHD, and anesthesia. Adds preconception planning, a second embedded retrieval quiz, a delivery team swimlane, and a trimester consultation checklist. Replaces text diagrams with inline SVGs, adds speaker notes and keyboard help, and updates the PDF and catalog count. Original slide links, R1–R8, correction notes, and the standalone 10-question quiz link remain available.

The two reference slides are consolidated; `#references-outcomes` redirects to `#references-guidance`. Diagrams and wide tables scroll within their panels on mobile. The HTML has no external asset dependencies.

## Validation

Chromium checks passed for all slides at 1280×720, 1920×1080, and 390×844: no page overflow, content/footer collision, or undersized text. Checked original hash links, both quizzes using keyboard activation, N/R/P/? and Escape, reference chips, reduced motion, and no-JS fallback. PDF extraction confirms 30 pages with speaker notes on every page; representative PDF pages and screenshots were visually reviewed.

Repository tests: 6 suites / 89 tests passed. Next.js production build passed. Existing Jest duplicate package-name warnings from the tracked .claude worktree remain nonblocking. Generated unrelated SEO/sitemap changes were excluded.

## Acceptance checklist

- [x] ≤30 slides; all original IDs resolve directly or through the redirect map.
- [x] Every h2 is an assertion; no generation artifacts remain.
- [x] Six section labels match the kickers, grouped menu, progress label, and pearls (title kicker uses the requested exception).
- [x] Inline SVGs cover normal/Fontan circulation, demand/reserve, rhythm strips, operative timeline, outcomes, and delivery swimlanes.
- [x] Every slide has 60–120 words of speaker notes; N toggles notes, and print includes them.
- [x] Both embedded quizzes are keyboard-accessible, announce feedback, and print their answers.
- [x] Text is at least 14 px on desktop and 16 px on mobile, including scaled SVG labels; text palette meets AA contrast.
- [x] New numerical claims cite sources; all previously flagged items have a documented source disposition.
- [x] PDF has 30 pages, one slide with notes per page; no-JavaScript fallback displays all slides.
- [x] Required title, passive-flow, outcomes, consult-checklist, and delivery-flight-plan screenshots are attached below.

## Clinical verification completed

See [the item-by-item clinical audit](CLINICAL-VERIFICATION.md). All 11 flags were verified, clarified, or replaced; inconsistent source percentages and unsupported timing claims were removed.
