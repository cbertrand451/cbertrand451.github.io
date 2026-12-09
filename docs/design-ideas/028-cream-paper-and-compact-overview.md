# 028 — Cream paper, compact overview, and course codes

December 8, 2026. User requested restoring the degree paper's original white/cream, smaller imagery and a less oversized layout with background space, exclusively blue coursework accents, course codes alongside every title, and no graduation portrait on mobile.

- Restore `#eee8d7` cream with the original subtle paper texture; retain navy leather backing and Block I.
- Compact left-aligned desktop overview: degree backing caps at 640px, framed portrait at 300px, 40px gap, total 980px. The remaining page width is background space. Degree typography, inner padding and emblem are more restrained. The photo source and square crop remain unchanged.
- Portrait uses `display: none` at 700px and below, removing it from both layout and the accessibility tree. Degree paper leads directly to coursework on phones. A narrower two-column layout supports tablets.
- Coursework remains full width. Semester rules, labels, and markers all use blue `#244d7c`; remove teal/purple variations. Retain the orange connecting route.
- All 21 links now display `SUBJECT number — Full Course Title`, including CS 124, IS 203, the remaining CS/IS courses, both STAT entries, and both MATH entries. Course dates and school/department URLs are unchanged.
- Browser review at 1280×800, 390×844, and 320×700: compact desktop layout, cream fill, mobile portrait removal, readable coded course labels, no horizontal overflow, and no console errors. Measured desktop backing/portrait widths 640px/300px. All 21 labels have codes and share the blue accent. Static build and whitespace checks pass. No push or deployment.
