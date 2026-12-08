# 010 — Floating bulb and smooth greeting

User correction: the amber bulb should hover above the black base, with a visible air gap. Moving it away from the neighboring jar alone did not satisfy this. Preserve the room composition and desktop/portrait framing.

Built-in image generation edited the two existing v02 assets into `assets/art/desk-shadow-desktop-v03.png` and `assets/art/desk-shadow-mobile-v03.png`. Original assets remain available. Exact prompts are in `studies/desk-shadow-v03/prompts.md`.

The greeting now uses a fixed composited transform and time-based animation (75ms response), rather than changing sticky layout offsets on scroll. It begins at the monitor's source-image coordinates, approaches the viewport center, and lands above the introduction. The same continuous calculation applies in reverse. Reduced-motion preferences bypass interpolation. The scene continues to scroll normally and retains the previously requested slight dimming. No website wording was added.

Validation: JavaScript syntax and static export; browser checks for opening alignment, forward/reverse scrolling and paragraph handoff. Desktop and portrait final assets reviewed for the bulb/base gap.
