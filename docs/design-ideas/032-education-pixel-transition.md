# Education pixel wave navigation

December 11, 2026. User requested a top-down wave of black pixels when opening the Education book, followed by a top-down reveal after the destination loads. The approved entrance hero was pushed separately in 9aaf5cf. This transition remains local for review.

`assets/pixel-transition.js` is shared by the homepage and Education. A fixed canvas draws crisp square tiles with a stable scattered wave edge. Cover and reveal each last 850 ms and travel from top to bottom. The destination installs an opaque canvas in the head before content paints, then waits for hero decoding and fonts (bounded to three seconds) before revealing. A short-lived session token restricts the arrival effect to navigation from the book; direct visits remain immediate. Reduced-motion preference bypasses the animation. A six-second fail-safe removes the arrival overlay if readiness stalls. Browser back/forward cache restoration clears the overlay. Other portfolio bars retain their existing transitions.

Verified in the browser at desktop size and 390×844: Education click navigation, existing mobile first-tap preview/second-tap navigation, destination image loaded, overlay removed, no horizontal overflow, no console errors, and browser Back returning to an unobstructed homepage. Syntax checks for both changed scripts, static export, and scoped whitespace checks passed.
