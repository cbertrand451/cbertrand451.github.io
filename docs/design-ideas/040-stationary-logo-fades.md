# 040 — Stationary logo fades and separate camera control

Supersedes the logo motion in study 039. Existing company images now sit directly above their buttons without pixel assembly, travel or floating. Their opacity follows the floor's exact tween progress for the full opening and closing duration, including interrupted transitions and reduced motion.

The View Angle label and vertical slider occupy a separate grid column outside the building canvas. The surrounding panel and visible degree readout are removed. The accessible degree value remains. Separate layout columns prevent the slider and building from overlapping at any elevation.

Verified browser rendering at 25 and 55 degrees, separate control/canvas bounds, no logo CSS animation, equal floor progress and logo opacity during closing, zero opacity after closing, no console errors, JavaScript syntax, and static export. Local changes only.
