# 032 — Exploded skyscraper floor motion study

December 11, 2026. User requested a higher camera angle and an actual transition showing a floor completely separating from the building, then lowering its walls to reveal a dollhouse-like interior. Preserve the right-hand experience details and add employer logos.

## Implementation

- A single projected 3D tower replaces the four-building scene. Front yaw is approximately 30 degrees; elevation defaults to 40 degrees and is adjustable from 25 to 55 degrees.
- Four modular floors map to NCSA, Illini Dads, TCS internship and TCS full time. Each floor is generated with the same reusable geometry function. Adding future roles will require extending the role data, tabs, logo mapping and tower floor count/framing.
- Each floor contains independently projected base slab, tiled surface, back/front/side walls, window rows and simple illustrative desk/chair/monitor/seated-person components. Small role-associated props are concept illustrations, not factual claims about actual offices or employer systems. No generated bitmap is sliced into false depth.
- Opening stages floor translation first, followed by ceiling dissolution and wall lowering. Dashed blueprint guide lines link the detached floor to its location. Reverse motion restores the walls before returning the floor. Changing roles returns the old floor before extracting the new one. Interrupted animation uses sequence cancellation; scrubbing resolves to the latest requested role.
- Open/Return and Replay controls, keyboard-accessible role tabs, a 0–100% separation scrubber, and camera angle slider. Reduced motion resolves transitions immediately. Scene also accepts clicks on floor geometry; equivalent role tabs remain keyboard accessible.
- Existing employer logo assets reused, with all image references present in HTML for public build collection. Role text unchanged from idea 031.
- Earlier city-block HTML/CSS/JS saved under `studies/city-block-v01/` for reference. Existing art preserved. Homepage and Education unchanged.

## Validation

JavaScript syntax, public build and whitespace checks pass. 21st review reports no errors or warnings (page palette suggestions only). Browser reviewed closed and open states, role/branding updates, separation scrubbing, elevated camera, and mobile layout without horizontal overflow. No captured console errors. Local-only prototype; not pushed or deployed.

## Current limits

This is a geometric interaction study, not the final detailed pixel-art building. Interiors use a reusable illustrative workstation with small role variations. More authored textures and individual career-era room components can replace the geometry after angle and movement review. The controls are deliberately exposed for testing.

## Transition and logo refinement

User requested natural occlusion as the floor returns beneath the next storey, removal of dotted guides, and company branding near the model. Floors now paint in fixed bottom-to-top storey order, with the moving floor rendered in its actual storey rather than always on top. Higher floors and the roof cover the moving ceiling throughout entry and exit, with no visibility toggle at the end. Removed connector lines; the faint ground grid remains. Employer marks now sit in the upper-left free space of the model viewport, outside the reading panel, and still switch with the selected role.

Checked the partly extended middle floor, fully open room, assembled return, stable floor order, zero dashed guides, and mobile width/branding. JavaScript syntax, build and whitespace checks pass.
