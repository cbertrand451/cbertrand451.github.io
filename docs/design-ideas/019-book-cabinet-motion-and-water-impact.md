# 019 — Book tassel, cabinet motion and water impact

December 8, 2026. Latest requested refinements, implemented for review.

- Education: replace the duplicated raster tassel with two registered pixel SVG layers. Rear cord starts behind the book and disappears under its top edge; the arch crosses above the edge, with the hanging cord and gold fringe in front. Keep this short enough to clear the centered vertical “Education” spine title. New assets: assets/art/education-tassel-rear-v02.svg and education-tassel-front-v02.svg.
- Experience: scatter small crumpled paper beside the two checkmarked papers, above/beside rather than on the floor or over the sheets. No continuous paper movement.
- Projects: drawer interior glow cycles independently at 3.7, 4.9 and 4.3 seconds with different starting phases. Each card floats by at most five pixels, with separate durations/phases. Use the independent CSS translate property to preserve the existing reveal transform and tilt. Reduced-motion preferences disable these loops.
- Skills: remove the near-black upper face of the pipe rim. Opening face, rim and lip now share the teal body gradient.
- Extracurriculars: center the wire-stake flamingo above the drum stack. Preserve claw. Replace the single wave with an approximately symmetrical, transparent pixel-water impact splash around the lowest drum, keeping drum shells visible through the center. Bound the splash to 160% of drum width so both wings remain visible near the screen edge.
- Hero, greeting motion, public AI/ML job title, route structure and other approved copy remain unchanged.

## Artwork provenance

Splash generated using the built-in image tool, then copied into assets/art/extras-splash-v01.png. Exact prompt: studies/refinement-v03/splash-prompt.md. Original: C:/Users/12248/.codex/generated_images/01a2534c-a06f-7033-8c68-3c73f45b4f1c/exec-78c2d1e2-b2fe-4b71-8eaa-4bce9742901c.png. The simple tassel is native SVG to precisely control the book-edge occlusion; no image generation used for it.

## Validation

Reviewed all five active states in the local browser and the splash at 390px mobile width. Verified independent glow durations and active card bob translations through computed styles. Existing distribution/navigation/reduced-motion tests pass; public export succeeds. These changes are saved locally for review.
