# eFoiling scroll blueprint

User-approved direction: exploded pixel blueprint, then rising water and assembly into an above/below-water view. The standalone page uses an original schematic SVG, CSS and dependency-free JavaScript. This is a generic hydrofoil diagram, not an exact product model.

Six numbered parts (board, battery, mast, motor, front wing, stabilizer) have blueprint leaders and native expandable descriptions below. Scroll progress drives integer translations for the parts, fades labels, tucks the battery inside the deck, and raises the waterline. Reverse scrolling reverses assembly. The existing personal introduction, riding photo, explanation and YouTube link are retained.

Reduced motion displays an assembled static cross-section without the long scroll section. Without JavaScript, the schematic is assembled, its exploded labels are hidden, and all part descriptions and riding content remain available.

Checks: build, JS syntax, diff whitespace, Chromium at 1440×1000 and 390×844. Verified exploded/assembling/riding phases, reverse scrolling, no horizontal overflow, expandable descriptions, no JS errors and static reduced-motion mode. Desktop exploded and mobile assembled screenshots visually reviewed.

## Reference-based artwork revision

Replaced the flat SVG component shapes with six shaded, stepped pixel sprites from an original transparent sheet generated using the three user-supplied Waydoo references. Gray deck and grip pad, vertical mast, guarded propeller, larger front wing to the right of the mast and smaller rear stabilizer to the left. Both wings share the same diagonal span and orientation. Nose/travel direction is right. Each SVG viewport selects a component from the unmodified sheet; the existing scroll translations animate them independently.

Artwork: `assets/art/extracurriculars/efoil-parts-v02.png`. Generated using the built-in image tool: transparent 3×2 sprite sheet, board/battery/mast on the first row and motor/front wing/rear stabilizer on the second; consistent three-quarter perspective, silver-gray deck with textured grip, dark foil components, rounded motor nose right and guarded propeller left, broad main wing and smaller parallel rear wing, chunky 16-bit stepped edges and grouped pixel shading, no labels or logos.

Rechecked desktop/mobile assembly and reversal, expandable descriptions, overflow, JavaScript errors and reduced-motion behavior. Visually reviewed exploded and assembled screenshots.
