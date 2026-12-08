# Presentation quality review

Completed December 8, 2026. User approved the 22-slide outline before HTML production.

## Deliverables

- `index.html`: self-contained 22-slide presentation with embedded Space Grotesk font and license, no external scripts, no build step, and no analytics.
- `hypertensive-disorders-early-onset-fgr.pdf`: 22 landscape pages, one slide per page; quiz explanation and expanded teaching reveal included.
- `SPEAKER-NOTES.md`: teaching objectives and speaker notes for all 22 slides; also accessible inside the presentation.

## Clinical and evidence review

Primary article and supplied evidence summary reviewed during outline development. Figure 2 was visually checked against the PDF. All three adjusted estimates and confidence intervals match Table 2. The presentation preserves the unresolved n=312 versus n=344 discrepancy, the 344/774 UAPI denominator, outcome-definition uncertainty, and absence of model validation/calibration. Subgroup proportions are labeled calculated and crude. Aspirin findings are explained as vulnerable to confounding by indication. No clinical risk calculator or study-derived treatment threshold was created.

Clinical context was checked against the official SMFM Consult #52 page (reaffirmed 2024), ACOG Practice Bulletin #222 available through SMFM, the joint aspirin advisory, and ISUOG's 2020 FGR guidance. The presentation distinguishes guideline context, study findings, clinical synthesis, and methodological appraisal. The source supplement and raw data were unavailable and were not reviewed.

## Functional and visual checks

- All 22 slides checked at 1440×900, 1280×720, 768×1024, 390×844, and 320×568. No horizontal document overflow.
- Verified slide counter, previous/next boundaries, hash reload, browser history, keyboard navigation, and touch swipe.
- Verified reference and speaker-note dialogs, Escape dismissal, and focus return.
- Verified both correct and incorrect case responses and expandable statistical explanation.
- All 22 slides remain readable when JavaScript is disabled.
- No JavaScript runtime errors during automated checks.
- PDF has exactly 22 pages, each with the expected slide number. Screen and print contact sheets visually reviewed; representative detailed slides and mobile layouts inspected.
- Mobile effect estimates use readable cards; the full log-scale forest plot is retained on desktop and in print. Mobile controls follow content without covering it.
- Reduced-motion styles, semantic headings, keyboard focus styles, chart description, labeled controls, and live feedback included. No claim of a full assistive-technology audit.

The source HTML and PDF are ready for local use. This task did not publish the deck, change library registration, or commit/push repository changes.
