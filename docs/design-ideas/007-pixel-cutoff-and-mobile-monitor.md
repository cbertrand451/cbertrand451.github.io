# Pixel cutoff and full mobile monitor

December 7, 2026. User correction: straight scene cutoff looks wrong; want a gradual pixel edge. Mobile should use a tighter computer so the entire monitor is onscreen.

## Implemented

- Added original code-native SVG alpha mask `assets/art/scene-edge-mask.svg`, rendered as 8px square display cells. Mask density decreases over the last 128px of the scene, so it breaks into irregular pixels rather than a solid horizontal edge. It masks the web display, without altering the desktop raster. A regular checkerboard trial was replaced with irregular deterministic cells before delivery.
- Added `assets/art/room-mobile-v01.png`, created with built-in image_gen from the desktop scene as reference. Portrait composition with a narrower main monitor, complete bezel, stand and foot inside the frame, same shelf/plant/amber mood and black display. Laptop omitted in mobile composition to prioritize monitor visibility. Current mobile art is a draft pending aesthetic review.
- Responsive picture source selects portrait art at widths <=700px. Desktop art unchanged. Greeting alignment uses each asset's ratio and display-center estimate (60.4% for mobile, 60.6% desktop).
- Existing normal upward scene movement, opacity fade, reversible sticky greeting/intro landing, arrow and copy retained. No new wording or plant motion.

## Verification

Actual browser checked at 390 × 844 and 1280 × 800. Mobile screenshot visibly includes both side bezels, whole display, stand and foot with space to image edges; pixel fade begins below the computer base. Main greeting fits inside black display. Current picture source confirmed portrait PNG (911 × 1727). Desktop lower room edge inspected after irregular mask change. Scroll check: at ~255px scroll, scene top ~-255px and opacity ~0.576, preserving existing movement/fade. No captured JavaScript errors. Syntax and public export checked. Viewport override reset. Nothing deployed.

Review screenshots: studies/room-scene-v02/desktop-opening.jpg and mobile-opening.jpg. Exact mobile-generation prompt in the same directory. Previous desktop and mobile-crop studies remain preserved.

