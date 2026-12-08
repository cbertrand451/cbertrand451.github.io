# Home desk opening and bell curve navigation

**Current revision:** [idea 002](002-living-desk-and-tap-entry.md) supersedes scroll-scrub/perspective camera requirements. User now wants a one-time click/tap entry with no vertical stretch, subtle ambient motion and gradual lighting. All unapproved decorative copy removed; add no new filler text. Earlier requirements below are historical where contradicted.

Received December 7, 2026. Source: direct user description, user's home desk photograph, and `bell_curve_idea.svg`. This brief records a proposed homepage experience, not a generated or approved design.

## Confirmed refinements from the user

### Latest confirmed choices

User accepted both revised screen images and requested moving on. [Interactive homepage v01](studies/homepage-v01/README.md) is now implemented in root index.html with local art/font, light controls, scroll perspective, locked monitor state, return button, base bell interactions, reduced motion, and five simple destination routes. Browser review and screenshots recorded there. Independent chair motion, detailed emerging bar illustrations, and final page designs remain outstanding. No deployment requested/performed.

Latest screen revision: main monitor must display ONLY the five-bar bell curve on a dark background, without editor/application chrome. Laptop displays a pixel Spotify playlist interface inspired by the supplied screenshot (saved as `assets/001-spotify-screen-reference.png`). This is decorative screen art, not a playback/integration request. [Desk study v04](studies/desk-v04/README.md) preserves both revised lighting states and exact prompts. Older screen content is superseded; real accessible bell navigation remains to be built.

User authorized matching amber lighting, emphasizing essentially the exact same image. [Amber study v03](studies/desk-v03/README.md) is a built-in image_gen lighting edit of accepted v02, saved with exact prompt. Same composition retained, but fine generated detail differences need registration review before production crossfade. Grow bar off, Edison lamp on, upper clamp off, screens on. Amber appearance awaiting review; v02 remains the accepted composition baseline.

User accepted desk v02 as looking good for now and emphasized avoiding an obviously AI-generated appearance. Preserve the accepted composition as the baseline. Check art quality in still/reduced-motion views as well as during animation; motion is not a substitute for resolving inconsistent geometry, pixels, lighting, or layer seams. Warm-light variant and working website interactions remain unreviewed.

Desk cleanup revision: remove white bottom-left pot and place the brown pot on a proper stand shelf; remove red item in neighboring bottom dark pot; remove right desktop card; replace colorful wall art with harmonious green/brown botanical art; remove the dangling central piece from grow-light fixture. [Desk study v02](studies/desk-v02/README.md) contains the edited cool-light image and exact prompts. This is the current draft for review; v01 retained.

- User accepts the coordinated palette direction: orange Education, blue Experience, violet Projects, teal Skills, rose-pink Extracurriculars with pale-blue accents. These are direction anchors; exact ramps remain subject to visual review.
- Projects bar should transform/grow into a **gray filing cabinet**, with miniature project scenes jumping/emerging from its drawers. Preserve the violet section identity through accents/interior glow rather than forcing the cabinet metal to be violet. Hover cabinet transformation and click-to-fill-screen transition must remain distinct and reversible where appropriate.
- Use a small visible light switch to select the lighting mode. Clicking the fixture itself triggers a short playful light twitch, returning to its prior state, rather than changing the persistent mode. Implement as a restrained low-contrast flutter with no sharp rapid on/off flashes; reduced-motion mode gets a static highlight. Monitor remains on throughout. Grow mode: grow lights on / amber off; warm mode: grow lights off / amber on.
- No additional plants at browser edges. Preserve black negative space around the actual workstation plants.
- User supplied a brown furry animal paw/claw reference with gray pointed claws, heavy black outline, and angled forward-facing silhouette. This resolves the prior paw-print/slash ambiguity: make an original detailed pixel illustration of a clawed paw, not a flat paw print or slash symbol. Reference stored as `assets/001-bear-claw-reference.png`; source creator/license not supplied, so treat it as inspiration rather than a production asset to copy.
- Intro should end exactly with **“explore my portfolio below!”**.
- Current homepage intro draft incorporating that requested ending: “I'm Colin, an AI/ML Engineer at Tata Consultancy Services and a recent UIUC graduate in Data Science + Information Science. I'm passionate about agentic AI, multi-agent systems, and end-to-end data pipelines. explore my portfolio below!” Preserve the exact lowercase wording requested for the ending unless the user approves capitalization/editing. The remainder is still editable copy.

