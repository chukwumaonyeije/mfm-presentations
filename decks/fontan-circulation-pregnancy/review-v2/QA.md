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
- [x] New numerical claims cite sources; unverified items use .verify and appear below.
- [x] PDF has 30 pages, one slide with notes per page; no-JavaScript fallback displays all slides.
- [x] Required title, passive-flow, outcomes, consult-checklist, and delivery-flight-plan screenshots are attached below.

## Needs physician verification

Amber dotted text with † marks these review items. Reported outcome estimates are distinguished from individualized predictions; 72 hours and 28–32 weeks are explicitly local planning examples, not universal mandates.

- **preconception** — ACE inhibitors and warfarin exposure — R2 medication sections: indication-specific pregnancy plan.
- **known-unknown** — <85% — R2 Fontan risk table; threshold verified, confirm patient context.
- **mwho** — Reduced ventricular function; moderate/severe AV-valve regurgitation; low saturation; refractory arrhythmia; protein-losing enteropathy. — R2 mWHO 2.0 table and Fontan risk text: confirm feature wording/severity mapping.
- **outcomes** — 8.4% — R6 maternal outcomes table / denominator.
- **outcomes** — 3.9% — R6 maternal outcomes table / denominator.
- **outcomes** — 59% — R6 neonatal outcomes table: 68/115.
- **outcomes** — 20% — R6 neonatal outcomes table: SGA reporting denominator.
- **retrieval-2** — Moderate AV-valve regurgitation is treated here as significant valve disease. — R2 mWHO 2.0 and Fontan table: severity mapping for retrieval question.
- **delivery-flight-plan** — *First 72 h is an illustrative planning window, not a mandatory observation duration. — R2 postpartum monitoring: confirm local pathway; 72 h is not a universal guideline.
- **postpartum** — Avoid estrogen-containing contraception in Fontan; discuss a suitable long-acting reversible method. — R2 contraception table / R3 reproductive health: individual method and insertion plan.
- **consult-checklist** — Anesthesia review by about 28–32 weeks — R2: no universal 28–32-week consultation mandate confirmed; local workflow target.

