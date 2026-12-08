# Interactive homepage preview v01

December 7, 2026. User accepted both screen-art versions and asked to move on. This iteration turns that artwork into a working local static homepage. It is not publication or design approval.

## Implemented

- Local cool/amber art from desk-v04, Pixelify font and OFL notice bundled with site.
- Mostly black opening, centered greeting, scene occupying about two-thirds of desktop width, with actual mobile responsive sizing.
- Accessible grow-light switch: cool grow lights / no amber, or grow lights off / amber on, displays on throughout. Switching is discrete to avoid crossfade ghosting between fine generated details.
- Optional fixture click: one 180ms, 8% brightness dip, no rapid on/off flashing. It is decorative and disabled under reduced motion.
- Scroll-based projective approach: four monitor corners interpolate into the final screen rectangle; the entire flattened scene uses the matching homography. This is a first camera study, not independent 3D scene layers.
- Reverse scrolling reverses the approach until completion; monitor view then latches. Back to desk explicitly resets it. Returning home from a section restores the settled monitor.
- Real HTML introduction and five-bar bell navigation replace distant bitmap screen content as the camera approaches. Muted default bars, shared stepped white curve, colored focus/hover expansion, upward titles and initial simple emblems/cabinet study.
- Clicked bars expand through a wipe before real separate-page navigation. Modified clicks retain normal browser behavior. Destination routes exist and load directly.
- Keyboard skip link, inert distant controls, explicit accessible section names, visible focus, touch-usable links, system reduced-motion support plus explicit preference toggle. Reduced motion enters immediately and removes transitions.
- Contact links outside the bars. Browser/session view and lighting preferences persist for returns.
- Five section route foundations using only supplied facts/public repository names. These are deliberately basic content scaffolds, not finished illustrated pages. No individual project stories have been built. Private IS-477 remains pending access/title.
- Local-only preview server and allowlisted public export; source notes and private reference photos excluded. Nothing deployed.

## Browser verification

Observed in actual in-app browser at 1280 × 800 desktop and 390 × 844 mobile. Tablet layout checked at 768 × 1024 with no horizontal overflow and content fitting screen height. Temporary viewport override reset afterwards.

- Light switch changed image and accessible state; grow light/amber controls correspond to expected modes.
- Enter button completed camera approach; mid-approach reverse scroll restored opening; reverse scroll after completion kept monitor latched.
- Back to desk reset view and controls. Returning from Education and Projects restored bell navigation without replaying intro.
- Education direct link, Projects animated link and return links worked. All five destination routes and local CSS/JS/font/license/art files returned HTTP 200.
- Keyboard Tab to Skills showed visible focus and color expansion. Found fixed-stage auto-scroll during focus; changed clipping so stage scroll stays zero and monitor stays at y=28 on desktop after focus.
- Reduced-motion toggle bypassed zoom and page wipe; media preference uses the same reduced-motion path.
- Desktop enlarged-art fringe at settled bezel removed by fading world plane near approach completion. Mobile captions revised to fit long label without overlap; readable intro and contact links visible.
- No captured JavaScript console errors during checks. JS syntax checks and allowlisted static export passed. Source photo URL returned 404 through preview server.

Screenshots: desktop-opening.jpg, desktop-monitor.jpg, mobile-monitor.jpg. Previous homepage preserved in previous-index.html.

## Remaining craft and decisions

- Desk is a single image plane. Chair displacement and individual plant/lamp depth are not implemented; layer preparation comes later.
- Grow/amber art have minor generated differences, and close-up pixels can soften under fractional projective scaling. Evaluate camera pacing/geometry and display-size crispness with user before treating this as finished.
- Bar art is only structural: missing detailed Alma Mater, Python, project scenes emerging from drawers, flamingo, claw and wave. Do not treat simple glyphs as final illustrations.
- Current headline “Curiosity, connected.” and small supporting copy are proposals for review, not separately approved wording. User's requested intro ending remains exact.
- No mobile two-tap preview mechanic yet; direct section links work on touch. Review desired preview behavior during bell-component phase.
- No current resume download until source is updated/reviewed. Source repositories untouched.

## Provenance

Desk images were created with built-in image_gen from the user's photograph; exact prompts and revisions are retained in desk-v01 through desk-v04. No third-party art asset is directly embedded. Laptop screen uses the user's Spotify screenshot as layout inspiration; there is no live integration/playback. Font copied from prior basketball study with its original OFL notice.

21st catalog was searched for expanding-navigation references; no result was adopted and no component code or dependency was installed. Camera and UI are authored directly for this static site.