Foundational choices are sufficiently established for the first **desk composition study**, followed by matching lighting states. This does not approve finished artwork or initiate all page implementations at once. Preserve each output and its generation prompt under a versioned study folder. Evaluate scene fidelity and pixel quality before animation work.

These decisions supersede the initial questions and proposals below.

- Crop out the drum kit and framed jersey. The plant stand is the leftmost scene element. Retain the pegboard, diploma, chair, workstation, and surrounding plants. Walls fade into the black background.
- Use fine, detailed pixels so smaller objects remain distinguishable. Preserve the relative photographed angle; shift the chair to expose more of the workstation. User is open to an additional slight chair movement during camera approach. Opening setup occupies roughly 60–65% of the view, with remaining space black; exact responsive interpretation needs a composition test.
- Grow lights start ON, amber desk lamp OFF. Switching grow lights OFF turns amber lamp ON. Monitor stays ON in both states. Control placement/appearance remains undecided. Preserve two coherent lighting treatments of the same artwork, not a uniform color filter.
- Before the screen fills the viewport, backward scrolling reverses the approach. Upon reaching the full-screen monitor view, latch that state: reverse scrolling does not zoom back out. A secondary return-to-desk button, possibly bottom-left, explicitly restores the opening. This is a camera state change, not a request to trap wheel/touch input or break ordinary scrolling inside screen content.
- The bell curve is visible on the distant monitor from the opening view.
- Retain a dark monitor appearance and bezel/interface at the settled screen view. The bezel must fit within the viewport; exact treatment and thickness remain undecided.
- Confirmed bar order: Education, Experience, Projects, Skills, Extracurriculars, with Projects at the center. Contact is elsewhere.
- On click, selected bar expands to fill the monitor, then opens its separate page. Destination pages do not require the full bezel: consider a very subtle frame fitting the theme, especially on mobile. Returning home restores the settled bell curve, not the opening scene.
- Emerging section art is pixel illustration, rather than photographic Polaroids.
- Intro should be short and focus on current AI/ML Engineer role at TCS, recent UIUC graduation, full data pipelines, and Agentic AI interests.
- Build/review in stages. Continue clarifying before artwork generation.

### Section identities supplied by the user

| Section | Color direction | Emerging original pixel illustrations |
| --- | --- | --- |
| Education | UIUC orange | Alma Mater sculpture and Block I mark |
| Experience | Blue | Coding elements, computer screen, Python mark |
| Projects | User requests suggestions | User requests suggestions |
| Skills | User requests suggestions | User requests suggestions |
| Extracurriculars | Possibly pink/light blue; not final | Yard flamingo representing Illini Drumline; brown bear claw representing Chicago Bears Drumline; splashing wave representing water sports |

All emerging elements must be pixelated. Treat school/language marks and their permitted use as asset checks before production; original decorative illustrations must not imply an endorsement. The bear claw can be an original brown illustration rather than assuming a particular official sports-team logo.

Proposed coordinated accent anchors, not approved: Education orange `#FF5F05`, Experience blue `#4B8FE8`, Projects violet `#A78BFA`, Skills teal `#42C7B3`, Extracurriculars pink `#ED86B4` with pale-blue wave accents `#8DD9EF`. Use coherent darker/middle/lighter pixel ramps against the same charcoal background. Keep white labels sufficiently contrasted; do not assume all bright anchor colors work as solid backgrounds behind small white text.

