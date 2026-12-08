# 015 — Skills toolbox and mobile previews

User chose the toolbox for Skills and accepted the recommended mobile preview. Interpret mobile choice as first tap previews, second tap opens the selected section. Tapping another bar switches previews; outside tap or Escape dismisses. Keyboard activation navigates directly and focus shows the preview. Reduced-motion preferences disable bell transitions. Hero remains approved and unchanged.

Grayscale resting bars continue the original brief. Section art is staged: Skills receives the first generated illustration in this pass; Education, Experience and Extracurriculars still have placeholders, and Projects has a CSS cabinet pending scene artwork. Do not describe these placeholders as finished.

Separate `assets/bell.css` and `assets/bell.js` scope these changes to navigation. Existing hero CSS/JS remain unchanged. Essential accessible link labels announce when another tap opens a selected section. No visible filler copy is added.

21st catalog was consulted for expanding-panel references. The returned galleries/overlays did not match the custom pixel bell-curve requirements; no catalog code or visual style was used.

## Skills image prompt (built-in image generation)

Create a single original pixel-art illustration asset for an AI/data engineer portfolio Skills navigation hover. A compact open TEAL metal toolbox with a dark handle, sturdy black outlines, lighter mint edge highlights and warm brass clasps. A silver wrench, screwdriver with warm orange handle, a tiny teal circuit board and a few simple gear parts emerge at varied heights from the open toolbox, suggesting a collection of technical skills. No text, no letters, no logos, no badges. Refined intentional 16-bit pixel art: clean square pixel clusters, stepped silhouettes, controlled limited palette, readable at 160-240 CSS pixels; no photorealism, no smooth 3D rendering or blurry shading. Three-quarter front view; cohesive detailed but not busy. Toolbox centered in lower half, tools above, self-contained with ample clean padding around silhouette. TRANSPARENT background, no floor, no scenery, no border, no drop shadow outside object. Asset should stand alone over a black webpage and teal hover bar.

## Validation
JavaScript syntax and static export passed. Browser checks: Skills keyboard-focus illustration; mobile first tap previews without navigation; second tap opens /skills/; destination Back to portfolio restores bell navigation. Bell elements remain within mobile width. Existing hero art offset extends about 5px beyond layout width but remains clipped by the approved body styling; this pre-existing hero behavior was left unchanged. Hero CSS/JS hashes still match the approved versions. Asset saved as assets/art/skills-toolbox-v01.png.
