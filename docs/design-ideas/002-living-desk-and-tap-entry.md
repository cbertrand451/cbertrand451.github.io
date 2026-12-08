# Living desk and tap entry

December 7, 2026. Direct user correction supersedes the scroll-camera concept in idea 001 and homepage-v01.

## User requirements

- Make the desk feel alive: slow, small monstera-leaf movement and a subtle flicker on the laptop display.
- Change between cool/amber lighting gradually rather than instantly.
- Eliminate vertical stretching and the ability to stop midway through a fake-looking scroll zoom. Replace scroll entry with one click/tap on the main screen, which highlights on hover, or on the word **“explore”**.
- Remove unrequested copy, specifically “Make yourself at home”, “a little corner of my world”, and “a place to build”. Do not add random text. This applies to future visible site content too, not only the opening.

## Implemented revision

- Removed those strings, the unapproved “Curiosity, connected.” headline, the extra portfolio eyebrow and “Let's make something interesting” footer, and decorative numeric bar labels. Removed unapproved filler headings/teaser from starter pages as well. Retained user's greeting, bio, exact requested intro ending, section names, contact destinations and functional control labels.
- No scroll spacer or scroll listener. Root homepage fits the viewport.
- Main screen has a perspective-shaped transparent clickable hotspot with restrained hover/focus highlight; semantic button supports Enter/Space and touch. “explore” activates the same action.
- Entry runs once over 1000ms, with a single shared scale for both axes, followed by a crossfade to the live monitor. There is no projective warping or manual scrubbing. The scene cannot be stopped halfway by scrolling. Monitor remains until Back to desk is activated.
- Original accepted image files unchanged. Two selected right/foreground monstera patches are displayed in clipped SVG layers with matching holes in the base image, using slow 8.5s / 10.5s cycles. Movement is around 1–2 source pixels vertically and less than half a degree of rotation, staying restrained at actual scene size. These are approximate pixel-art patches, not full separated plant sprites; inspect edge seams as future craft work.
- Laptop screen has a low-opacity local brightness shimmer on a 12s cycle; no full-screen flashes or new playback integration.
- Both base and leaf overlays blend their amber opacity over 1.35s, so lighting changes together. Existing fine differences between cool/amber source images can still be visible; no claim of perfect registration.
- Reduced motion disables leaf/laptop effects, light fades and entry animation. Ambient animations pause when entering/inside the monitor. Existing visible reduced-motion control allows stopping ambient movement without changing OS settings.
- No new generated artwork. This is code-native display animation of the preserved accepted assets.

## Verification

Actual browser checked at 1280 × 800 and 390 × 844. Keyboard monitor entry, Explore entry, Back to desk and light switch exercised. Scroll input left scrollY at zero and the desk transform unchanged. The transform uses translate plus a single scale, so no vertical distortion. Computed leaf transform changes over time; cool/amber transition duration is 1.35s. Reduced motion reports no leaf/laptop animation and zero light transition. No captured JS console errors. Mobile greeting/scene/controls and the reduced-motion monitor layout inspected in screenshots. No deployment.

Review images are under `studies/homepage-v02/`. Detailed bar art and independent chair motion remain outstanding.
