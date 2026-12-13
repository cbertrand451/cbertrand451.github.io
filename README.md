# Colin Bertrand's pixel-art portfolio

Static HTML, CSS and JavaScript, with no framework or runtime dependencies. All work is local; this session has not deployed the site.

## Preview

Run `node scripts/serve.mjs`, then open <http://127.0.0.1:4173>. The server binds only to loopback and serves only public site files.

## Current iteration

The current homepage opens with a pixel-art recreation of the user's shelf/computer photo, extending into naturally dark under-desk space. It scrolls upward normally, with a subtle dim capped at12% after scrolling begins; no decay or cutoff mask. Greeting starts registered to the monitor, fits its display width, moves toward viewport center and lands above intro, reversing upward. Full mobile monitor retained. No zoom/stretch or plant animation.

The homepage hero and illustrated bell navigation are established; preserve their approved artwork and motion. Education has the Foellinger campus hero, compact cream degree paper and framed desktop portrait, plus arrow navigation through four academic years of coursework. Experience is an explorable projected 3D skyscraper prototype: four career floors separate into the foreground, lower their walls and reveal an illustrative office. Click a floor to open or return it; the 25–55 degree camera elevation slider remains. Walls retract flush with the slab. A simple concrete forecourt, curb and narrow street edge ground the tower; employer logos sit in the role information panel. NCSA has a dedicated research room with three dataset folders, an analysis board and a report tray, with a dataset-to-analysis-to-report loop and a poster link. Illini Dads has a sales analytics room with tickets, folded merchandise, a shirt rack, dashboard displays and report papers. Banknotes enter the ticket and merchandise stacks while both dashboards update together. The TCS internship floor illustrates a quality-engineering agent workflow with request cards, processing nodes, an API exchange and a results display. Depth-buffered rendering keeps the room components correctly layered as the camera changes. Role details and employer logos appear beside the model; mobile stacks them below. The earlier four-building version is preserved in design study 031 and its source snapshots. The other three destination pages remain factual scaffolds. The private IS-477 project remains pending access and a descriptive public title.

## Edit

- `index.html`: greeting, intro, navigation and contact links.
- `assets/site.css`: responsive layout, typography and interaction styles.
- `assets/home.js`: artwork-height-aware greeting alignment, opening distance, scroll hint and bar-to-page transition.
- `assets/home.css`: opaque width-fitted scene, bounded sticky greeting and normal scroll layout.
- `education/index.html`, `assets/education.css`, `assets/education.js`: dedicated Education page, responsive campus scene, reversible title handoff, degree paper and chronological coursework map.
- `experience/index.html`, `assets/experience.css`, `assets/experience.js`: career floor navigation, keyboard controls, company logos and responsive role detail panel. `assets/experience-tower.js` generates independent floor slabs, walls and office props and coordinates reversible animation; `assets/experience-depth.js` renders them with a WebGL depth buffer and projected floor picking. `assets/experience-ncsa.js`, `assets/experience-dads.js` and `assets/experience-tcs-intern.js` provide the role-specific components and illustrative workflows.
- `assets/art/desk-shadow-desktop-v02.png`: extended desktop art with natural under-desk shadows and separated lamp/jar.
- `assets/art/desk-shadow-mobile-v02.png`: extended mobile portrait art with complete monitor frame/stand and separated lamp/jar. Earlier images and cutoff mask are retained but unused.
- `assets/fonts/`: bundled Pixelify Sans and Open Font License.
- Section directories use `index.html` for direct visits and refreshes on GitHub Pages.
- External website links use `target="_blank" rel="noopener noreferrer"` to open in a new tab. Keep internal portfolio navigation in the same tab and preserve the github.io project link.
- `assets/pixel-transition.js`: shared top-down pixel cover/reveal for every internal page change. Include it synchronously in the head of every new page. It also reveals fresh loads and history navigation, respects reduced motion, and preserves in-page anchors, external links, downloads, and new-tab actions.
- Returning home (including browser Back) settles the greeting and introduction before the pixel reveal. The greeting and paragraph land together at screen center, just after the hero artwork disappears. Bell navigation follows with compact spacing; first visits keep the hero opening.

