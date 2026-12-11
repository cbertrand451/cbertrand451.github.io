# 033 — Retracting walls, angle-safe components and projector branding

User requested fully lowered walls; removal of replay, separation slider and return buttons; retaining the camera elevation control; click-to-return on the room; fixing component overlap at different viewing angles; and an opaque floating logo above an upward-facing projector at the lower right.

- Wall heights reach zero; degenerate wall polygons and window panes disappear instead of leaving a rim. Structural slab thickness remains.
- Replaced SVG painter ordering with a small dependency-free orthographic WebGL renderer. Individual component faces use a depth buffer; transparent transition surfaces sort behind one another without writing depth. The desk, chair, figure, monitor, building and slab share the same geometry projection. Picking uses barycentric depth from those projected surfaces.
- Clicking a rendered floor activates its existing role tab. Selecting the open floor again returns it. Role tabs provide the equivalent keyboard interaction and expanded state. Replay, separation and standalone return controls are removed. The angle slider retains its full 25–55 degree range. Framing compensates above 40 degrees to keep the lowest extended floor in view.
- Logos remain opaque and hover with a restrained 6-second bob and yaw above an upward glow cone and a pixel-style projector base. Location is the lower-right model area, away from the detached office. Reduced motion disables logo animation and makes floor transitions immediate.
- Existing role copy and company assets preserved. Current text and role navigation remain usable when WebGL is unavailable; the preview announces its limitation.

Validation: syntax, public build, whitespace and UI review checks. Browser verified click-on-room return, opening another floor, lowest/highest camera angles and branding. No captured console errors. Local only; no deployment.
