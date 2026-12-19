# eFoiling scroll blueprint

User-approved direction: exploded pixel blueprint, then rising water and assembly into an above/below-water view. The standalone page uses an original schematic SVG, CSS and dependency-free JavaScript. This is a generic hydrofoil diagram, not an exact product model.

Six numbered parts (board, battery, mast, motor, front wing, stabilizer) have blueprint leaders and native expandable descriptions below. Scroll progress drives integer translations for the parts, fades labels, tucks the battery inside the deck, and raises the waterline. Reverse scrolling reverses assembly. The existing personal introduction, riding photo, explanation and YouTube link are retained.

Reduced motion displays an assembled static cross-section without the long scroll section. Without JavaScript, the schematic is assembled, its exploded labels are hidden, and all part descriptions and riding content remain available.

Checks: build, JS syntax, diff whitespace, Chromium at 1440×1000 and 390×844. Verified exploded/assembling/riding phases, reverse scrolling, no horizontal overflow, expandable descriptions, no JS errors and static reduced-motion mode. Desktop exploded and mobile assembled screenshots visually reviewed.

## Reference-based artwork revision

Replaced the flat SVG component shapes with six shaded, stepped pixel sprites from an original transparent sheet generated using the three user-supplied Waydoo references. Gray deck and grip pad, vertical mast, guarded propeller, larger front wing to the right of the mast and smaller rear stabilizer to the left. Both wings share the same diagonal span and orientation. Nose/travel direction is right. Each SVG viewport selects a component from the unmodified sheet; the existing scroll translations animate them independently.

Artwork: `assets/art/extracurriculars/efoil-parts-v02.png`. Generated using the built-in image tool: transparent 3×2 sprite sheet, board/battery/mast on the first row and motor/front wing/rear stabilizer on the second; consistent three-quarter perspective, silver-gray deck with textured grip, dark foil components, rounded motor nose right and guarded propeller left, broad main wing and smaller parallel rear wing, chunky 16-bit stepped edges and grouped pixel shading, no labels or logos.

Rechecked desktop/mobile assembly and reversal, expandable descriptions, overflow, JavaScript errors and reduced-motion behavior. Visually reviewed exploded and assembled screenshots.

## Shared assembled target (v03)

User requested clean joins, especially at the mast, and a final image the parts can morph into. Generated `efoil-assembled-v03.png` from the v02 sprite sheet: one connected pixel eFoil, flush mast mounting under the gray deck, mast connected to the motor, guarded propeller left, large front wing right and smaller stabilizer left, battery inside the board, consistent perspective, transparent background and no text/water.

Moving board, mast, motor and wing regions now reference this same complete artwork, with SVG clip paths in a shared coordinate system. Scroll translations converge on those identical source positions. A smooth dissolve at 68–82% scroll replaces the moving regions with the uncut assembled image, eliminating join seams. The separate battery fades into the deck. Reduced motion and no-JavaScript fallback use the complete target. The dissolve reverses on upward scroll.

Verified intermediate dissolve states, complementary opacity, final full-image state and reversal using instant scripted scroll positioning. Existing desktop/mobile, descriptions, overflow, errors and reduced-motion checks passed. Build and diff checks passed; exploded, intermediate and assembled screenshots reviewed.

## Blueprint leader alignment

Rerouted all six leaders through open space to explicit attachment points on the current artwork. Moved the mast label to the left to avoid the motor, removed obsolete assembly guides, and placed labels/leaders after the artwork in SVG paint order. Small endpoint markers identify the exact part. Leader endpoints track each part's scroll translation until the blueprint fades; label text has a dark outline for contrast. Desktop/mobile screenshots reviewed, all six attachment coordinates verified at initial/intermediate/reversed scroll positions, existing interaction checks and build passed.

## Deck direction correction (v04)

User requested the deck point down-right rather than up-right. Edited the shared assembled target with the built-in image tool, turning only the gray deck's long axis clockwise: squared tail upper-left, rounded nose lower-right, with the mast remaining vertical and the underwater assembly retained. New artwork: `efoil-assembled-v04.png`.

Updated shared board/mast clipping boundaries to follow the new underside, adjusted the board's blueprint anchor and raised the exploded battery to keep it separate from the deck. Both moving regions and final dissolve use the same revised image. Desktop/mobile animation, reverse scroll, reduced motion, expandable descriptions, overflow, console and build checks passed. Exploded and assembled screenshots visually reviewed.

## Level deck (v05)

Flattened the deck to a horizontal long axis following user feedback that v04 pointed down too steeply. Built-in image edit retained vertical mast and underwater hardware positions; a second edit cleaned the transparent cutout. Updated board/mast region boundaries at the level underside and moved the board leader attachment to its new left edge. Both exploded pieces and final target share `efoil-assembled-v05.png`.

Visually reviewed both states after compositing to confirm clean transparency and level deck. Desktop/mobile scroll, reversal, descriptions, no overflow/JS errors and reduced-motion checks passed.

## Mirrored product reference (v06)

Rebuilt the artwork from the user's latest Waydoo product reference, mirrored horizontally. Generated using the built-in image tool with the attached reference: chunky pixel-art gray deck, dark grip/battery hatch, side-rail carry handle, shallow three-quarter view, tail left/nose right, mast near left rear third, guarded propeller left, larger swept front wing right and rear stabilizer left, transparent cutout without labels or branding. Artwork: `efoil-assembled-v06.png`.

Remapped the shared moving image regions and blueprint attachment points to the new geometry. Shifted the exploded front wing right and its label to the lower right, keeping it separate from the mast and rear stabilizer. Final riding labels follow the new silhouette. Desktop/mobile screenshots reviewed and animation/reversal, no overflow/errors, part descriptions and reduced-motion checks passed.

## Complete generated parts (v07)

Replaced all shape-cutting masks with individually generated complete components, following the user's request for natural silhouettes rather than cropped assembled-image regions. Built-in image generation used v06 as reference for a transparent 3×2 sheet containing board/battery/mast/motor/front wing/stabilizer. Prompt required rounded tips, continuous wings, finished mast mount/socket, complete motor pod, no occlusion notches, no fragments of neighboring parts, consistent pixel shading and perspective. Artwork: `efoil-components-v07.png`.

Each viewport now encloses a complete sprite with transparent padding; no clip paths define component silhouettes. Components approach their mounting locations and dissolve into the retained v06 assembled target over 62–82% scroll. Recalibrated board/mast/motor leaders and kept endpoint tracking. Reduced-motion/no-JS fallback still uses the intact target.

Checks: build, syntax, whitespace, desktop/mobile scroll phases and reversal, no overflow/errors, expandable descriptions and reduced motion. Verified six complete sprites and zero clip paths in moving artwork, intermediate blend states and final target visibility. Visually reviewed desktop/mobile exploded views and intermediate blend.