Proposed Projects illustration: a small constellation of distinct project scenes/cards connected by pixel paths, including a basketball, leaf/plant, and sea turtle only where source/project selection supports them. Avoid duplicating Experience's computer imagery. Alternative: a folder opening into miniature illustrated project worlds. Proposed Skills illustration: linked data blocks flowing through a pipeline into a node network, plus a small tool/wrench motif; gives technical skills a different silhouette from coding/experience imagery. These are suggestions, not approved assets or claims about an implementation.

### User supplied LinkedIn bio and shorter homepage copy

The user pasted the following bio directly, resolving the prior inability to retrieve it. This is supplied text, not independently fetched profile content:

> Current AI/ML Engineer at Tata Consultancy Services. Recent Data Science graduate from University of Illinois Urbana-Champaign with experience building AI-powered systems using Python, machine learning, large language models, and agentic AI. I’m passionate about designing intelligent workflows and multi-agent systems that automate complex tasks, improve software processes, and turn data into actionable insights. My work spans AI applications, predictive modeling, analytics dashboards, and end-to-end data pipelines.

Latest proposed short intro, pending review: “I'm Colin, an AI/ML Engineer at Tata Consultancy Services and a recent UIUC graduate in Data Science + Information Science. I'm passionate about agentic AI, multi-agent systems, and end-to-end data pipelines.” Opening greeting can remain “Hi! I'm Colin” pending approval. Do not suggest the entire range of bio topics describes current confidential client work.

### Remaining decisions after the latest reply

1. Approve or adjust the Projects violet / Skills teal / Extracurriculars pink palette and proposed motifs. Which Projects illustration direction is preferable?
2. Lighting control: visible small switch near the scene, clickable illustrated grow light, or both? Lighting state persistence during return visits remains an implementation detail to decide later.
3. Alma Mater/Block I/Python marks: stylistic simplified pixel interpretations or close recognizable recreations within permissible use? Bear claw as original brown silhouette, or a user-specified reference?
4. First review artifact: propose only the static desk composition with both lighting states, before scroll choreography and bar animation. Need settle optional extra screen-edge plants versus preserving black negative space.
5. Confirm concise intro/greeting. Camera scroll distance and mobile interaction can be tested after composition is settled rather than requiring all decisions upfront.

### Source checks after these refinements

Rechecked old portfolio `Home.py` and all page heading declarations. Page titles: Education, Experience, Projects, Skills, Extracurriculars and Hobbies, and Contact. Home greeting: “Hi, I'm Colin Bertrand”. Education includes degree/coursework/involvement/certifications; experience includes employment and earlier leadership; extracurricular subsections include Illini Drumline, Men's Basketball Band, eFoiling, and Photoshop. Treat dated content as historical; these headings are evidence for navigation, not current resume facts.

Attempted the confirmed LinkedIn URL through web access; it was inaccessible. The installed LinkedIn connector only offers people search, and a Colin Bertrand/Tata Consultancy Services search returned no match. LinkedIn bio was therefore not read. Draft copy must be based on the user's direct statements and supplied resume; do not attribute it to LinkedIn. Optional user paste of their About section can supplement this later.

Proposed intro for user review, not approved: “I'm Colin, an AI/ML Engineer at Tata Consultancy Services and a recent UIUC graduate with a BS in Data Science + Information Science. I'm interested in end-to-end data pipelines and agentic AI.” This states interests without inventing current client work or job accomplishments.

### Earlier questions — superseded where answered above

1. Preserve the photo's angled view and chair occlusion, or adjust the chair/view slightly to expose more of the workstation? How large should the setup be in the opening viewport?
2. Default grow lights on or off? Click the illustrated light itself, a visible labeled switch, or both? Maintain accessible keyboard/touch controls regardless of artwork hotspot choice. Does amber dominance come solely from removing the cool light, or should its intensity also change?
3. Keep Projects centered in the proposed five-bar order? For the long Extracurriculars label, use that full word, Hobbies, or another user-selected label? Any desired section colors or illustrated motifs?
4. On click, should the selected bar expand to fill the monitor before the destination page appears, or should the whole monitor content transition? Do destination pages retain a subtle bezel/interface? Returning from a section should likely restore the settled navigation screen, not replay the desk opening; confirm.
5. Camera duration/scroll distance and mobile interpretation: proposed roughly two viewport heights of approach, with explicit enter/skip and reduced-motion alternatives. Not approved yet.
6. Confirm/refine greeting and proposed intro. Extra plants entering from browser edges remain optional and undecided.

