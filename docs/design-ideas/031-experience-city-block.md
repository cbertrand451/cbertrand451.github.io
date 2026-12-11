# 031 — Interactive Experience city block

December 11, 2026. User requested an exploratory local implementation of the city block concept: four distinct buildings growing taller from left to right, with selectable experience details instead of a hero followed by scrolling information.

## Implementation

- Four independent code-native, crisp-edge SVG illustrations: NCSA research facility, Illini Dads brick building, TCS internship office and taller TCS full-time tower. Shared ground line, coordinated blue materials and warm windows. The TCS buildings share architecture; the taller tower contains a small office worker vignette.
- Native tab buttons update the adjacent role panel. Active building brightens and lifts slightly. Arrow keys, Home/End and previous/next controls work. Reduced-motion preference removes animated transitions. Mobile keeps all four selectors visible above details.
- Current TCS role is selected on arrival. No full-time start date or unverified accomplishments were invented. Existing user-approved current-role summary retained.
- Existing skyline PNG and idea 030 are preserved as history; no longer referenced on the page. Homepage and Education unchanged.

## Sources

- GitHub `cbertrand451/Personal-Portfolio`, `pages/3_Experience.py`, fetched December 11, 2026, blob `503220b2105166a38bd9620867d35ed02a3a238d`: NCSA June–July 2024, Illini Dads August 2024–May 2026, TCS internship June–August 2025 and corresponding responsibilities. https://github.com/cbertrand451/Personal-Portfolio/blob/main/pages/3_Experience.py
- Local older portfolio supplied the fuller TCS technical details, consistent with the current GitHub description. Internship uses neutral display wording, rather than asserting an exact formal job title.
- LinkedIn connector returned no matching profile; no additional LinkedIn employment claims used. Confirmed profile URL retained as footer link.
- 21st tab references consulted for interaction context. No external component code adopted; native static implementation preserves project typography and palette.

## Verification

- JavaScript syntax, public export and whitespace checks passed.
- Browser verified all four selections, arrow-key selection and next-control wrapping. SVG assets loaded. Desktop 1280×800 plus 390×844 and 320×700 layouts checked; no horizontal document overflow. No captured console errors.
- 21st review: zero errors or warnings; color-token suggestions only, consistent with existing page-scoped palette.
- Local preview only, no push or deployment.
