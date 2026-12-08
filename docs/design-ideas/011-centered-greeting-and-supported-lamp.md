# 011 — Centered greeting and supported lamp

This supersedes idea 010's levitating bulb and interpolated heading. User clarified that this is a lamp with a neck connecting the base to the bulb's TOP socket. The greeting must be stationary at the center of the viewport from the opening until it lands above the paragraph. Reposition the artwork to align its monitor with the centered greeting, rather than moving the greeting toward the artwork.

Implementation: native CSS sticky positioning at the vertical midpoint; parent boundary releases the greeting 35px above the introduction (28px on mobile). There is no JavaScript heading animation, smoothing lag, or scroll-dependent heading transform. Source-coordinate offsets reposition the complete desktop/portrait artwork behind the heading. Scroll remains reversible; slight scene dimming remains. No copy was added.

Active art: `assets/art/desk-shadow-desktop-v04.png` and `assets/art/desk-shadow-mobile-v04.png`. Earlier versions preserved. Built-in image generation used the prompt below independently on each v03 source.

## Exact image edit prompt

Edit ONLY the amber lamp at far right. It is a real supported desk lamp, NOT a levitating bulb. Add a slender dark metal NECK / curved gooseneck rising from the existing black circular base on the desktop, traveling behind/right of the glass bulb, arching over and connecting physically to the screw socket at the TOP of the bulb. A clear continuous structural connection base -> upright curved neck -> top socket -> bulb. Keep the bulb suspended above the base, but supported by that neck. Keep amber glow, jar separated, and ALL OTHER scene details, monitor geometry, image dimensions, framing and pixel art style unchanged. Do not add any text or change anything else.

## Checks

JavaScript syntax and static build pass. Browser verified desktop opening center within 0.2px, unchanged center after scrolling 273px, and a 35px paragraph gap after landing. Mobile alignment and reverse scrolling also checked.