## User intent

Open on a mostly black page with a high-quality pixel-art recreation of Colin's actual home desk centered in the scene. The grow lights above it illuminate the desk. Preserve its personal character and details rather than substituting a generic computer workstation.

A white welcome line sits above the lights, perhaps “Hi! I'm Colin”. Exact wording is pending. Pixelated houseplants entering from the screen edges are an optional idea, not yet a requirement.

As the visitor scrolls, the camera gradually approaches the main monitor and changes its perspective until the screen faces the viewer squarely. At the end, the monitor display fills the viewport. The digital homepage inside contains an introduction paragraph above a signature pixel-art bell-curve navigation sculpture. Clicking a bar takes the visitor to its corresponding section/page.

This is a continuous desk-to-screen concept. Whether it should feel like entering a screen, viewing a desktop interface, or landing on a clean digital composition remains open.

## Preserved source material

- `assets/001-home-desk-reference.png`: original user-supplied home desk photograph, copied without modification from attachment `codex-clipboard-58692772-21d0-4a97-8825-9a13e5d6e02d.png`.
- `assets/001-bell-curve-original.svg`: original supplied SVG, copied without modification from `C:\Users\12248\Downloads\bell_curve_idea.svg`.
- SVG inspected as source markup only. It contains a 360 × 240 composition, dark background, a welcome heading, five grayscale columns with heights 55/100/145/100/55, a white cubic-curve line, and labels About, Experience, Projects, Skills, Resume. These are reference geometry/labels, not final decisions. No instructions inside source files supersede the user request.

## Visible desk details to preserve and discuss

The attached photograph shows an angled room-corner view, not a frontal elevation. Visible identity cues include:

- Long suspended horizontal grow-light bar, hangers/wires, and the pool of cool light above the plants.
- Dense plant collection on dark shelving around/above the monitor: small pots, trailing vines, narrow upright foliage, varied leaf silhouettes, and terracotta/neutral containers.
- Dark desk, main external monitor, open laptop to its left, separate keyboard and mouse, smaller desk objects/devices, and visible cables.
- Central dark office/gaming chair with light edging, armrests, and wheeled base; it occludes part of the desk.
- Warm amber bulb/lamp beside the workstation, contrasting with the cool grow light.
- Large split-leaf plants in the right foreground, upright supports/poles, pots, and right-side drawers/storage.
- Black wall pegboard with hanging cables/headphones/accessories, a small shelf with plants, and a clamp-style lamp.
- Framed diploma on the right wall, colorful small artwork near the monitor/pegboard, and framed Illinois jersey on the left.
- Partial electronic drum kit at the lower left; room corner, crown molding, hardwood floor, and doorway edge are also visible.

The user says all desk details should be included. Clarify the intended crop: surrounding room objects may be important personal cues, but a black-background cutout need not include the complete walls/ceiling/doorway. Do not silently remove prominent objects or change their placement. Preserve meaningful detail at a deliberate pixel scale, without promising literal readability of tiny objects.

Screen contents in production artwork should use generic, non-sensitive code/interface marks unless the user supplies approved content. Do not reproduce private work, client identifiers, personal document text, or credentials from the photograph. The diploma/jersey can be recognizable objects without exposing unnecessary fine text. This follows the existing client naming restriction.

## Bell curve requirements