Current artwork is a draft awaiting aesthetic review. Darkness is painted into the environment; additional scroll space lets the underside lead into intro. A subtle scroll dim supplements it. Exact prompts and checks are in design ideas008/009. Only user-supplied/approved copy belongs in visible content; do not add taglines, slogans or filler text.

## Export and publishing

Run `node scripts/build.mjs` to copy public files into `dist/`. This does not publish. Keep design notes/reference photos out of any deployment: export and preview use allowlists; `_config.yml` excludes working documentation in GitHub Pages' source-root Jekyll build. Preserve exclusions if changing deployment methods. Publishing requires an explicit user request.

## Design history

`PORTFOLIO_CONTEXT.md` holds user requirements and source context. `docs/design-ideas/` holds concepts, references, versioned art, exact prompts and review records. These are working documentation, not public website content.


## Projects cabinet preview — December 12, 2026

The Projects bell bar opens `projects/`, which reuses the same three-drawer CSS cabinet from `assets/bell.css` at a larger size. `assets/projects.css` and `assets/projects.js` provide eight numbered playing-card placeholders, a staggered fly-out entrance, a wide clockwise elliptical orbit above the cabinet, gentle bobbing, and depth ordering. Hover or keyboard focus holds the orbit and lifts a card; click/tap toggles a held card. Left/right controls and keyboard arrows rotate in either direction. A pause button and reduced-motion support are included. Real project content remains pending. Nothing deployed.

Orbit interaction reference: https://21st.dev/@olovajs/components/orbiting-carousel-with-animated-icons. Adapted upright positioning, hover hold and directional controls into dependency-free JavaScript with the portfolio's existing colors, font and cabinet.

Projects depth refinement: the cabinet is now roughly 1.8–1.9 times its original preview height. The orbit crosses its upper body, with rear cards physically occluded by the cabinet and front cards drawn above it. Depth-dependent card size and a slight perspective tilt reinforce the circular path. Hover elevation preserves rear/front layering. Desktop visual review confirmed rear card centers are covered by the cabinet; browser console had no errors. CSS/JS cache versions advanced for GitHub Pages.

Typography refinement: `assets/fonts/portfolio-pixel.ttf` is an OFL derivative of the bundled Pixelify Sans, rebuilt by `python scripts/build-portfolio-font.py` (fonttools required). Only the numeral five outline changes: a flat top and straight upper-left stroke replace the S-like form. All other glyph outlines, layout tables and numeral advance metrics are preserved. The revised five supports the original 400–700 weight axis. Original font and OFL remain bundled; derivative family metadata is renamed Portfolio Pixel. Comparison: `docs/design-ideas/font-five-review.png`.

Projects categories: the three labeled drawers now select Dashboards, Machine Learning, or Agentic AI. Header category buttons mirror the drawer buttons so categories stay reachable while cards cross the cabinet. Only the chosen drawer opens with white light; its placeholder cards launch from that drawer and enter the existing depth-sorted orbit. Current placeholder groups contain 3 dashboard, 3 machine-learning, and 2 agentic-AI cards; actual project assignments remain pending. Verified all category switches and direct drawer clicks in the browser, including one open drawer and category-only cards, with no console errors.

Projects filter behavior correction: first load now releases all eight cards with no category selected. Selecting a drawer sends the other categories' cards back into their own drawers, keeping the selected cards in motion and easing them into their new orbit spacing. Receiving drawers stay open until their last card is filed. Pressing the selected drawer/category again clears the filter and releases every card; an All projects button also clears it. Animation progress is reversible for rapid changes and respects reduced motion. Browser checks confirmed the initial all-card state, ML-only settlement, and second-press restoration to eight cards with no selected category; console had no errors.

First designed project card: Illini Basketball Dashboard now replaces placeholder 01 in the dashboard drawer. Latest v02 uses a navy recessed frame, spacious front-facing orange Illinois jersey, wood court floor, basketball and distant hoop to create depth. White live pixel text labels the bottom rail. Built-in image generation used the user's jersey reference; v01 and v02 artwork and exact prompts are preserved under `assets/art/illini-basketball-card-v0*.png` and `docs/design-ideas/illini-basketball-card-v0*.md`. Browser visual check confirmed artwork/title rendering and no console errors. Other seven cards remain placeholders.

