# Responsive monitor registration, gentle dimming, and lamp clearance

December 7, 2026. Current refinement requested by user: greeting not centered on many frames; slight opacity drop on starting scroll; lamp must not touch neighboring desk object.

## Alignment fix

The previous sticky top was fixed to viewport center. When a rendered monitor center was above viewport center (e.g. 724 × 765 or tablet), CSS pushed the heading down immediately. Current start position and sticky pin are registered to the measured display center, including small horizontal offset in mobile art. On scroll the pin eases toward viewport center, bounded by native sticky parent for the intro landing. It reverses with scroll rather than using a one-way state.

The live greeting is measured after image and font load and on resize. If it would exceed 88% of the black display width, font size scales down; actual measured half-height drives positioning. Current sources stay width-fitted and uncropped. Portrait artwork is selected only at <=700px AND portrait orientation, so phone landscape does not inherit an excessively tall mobile composition.

## Gentle dimming

At top, scene opacity is 1. It gradually drops by at most 12% over first 0.3 viewport heights, then stays at0.88. Reverse scrolling restores1. Natural under-desk shadow artwork remains the main transition; no masks, decay or disappearance reintroduced. Greeting remains separately opaque. This supersedes the prior instruction to have no opacity change, as explicitly requested in this turn.

## Lamp spacing

Built-in image_gen made local spacing edits of existing desktop/mobile art. Jar is narrower and slightly left, leaving a visible background/desktop strip before the amber lamp. Main monitor positions and scene composition preserved for registration. New files: assets/art/desk-shadow-desktop-v02.png and desk-shadow-mobile-v02.png. Previous versions retained. Exact edit prompts in studies/desk-shadow-v02/prompts.md. These are current drafts, not final publication approval.

## Verification

Actual browser opening checks: 724×765, 1280×800, 768×1024, 390×844, 320×700, 1920×1080, plus phone landscape640×360. Center error against source display registration below0.2 CSS pixels on measured frames; heading fits inside display, no horizontal overflow. Portrait/desktop source switching confirmed, including landscape source. See alignment-audit.json for five automated DOM snapshots, plus screenshot/manual checks for other two.

Dimming measured0.901 at scrollY198,0.88 at461; upward return to top gives1. Mask remains none. Desktop/mobile lamp gaps inspected in screenshots. No captured JS console errors, syntax and static export passed. Browser viewport reset, preview left open. No deployment or new visible copy.

