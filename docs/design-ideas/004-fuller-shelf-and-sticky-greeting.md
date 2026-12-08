# Fuller plant shelf, broad light, and sticky greeting

December 7, 2026. Supersedes idea 003's plant density, lighting and motion choices.

## Latest user requirements

User rejected the thick/regular foliage as obviously generated, asked for somewhat less density, more individuality, long end vines framing the greeting, and removal of all plant movement and its control. Also reported a horizontal black pixel seam. User wants visible light from above stopping at plants. Greeting stays at screen center while scrolling until it lands above the introduction; then it becomes ordinary document content. Must reverse correctly on upward scrolling. Intro starts “I'm an AI Engineer…” rather than “I'm Colin…”. “Explore” capitalized.

The next sparse seven-plant image with separate sharp light rays was explicitly rejected as much worse. User clarified: **many more plants, close to the prior fuller shelf**, with **one soft broad gradient beam across the whole shelf**, not separate rays. Do not treat that rejected draft as approved.

## Current implementation

- `assets/art/plant-shelf-v04.png`: built-in image_gen edit of fuller dark v02; modestly airier arrangement with a mix of pot/leaf silhouettes, unequal growth and long end vines. No baked-in beams. Current draft awaiting aesthetic review, not a claim that the artwork is finished or no longer looks generated.
- `assets/art/plant-shelf-v03.png`: rejected sparse/rayed version retained only for history. Not loaded.
- Soft full-width cool gradient rendered in CSS behind plants, fading out by canopy/shelf height; no individual rays, visible fixture, hardware or controls.
- Single static PNG replaces previous cut/animated SVG bands, removing moving-cut seams. Only the intended physical shelf line remains. No plant keyframes and no motion button in current DOM/JS. Earlier motion CSS files are archived/unused.
- `.greeting-track` plus native `position: sticky` center the greeting at 50svh; a bounded runway ends at the intro. Once parent bottom reaches the greeting, it settles 35px above the paragraph on desktop / 28px on mobile and scrolls with it. No timed state, latched animation or JS scroll listener, so up/down behavior is inherently reversible and works without JS.
- Same exact greeting “Hi, I'm Colin”. Intro now starts “I'm an AI Engineer at Tata Consultancy Services…” and ends with “Explore my portfolio below!”. No unapproved decorative wording added.
- Removed decorative down arrow after finding it overlapped the greeting at landing. Keyboard skip-to-portfolio remains, with scroll margin keeping the greeting visible above the intro.
- Existing section links/click transitions retained; system reduced-motion preference remains respected without a visible motion button.

## Browser verification

Real browser at 1280 × 800 and 390 × 844. No captured JS console errors or horizontal overflow.

Desktop: greeting center ~400px at scrollY 0, 315 and 630. At scrollY 856 it releases with a 35px gap above intro; scrolling back up to 315 restores center ~400px. Skip anchor lands with greeting top ~29px and paragraph top ~180px, with heading intact.

Mobile: greeting center ~422px at scrollY 0 and 296. At scrollY 889, gap above paragraph ~28px. Plants have computed animation `none` and no motion button exists. Mobile artwork retains all plants at a smaller natural scale; final aesthetic/composition review is still pending.

Screenshots and prior code snapshots under `studies/plant-shelf-v03/`. Exact built-in prompts saved there. Root homepage references v04 only. JS syntax and static export checked. No deployment.

