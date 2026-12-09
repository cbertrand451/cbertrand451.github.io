# 029 — Horizontal coursework by academic year

December 8, 2026. User found the long vertical paper awkward and requested a horizontal sheet below the degree/photo, showing a year's timeline with right/left arrows. The small decorative degree bar should be orange; the paper itself remains cream.

- Set both strokes of the degree's small decorative bar to orange, removing the old navy/gold treatment that appeared greenish. Keep the cream degree paper and compact overview.
- Replace the full vertical course trail with four horizontal academic-year panels: 2022–2023 (2 courses), 2023–2024 (8), 2024–2025 (7), and 2025–2026 (4). Summer 2024 belongs to the 2023–2024 panel. All 21 original course codes, names, school links, and term associations are retained.
- Desktop semesters sit side by side, connected by an orange horizontal line with blue markers and blue headings. One year is shown at a time. Left/right arrow buttons shift the paper horizontally; four year buttons allow direct access. No autoplay. Disable the arrows at the first/last year.
- Inactive panels are inert and aria-hidden; the current year is announced through an aria-live status. Arrow keys on the controls navigate and focus the selected year button. Existing reduced-motion rules remove the sliding animation.
- The viewport follows the selected panel height, avoiding a large empty area for shorter years. On mobile only the active year's semesters stack vertically for readable course names. Portrait remains hidden. Footer spacing is reduced. Without JavaScript, all years remain readable in sequence with no dead controls.
- Real-browser review at 1280×800, 390×844, and 320×700: arrows forward/back, direct year selection, ArrowRight keyboard navigation, end-boundary disable, exactly one accessible active panel, matching viewport/panel heights, no horizontal page overflow. All labels and links retained. Degree bar computed orange `rgb(255,118,46)`. Syntax, export and whitespace checks passed. No component source adopted from reference search. Local only; no push or deployment.

## Final approved alignment

The degree/photo overview is centered as a single 980px-wide desktop group, preserving the side-by-side layout. The live heading now measures the degree paper's actual left edge for its landing, including after resize. User requested another two-thirds reduction: final heading scale is 8/27 of the opening size, two-thirds of the previous 4/9 landing. Reduced motion uses the same final alignment and size. At 1280px, both landed heading and degree paper left edges measure approximately 142.44px. Browser review confirmed the heading remains above the degree paper. These refinements and the full Education page were approved for GitHub push by the user.
