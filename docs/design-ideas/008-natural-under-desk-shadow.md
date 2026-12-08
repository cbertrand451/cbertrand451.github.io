# Extended environment darkens naturally under the desk

December 7, 2026. Current user instruction supersedes scene opacity fading and pixel cutoff/decay.

## User requirements

The entire first screen must remain intact. Generate more of the desk environment downward. Darkness should be in the actual pixels/material lighting—like the space under a desk—not by gradually lowering opacity or breaking pixels away. Additional scroll space before the paragraph is explicitly authorized.

## Implemented

- Built-in image_gen created extended opaque desktop and mobile scenes, preserving main black monitor and plant-shelf identities, adding desktop edge, supports/legs, cables and naturally receding under-desk shadow. New files: `assets/art/desk-shadow-desktop-v01.png` (1402 × 1122) and `assets/art/desk-shadow-mobile-v01.png` (753 × 2089).
- Upper scene remains normally lit; lower wood/charcoal/cables recede into almost-black/black palette near bottom. Sample bottom-center pixels are opaque alpha 255 with RGB approximately (1,1,0) desktop and (0,1,1) mobile; no transparent final edge. Exact prompts saved under studies/desk-shadow-v01/.
- Removed SVG pixel-edge mask from active CSS and removed scroll-driven opacity/visibility changes entirely. Image always renders with opacity 1, no mask/filter/decay. Old assets/mask retained for history, not referenced by current scene.
- Artwork fits by width, no crop or nonuniform scale, and scrolls upward in ordinary document flow. Mobile source preserves full monitor frame, stand and foot.
- Native sticky greeting preserved; opening display center recalibrated for extended image (42.2% desktop / 41.7% mobile). It starts on display, reaches viewport center and later settles above intro, reversing upward.
- Opening height is at least 1.4 viewport heights and at least full artwork height plus 0.3 viewport heights. This reserves actual scrolling room for the under-desk shadow before the paragraph. No new visible copy or plant animation.

## Verification

Real browser checked at 1280 × 800 desktop and 390 × 844 mobile. Desktop opening fully illustrated with no decay. Under-desk screenshot around scrollY 408 shows supports/cables giving way to natural shadow; computed scene opacity remains 1, mask none, top about -408, greeting center about400. Mobile full monitor/stand visible, no horizontal overflow, mask none and opacity1. No captured JS errors. Syntax/public export checked. Viewport reset. No deployment. Current generated artwork remains a review draft, not user-approved final art.

Review screenshots: studies/desk-shadow-v01/desktop-opening.jpg, desktop-under-desk.jpg, mobile-opening.jpg. Prior generations and design notes retained.