Illini card latest v03: user requested a moderately simpler pixel style. The navy frame, recessed court, jersey, ball and hoop retain their layout; rendering now uses chunkier stepped edges, broader shadows and simpler wood planks. Exact built-in image-generation edit prompt is in `docs/design-ideas/illini-basketball-card-v03.md`; active artwork is `assets/art/illini-basketball-card-v03.png`.

Sea Turtle Tracker card v05 is approved and integrated as dashboard card 02. It uses its own sand/bronze relief frame, muted marine map, natural turtle without a tracker attached, and inset charcoal title panel. Source grounding and exact built-in imagegen prompt are in `docs/design-ideas/sea-turtle-card-v05.md`. The approved image contains its title, with an accessible HTML name on the card. Six cards remain placeholders. Browser visual check passed with no console errors; public export includes only the approved turtle artwork.

CrowdCue v02 approved and integrated as card 03. Its green/black audio-rack frame, simplified crowd, queue display and padded title plate use `assets/art/crowdcue-card-v02.png`. It appears in the existing dashboard/interface drawer and its readout identifies it as Music app. No claim is made that CrowdCue streams music or has shipped its specified feature set. Exact prompt and repository grounding are in `docs/design-ideas/crowdcue-card-v02.md`. Browser check passed without console errors; export includes the approved artwork. Five placeholders remain.

Independent Study v03 approved and integrated as card 04. Its short visible title is "Independent Study" and its readout says Lesson series. It uses the ML drawer because the lessons include sampling/model preparation, while the artwork and copy emphasize the teaching notebook structure. All seven lesson notebooks' markdown was inspected; source links and blob SHAs are in `docs/design-ideas/independent-study-card-v01.md`. Approved art: `assets/art/independent-study-card-v03.png`. Browser check confirmed the card and title in the ML filter, with no console errors; public export includes approved art. Four placeholders remain.

Big Ten Fight Songs v05 approved and integrated as dashboard card 05: circular open marching bass drum, two facing band silhouettes, muted lake/trees backing from the user reference, and independent title plaque. Earlier drafts stay local. Card metadata now owns each designed project's title, category, readout and one- or two-color cabinet-light palette. Hover, pinned selection and keyboard focus tint all drawer openings; pointer hover temporarily takes priority, pinned selection remains after mouse leave, and idle returns to soft white. Adding future cards should include matching palette data in `cardThemes`. Browser checks verified Illinois orange/blue hover, neutral reset after leave, CrowdCue single-green persistent selection and Big Ten blue/white hover, artwork loading, and no console errors. Three placeholders remain.

Morse Rhythm Generator v02 approved and integrated as dashboard card 06. Vintage slate/gold scanner converts letter-strip imagery into notation above a telegraph key; the metronome is removed. Artwork contains a separate padded title plaque. Hover/selection uses source slate and gold cabinet lighting. Two placeholders remain. Source evidence and exact prompts are in docs/design-ideas/morse-rhythm-card-v01.md and morse-rhythm-card-v02.md.

Bulls Draft Analysis v02 approved and integrated as ML card 07. Red/black recessed scouting case with pinned reports, muted background pipeline hints, and independent title plaque. Readout identifies Data pipeline · ML; cabinet glow uses red/ivory. One placeholder remains. Source workflow and exact prompts are preserved in docs/design-ideas/bulls-draft-card-v01.md and bulls-draft-card-v02.md.

IS 310: Culture as Data v01 approved and integrated as card 08 with lavender/sage drawer lighting. All eight current slots now have approved artwork. Project arrows use fixed grid tracks and a stable readout area. Clicking any card opens a full-viewport native dialog with enlarged artwork, Close/Escape, focus restoration, reduced-motion support and a View project link underneath. Eight local project pages provide concise source-grounded introductions and repository links. Empty drawers remain safe to navigate. Checks: syntax, public export, stationary arrow coordinates across different titles, native dialog keyboard handling, IS 310 destination navigation, mobile sizing and no console errors.