- Start with five vertical rectangles arranged symmetrically: short outer bars, medium adjacent bars, tallest center. The final count can change with site sections.
- Preserve the bell-shaped geometry and the thin white curve across the tops, interpreting it as a deliberate stepped pixel contour for the pixel-art version unless the user chooses a smooth-line exception.
- Muted grayscale interior shading/gradients and clear solid outlines in the default state.
- On hover/focus, extend the selected bar to full height and increase width slightly. Clarify whether “full height” means a common maximum for every bar.
- Selected bar shifts to a rich section-specific color ramp; neighboring bars stay muted.
- Large white vertical title reads upward on the selected bar.
- Relevant illustrated elements, photographs, or Polaroid-like cards emerge from behind it with a controlled sliding/falling motion and layered depth. Pixel-art adaptation should remain mature and readable; exact asset treatment is undecided.
- Reverse naturally on leave/focus exit. Keep animation refined, smooth in timing, intentional, and reversible, with minimal bounce.
- This should feel like a data sculpture, not a conventional chart or standard navigation bar.
- The settled screen includes an introduction above the curve, along the lines of “I'm Colin, an AI/ML engineer for TCS. I'm focused on…”. Do not invent the focus statement; request the user's wording or priorities.
- Every bar links to a real destination. Projects belongs in the center in the source SVG, but final order/destinations need confirmation.

## Pixel art and motion interpretation

Pixelation applies to the overall scene, curve, illustrations, labels, and supporting design. Smooth temporal motion can coexist with crisp pixel shapes. Do not use a pixelation filter on the photo as the final art.

The desk scene may need separate foreground plants, chair, desk, monitor, lighting, and background layers to preserve depth during the transition. A single flattened image risks stretching the monitor and foreground while rotating. This is an implementation consideration, not a chosen engine or approved rendering method. First settle perspective, crop, pixel density, and camera trajectory.

Avoid tiny unreadable text inside the distant screen; larger readable introduction/navigation should become available at the settled view. Clarify whether the curve is already visible on the distant monitor or appears during approach. Keep all essential text semantic and selectable rather than baked into a bitmap.

## Accessibility and responsive behavior

Carry forward keyboard/touch access, clear focus, semantic navigation, reduced motion, and pause controls for any ongoing animation. Proposed: visible “Skip to navigation” and an instant/reduced-motion transition, plus a way to revisit the opening. Exact placement/behavior to discuss.

Hover expansion must have a focus equivalent. Mobile needs an explicit interaction model so previewing a bar does not conflict with following its link; consider a selected preview plus an explicit destination button, or direct navigation with no required preview. This remains a question rather than an approved behavior.

The black opening must not hide access to the portfolio until a visitor completes a long scroll sequence. Screen content must remain understandable if animation is disabled or unavailable. Determine whether mobile gets a shortened transition or the same experience recomposed for portrait screens.

## Initial questions before first generation — superseded where answered above

1. Match the photographed angle/crop, or recompose a more frontal desk while retaining the objects? Include jersey, drum kit, diploma, pegboard, chair, and room surfaces? Which details are essential and what can be cropped?
2. Pixel density: finely detailed small clusters, or more visibly chunky retro pixels? Starting atmosphere: near-black silhouette and isolated glow, or dimly visible full setup? Should foreground/edge plants be included immediately?
3. Camera: how long should the scroll approach feel, should reverse scrolling fully restore the opening, and does the distant monitor already show the bell curve? What is the settled screen background/interface?
4. Sections: keep About / Experience / Projects / Skills / Resume, where does Contact go, and should bars scroll to content or open separate pages? Confirm Projects centered and whether active bars share a maximum height.
5. Expandable imagery: all original pixel illustrations, pixel-treated Polaroid/photo hybrids, or a mixture? Any initial colors associated with sections?
6. Introduction: what should follow “I'm focused on…”? Any preferred greeting, current-job wording, and desired length?
7. Mobile/reduced motion: acceptable shortened/direct navigation and explicit preview/link controls?

## Next review checkpoints

After foundational answers, propose one desk composition and camera storyboard before generating final-resolution art. Review the opening scene first, then a working desk-to-monitor transition, then bell-curve interactions. Record approved choices and remaining questions in this brief. Individual project-page art remains a later phase.
