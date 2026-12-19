# eFoiling scroll blueprint

User-approved direction: exploded pixel blueprint, then rising water and assembly into an above/below-water view. The standalone page uses an original schematic SVG, CSS and dependency-free JavaScript. This is a generic hydrofoil diagram, not an exact product model.

Six numbered parts (board, battery, mast, motor, front wing, stabilizer) have blueprint leaders and native expandable descriptions below. Scroll progress drives integer translations for the parts, fades labels, tucks the battery inside the deck, and raises the waterline. Reverse scrolling reverses assembly. The existing personal introduction, riding photo, explanation and YouTube link are retained.

Reduced motion displays an assembled static cross-section without the long scroll section. Without JavaScript, the schematic is assembled, its exploded labels are hidden, and all part descriptions and riding content remain available.

Checks: build, JS syntax, diff whitespace, Chromium at 1440×1000 and 390×844. Verified exploded/assembling/riding phases, reverse scrolling, no horizontal overflow, expandable descriptions, no JS errors and static reduced-motion mode. Desktop exploded and mobile assembled screenshots visually reviewed.
