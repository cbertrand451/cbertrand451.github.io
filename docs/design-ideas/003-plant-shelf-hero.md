# Plant shelf hero and direct bell navigation

December 7, 2026. Current homepage concept; supersedes desk, monitor and camera-entry ideas 001/002.

## User direction

- User no longer wants the desk opening. The website itself contains the bell curve, with a hero above it, not a monitor scene.
- Full-width black shelf covered in pixel houseplants, more plants and longer trailing vines than the supplied shelf photo.
- Below plants, exact greeting: “Hi, I'm Colin”. No new filler copy.
- Gentle motion in plants. Ordinary downward scroll carries shelf and foliage upward out of view and reveals intro plus bell navigation. Avoid the prior perspective/zoom motion.
- No generated monitor, desk, grow-light device or visible fixture.
- Follow-up refinement: first plant draft was too light green and insufficiently pixelated. Match original desk plants' darker rich greens and crisp pixel character. Implied cool grow lighting may fall from overhead, but its hardware must not be visible. This supersedes initial “no grow light” mood request while retaining no fixture.

## Assets and implementation

Photo reference: assets/003-plant-shelf-photo.jpg. Website-hero reference: assets/003-hero-lettering-reference.png, inspiration for strong focal greeting only; no copied branding, lettering shapes or artwork. Original photo includes screens, but those are excluded from generated production asset.

- assets/art/plant-shelf-v01.png: original generated transparent shelf, user rejected its light palette/soft pixel appearance. Preserved as history, not loaded by homepage.
- assets/art/plant-shelf-v02.png: built-in image_gen edit using v01 as target and original cool desk art as style/palette reference. Darker greens, stronger stepped shading and cool overhead highlights; no light hardware. Current draft, not yet user-approved.
- Original desktop code archived under studies/plant-shelf-v01/previous-desk-index.html and previous-desk-home.js. Prior art studies untouched.
- assets/home.css provides normal document-flow hero and unframed portfolio section. Image is not perspective-warped; fixed shelf/top foliage and three gently swaying trailing regions share the generated art. Cycles around 9/10/11 seconds and less than one degree. Mobile uses a centered crop to preserve leaf scale, without horizontal overflow.
- assets/home.js handles reduced-motion control and existing bar-to-page transitions only. No camera, desk interaction, light switch, Spotify screen, monitor state or scroll interception remains on homepage.
- Existing approved intro and section labels retained below hero; no new visible decorative wording. Down arrow is a normal anchor to #portfolio with accessible name “explore”. Root and hash visits work without JavaScript.
- Current bell bar illustrations remain structural placeholders as documented previously; full subject art/cabinet scenes still to come.

## Verification

Real browser inspected at 1280 × 800 and 390 × 844. Shelf covers width on desktop, with a deliberate crop on mobile; dark foliage and white greeting visible. Scrolling/anchor navigation puts hero bottom at 0 and portfolio top at 0; no monitor DOM or horizontal overflow. CSS vine transform changes over time. Reduced-motion control disables vine animation and smooth scrolling. Education route and return-to-portfolio anchor checked. No captured JS errors. JS syntax check and static export passed. Saved screenshots under studies/plant-shelf-v01/. No deployment.

## Review pending

User should review the darker art/pixel density and hero composition. No claim that generated imagery is finished or approved. Animation uses clipped artwork regions rather than fully independent plant sprites; subtle seam/art refinement can follow review. Keep exact prompts in studies/plant-shelf-v01/prompts.md.

