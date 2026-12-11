# 034 — Concrete setting and neutral floor surfaces

User requested removal of yellow floor shading, a simple environment beneath the tower, and moving company logos back into the information panel.

- Removed selected-floor warm edge colors, including the collapsed wall edge drawn at slab height. Floor surface now uses a neutral blue-grey. Existing desk material and lit building windows retained as object colors, with no extra floor lighting or tint.
- Replaced the free-floating ground grid with a finite concrete parcel: raised paved forecourt, subtle broad joints, curb and one narrow asphalt street edge with cool off-white markings. The parcel shares the model camera and depth buffer, and fits the existing frame from 25 through 55 degrees. No added scene clutter.
- Employer marks moved back below role metadata. Removed projector, light cone, logo floating/rotation and associated CSS.
- Browser reviewed open floor surfaces at 25/40/55 degrees, concrete geometry and logo placement. Mobile width check showed no horizontal overflow; no console errors captured. Syntax, public build and whitespace checks pass. Local only.

## Follow-up: angle-dependent colour artifacts and centering

The remaining colour flicker came from two coplanar polygons: the slab box top and a second floor overlay at the exact same height. Removed the overlay and assigned the neutral floor colour directly to the slab top. Geometry regression checks confirm a single top surface for all four open floors. Also prevented the decorative inner pane of very short windows from inverting.

Centred the complete tower on the parcel by translating its geometry from centre (92.5, 62.5) to parcel centre (42.5, 5). All floors, props, roof and click hit regions share the translation. Adjusted vertical framing by 15 units to retain clearance for the lowest open floor at 55 degrees. Browser reviewed low/high angles and an adjacent high-angle step; no console errors. Build and whitespace checks passed.

## Floor hover and clean presentation

Removed the visible instruction/status row above the model. A screen-reader-only state remains for accessibility, using concise state labels. Pointer hover now gently brightens the nearest selectable floor's existing materials and shows the pointer cursor; it clears on exit and re-evaluates during floor/camera movement. No duplicate overlay surface is added. Roof and ground faces block picking rather than allowing selection through them. Browser verified a middle-floor highlight, matching floor selection, clearing on pointer exit, zero visible instruction rows and no console errors. Syntax, public build and whitespace checks pass.
