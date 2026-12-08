# Pixel room scene with scroll fade

## Latest correction — monitor-centered start and normal scene scrolling

User clarified the greeting was too high and the scene must move upward with scroll, rather than remain stationary. Current room layer is absolute within the opening document section, not fixed; its viewport top is therefore `-scrollY`, while opacity continues fading over 0.75 viewport height.

Greeting initially centers on the black monitor interior, measured at 60.6% of source-image height and adjusted for the current object-fit:cover crop. It moves upward with the initial scroll until reaching viewport center, then retains the previously requested sticky behavior and intro landing. Resize/image load recomputes opening alignment. Scroll anchoring disabled on homepage so the alignment correction does not cause the browser to offset the page on image load. Same run-way total height retained, no new copy or art changes.

Browser checked at 1280 × 800: at scrollY 0, greeting center ~484.79px matches computed monitor center 484.8px. At scrollY ~336.89, scene top ~-336.89 and opacity ~0.439. Upward return restores scene at top and initial greeting alignment. Updated screenshot: studies/room-scene-v01/desktop-opening-aligned.jpg. Earlier fixed-scene notes below are superseded by this correction.

December 7, 2026. Current user-requested homepage replacement, superseding vine-only artwork.

## User direction

Recreate the supplied whole plant-shelf/computer photo in pixel art. Start with “Hi, I'm Colin” on the monitor, otherwise black. Remove cloud ornament, add a couple of shelf plants. Scene gradually fades out on scroll while greeting remains centered in its existing lettering/format and then follows the established intro landing. Keep fade reversible on upward scroll. No zoom or stretch requested.

## Implemented

- New opaque `assets/art/room-scene-v01.png`, generated with built-in image_gen from the original photo. Exact prompt saved beside review screenshots.
- Photo-inspired gray wall, black shelf, pots/trailing foliage, large monitor, partial laptop, speaker and amber lamp. Cloud omitted; two additional shelf plants. Main monitor and laptop display areas blank black with no painted words/UI. Asset composition is adapted, not a literal pixel trace of the photo.
- Current live HTML greeting, size, custom bump-free H and shadows preserved. It sits within the main black display, remaining semantic text. No extra visible copy.
- Background covers viewport at natural aspect ratio; mobile crops centrally to retain monitor/greeting. No nonuniform scaling, perspective transform or camera movement.
- Scene is fixed behind greeting and fades linearly from opacity 1 to 0 over the first 75% of viewport-height scroll. It hides when fully faded. Upward scroll restores opacity; resize recomputes. Greeting is independent of the fade and retains native bounded sticky landing above intro.
- Existing arrow appears at start, hides beyond 120px and returns on upward scroll. No plant animation/motion button or interactive lighting added.
- Intro, bell navigation, section routes, contact links and copy restrictions unchanged. No publication.

## Verification

Real browser inspected at 1280 × 800 and 390 × 844. Desktop and mobile greeting fit within black monitor display. Mobile uses a deliberate center crop of the larger room, so side objects are cropped. No horizontal overflow or captured JS console errors.

At desktop scrollY ~255, scene opacity ~0.576 while greeting center remains ~400px. At scrollY 560, opacity ~0.067. Returning to top restores opacity 1. Mobile top greeting center ~422px for 844px viewport. Prior bounded sticky greeting code remains unchanged. JS syntax and public static export passed.

Screenshots: desktop-opening.jpg, desktop-mid-fade.jpg, mobile-opening.jpg under studies/room-scene-v01/. Prior vine HTML/CSS preserved there, previous art untouched. Current scene artwork remains a draft for user aesthetic review.

