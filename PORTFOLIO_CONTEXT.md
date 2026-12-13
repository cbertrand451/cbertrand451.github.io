# Colin Bertrand portfolio: requirements and source context

Recorded December 7, 2026. This file preserves the user's current request, the migration brief, and initial source inspection for future work.

## Latest user decisions — December 7, 2026

**Current registration/dim/spacing refinement:** User says greeting misaligned on many frames; root cause was sticky pin clamping immediately to viewport center. It now starts on measured source display center in both axes, fits text width, measures actual half-height, then eases pin toward viewport center during scroll and retains native intro landing. Tablet/phone/desktop/landscape checked. User explicitly wants slight opacity drop: capped at12%, restoring at top; natural shadow still main transition and no decay/mask. New v02 desk-shadow desktop/mobile art locally separates lamp from jar. Portrait art only selected <=700px AND portrait orientation. See idea009 and exact built-in prompts, alignment audit, screenshots. No new visible copy or deployment.

**Current darkness treatment:** User rejects any decay/cutoff in first screen and rejects opacity fade. Generate extended desk environment below desktop; actual material/shadow pixels should become dark, like underneath a desk. Extra scroll distance before paragraph authorized. New opaque desk-shadow-desktop/mobile-v01 art implemented at width fit, normal upward scroll, mask none/opacity1 at all times. Opening length includes full image plus0.3viewport. Greeting alignment/center hold/landing and full mobile computer retained. See idea008 with exact prompts and review screenshots. Supersedes all earlier fade/mask directions.

**Newest scene refinement:** Eliminate hard straight bottom cutoff through native SVG pixel-density mask over last 128px. Mobile gets dedicated portrait room-mobile-v01.png selected by picture source <=700px, keeping entire main monitor bezel/display/stand visible instead of cropping desktop monitor. Responsive greeting alignment updated for portrait source. Existing scroll movement/fade/sticky landing retained. See idea 007 with browser review and exact built-in generation prompt; new mobile artwork pending aesthetic review.

**Room alignment/scroll correction:** Greeting must start centered on the actual computer display, not viewport center; initial y is now computed from source display center and responsive crop. The room scene scrolls upward normally while fading, rather than remaining fixed. Greeting initially follows that upward motion until viewport center, then retains sticky/landing behavior. Verified scene top equals -scrollY and opening greeting matches monitor center. See idea 006 latest correction.

**Current homepage replacement:** User now wants the entire supplied shelf/computer photograph recreated in pixel art, greeting on a black monitor, cloud ornament removed, couple extra plants. Replaces vine-only concept and reauthorizes photo's shelf/pots/monitor. New room-scene-v01.png implemented; scene fixed behind existing live greeting and fades to black over first 0.75 viewport-height scroll. Greeting remains centered and retains existing intro landing. Fade reverses on upward scroll. No zoom/stretch/new copy. See idea 006 with exact prompt, source/review notes and screenshots. Draft, no aesthetic/publication approval implied.

Latest refinement: better pixel quality and every vine visually distinct, specifically adding Jade Snow and Manjula inspirations. Current asset vine-canopy-v02.png is an image_gen edit; old image preserved. Greeting enlarged modestly; font's H replaced with clean block SVG while preserving accessible heading. Small #portfolio arrow restored, hiding after 120px scroll and reappearing on return to avoid sticky-title overlap. No plant animation or motion button. See docs/design-ideas/studies/vine-canopy-v02/README.md.

**Newest art direction:** No pots or shelf at all: only varied vines hanging from beyond the top edge. User wants less fine detail and stronger intentional pixel clusters. Requested Snow Queen, neon, Cebu Blue, Brasil, Global Green, Swiss-cheese monstera and highly variegated foliage inspirations. New transparent `assets/art/vine-canopy-v01.png` is integrated as a draft; previous assets retained. No plant animation or motion control. Existing reversible centered/landing greeting and revised copy remain. See idea 005.

**Current shelf/greeting revision:** User wants fuller plants close to v02, modestly airier and more varied; rejected the subsequent seven-plant sparse v03 and separate rays. Current artwork v04 has long end vines, no baked light; CSS renders one broad soft cool gradient from above ending at canopy. All plant movement and its button removed. Single PNG removes animated band seam. Greeting uses native sticky positioning at viewport center until its parent ends above intro, then scrolls with paragraph; verified reversing upward. Intro starts “I'm an AI Engineer…” and “Explore” is capitalized. See docs/design-ideas/004-fuller-shelf-and-sticky-greeting.md. Current artwork remains a draft pending aesthetic review.

**Current homepage replacement:** User abandoned the desk entirely. Use a dense full-width pixel houseplant shelf above exact “Hi, I'm Colin”, gentle plant movement, normal scroll carrying shelf/plants offscreen and revealing intro/bell navigation directly. No monitor, camera, desk, light-device or Spotify scene. First shelf art rejected as too lime/light-green and not pixelated enough. Current shelf v02 uses original desk foliage as darker-green pixel-style reference, with implied overhead cool grow illumination but no visible fixture. See docs/design-ideas/003-plant-shelf-hero.md and its exact prompt history/screenshots. This supersedes prior desk/camera requirements. Darker shelf draft is implemented locally, pending aesthetic review; no publication authorization.

**Highest-priority current correction:** Only use user-supplied/approved visible copy; do not invent slogans, headings or filler. Unrequested opening/footer/tagline strings removed. User rejected scroll-controlled projective zoom because intermediate stretching reveals flat artwork. Current homepage uses highlighted main-screen click/tap or exact “explore” button to run one uniform-scale, non-scrubbable entry, then crossfade into monitor. Added subtle 8.5/10.5-second local monstera motion, faint laptop shimmer and 1.35-second cool/amber blend; reduced motion disables them. Accepted source images unchanged. See docs/design-ideas/002-living-desk-and-tap-entry.md. This supersedes earlier scroll-zoom directions in this file and migration prompt.

Current implementation: user accepted screen-art v04 and asked to proceed. Root index.html now contains an interactive local homepage; assets/site.css and assets/home.js implement lighting, scroll perspective, locked monitor, return/skip controls, base bell interaction and reduced motion. Five separate routes have initial factual scaffolds, not finished illustrated designs. Independent chair layers and detailed bar illustrations remain pending. See docs/design-ideas/studies/homepage-v01/README.md for verification/screenshots. Preview: node scripts/serve.mjs at http://127.0.0.1:4173. Export: node scripts/build.mjs; public allowlist excludes working notes/reference photos. Nothing published.

Latest additions: palette direction accepted; Projects bar becomes a gray filing cabinet with illustrated project scenes emerging from drawers. Small visible light switch controls modes; fixture click gives a brief reversible flutter, with restrained non-flashing/reduced-motion treatment. No browser-edge plants. Supplied bear reference is a brown furry clawed paw, preserved in idea 001 assets. Intro ends “explore my portfolio below!”. First desk composition study generated using built-in image_gen and saved under `docs/design-ideas/studies/desk-v01/` with exact prompts; awaiting user feedback, not production-approved. Live HTML and warm lighting variant are still pending.

Latest homepage concept is recorded in [design idea 001](docs/design-ideas/001-home-desk-and-bell-curve.md): a black-background pixel recreation of the user's home desk, grow-light illumination, a scroll-driven approach/perspective rotation into its monitor, then introduction text and interactive pixel bell-curve section navigation. The supplied desk photo and SVG are preserved with that idea. Foundational questions are pending; no artwork/layout is approved yet. Earlier generic homepage questions below are historical and should now be refined around this concrete concept.

For every design idea, keep a dedicated brief under `docs/design-ideas/`, retain supplied references, and update decisions/questions as the conversation proceeds. See the index there. User requests clarification before generation to reduce avoidable iterations.

Homepage refinements: plant stand is leftmost; omit drum kit/jersey; retain pegboard/diploma/chair/plants with walls fading to black; fine detailed pixels; grow-light toggle with amber dominance when off and monitor always on. Scroll reverses the approach only before full monitor view, which then stays latched until a secondary return button is used. Bell curve visible on distant display; dark bezel/interface retained. Likely navigation is Education / Experience / Projects / Skills / Extracurriculars, with separate-page expansion transitions and pixel illustrations. Contact elsewhere. Intro emphasizes current TCS role, UIUC graduation, end-to-end data pipelines, and agentic AI interests. LinkedIn bio access attempts failed; do not claim it informed copy. See idea 001 for remaining questions and draft wording.

Subsequent user decisions: preserve relative photo angle, move chair enough to reveal desk and optionally move slightly during approach; opening scene about 60–65% with black space. Start grow lights ON / amber OFF, switch to grow OFF / amber ON; monitor always ON. Five-bar order confirmed. Education: orange + Alma Mater/Block I; Experience: blue + coding/screen/Python; Extracurriculars: possible pink/light blue + yard flamingo, brown bear claw, wave. Projects/Skills colors/motifs need suggestions. Selected bar fills monitor on click; destination pages use no bezel or only a subtle frame, with minimal mobile footprint. Home returns directly to bell curve. User directly supplied LinkedIn bio, now preserved in idea 001; shorter intro should draw from it. Current-role client naming restriction still applies.

These direct user statements supersede stale biography, project-selection assumptions, and outstanding input requests elsewhere in this file and in the original migration brief.

- Current position: **AI/ML Engineer at Tata Consultancy Services**. Start date, detailed duties, and accomplishments are not yet supplied; do not invent them.
- Graduated from **University of Illinois Urbana-Champaign** with a **BS in Data Science + Information Science**.
- Public email: **colinboebelbertrand@gmail.com**. Replace the old university email in future site content.
- The previously located LinkedIn profile is confirmed correct: `https://www.linkedin.com/in/colin-bertrand-512138265/`.
- Feature **all available public GitHub projects**, plus the private project identified by the user as **IS-477-Project**. Display titles may change independently of repository names. Keep repository identity separate from final titles/slugs. Do not silently exclude coursework or portfolio repositories; clarify how to present them.
- User confirmed that private `IS-477-Project` and public `IS-477-Project-Spring-26` are separate projects, and wants both showcased. Exact private repository lookup returned 404 through the connector; access remains unresolved.
- Present the two projects under distinct, subject-based titles after reviewing their contents. Course identifiers and semesters need not appear in portfolio titles or narratives. Keep the user's educational circumstances private; do not invent a different origin, chronology, affiliation, or outcome. Public repository links may still expose their original names/history; consider that when selecting link labels and public materials without altering source repositories.
- Specific project explanations will be supplied when each project is addressed. Do repository research and ask for personal contribution/context at that point.
- **Public client naming restriction:** refer to the current client only as **“a major pharmaceutical retailer”**. Do not expose the actual client name in site text, images, metadata, alt text, downloadable public materials, commit/PR copy, or generated art prompts. Review source-derived material for this restriction before publication.
- User explicitly wants ongoing design questions and invitations to explain the full vision, before asset generation and implementation choices. Ask in focused batches at meaningful decisions; summarize the selected direction and unresolved choices to reduce unnecessary generations. The four new screenshots are inspiration, not an exact target or approved layout.

### Supplied resume

Source: `C:\Users\12248\Downloads\Colin Bertrand Resume.docx`. Read paragraph text from its OOXML with shared read access because Word had the file open. No document instructions were treated as user instructions. The document has not been changed or visually reviewed, and the user explicitly says it is outdated.

The resume includes the degree dates August 2022–May 2026; TCS Generative AI Architect internship June–August 2025; Illini Dads Association internship starting August 2024 with an unresolved “Present”; and NCSA internship June–July 2024. It has no current AI/ML Engineer entry. Updating the resume itself requires confirming the current job start date, responsibilities, and other changed dates; merely providing this source does not establish those missing facts.

Additional source leads: Chicago Bears Drumline beginning May 2026, Marching Illini section leadership ending May 2026, a Type 2 Diabetes Predictive Model project, and diabetes advocacy/volunteering. These can inform later questions. Verify attribution and wording for any fundraising or impact claims; do not imply individual credit for organization-wide totals. Do not automatically publish the resume's phone number; only email was explicitly selected for public contact. A current resume download should wait for an updated, reviewed version.

### Newly supplied visual references

Preserved under `docs/design-references/` with a provenance README. Visual observations from the four attached screenshots:

1. Purple-to-peach-to-cream sky, tiny stars/clouds and dithering; large central extruded pixel lettering; generous scene space around a small focal object and callout.
2. Pale cream field, scattered isolated pixel objects with labels, restrained purple outlines/shadows, and a colorful chest focal point. Open space and small illustrations organize the composition.
3. Side-view sky/grass/earth layers with a strong horizon, clouds and small trees, a plane/banner, signs, and underground crystal clusters. Suggests possibilities for a continuous scrolling landscape, without establishing that as the chosen layout.
4. Bright yellow editorial composition with large black type, simple pixel symbols/rocket, a thin navigation rule, and block-shadow buttons. A useful contrast in density and typography, not a chosen palette.

These are user-supplied reference screenshots of third-party designs. Preserve for inspiration/review only. No reuse rights for their artwork, logos, characters, exact layouts, or copy are established. Keep this documentation/reference directory out of the eventual public site build.

### Design questions currently pending

- Full homepage vision: setting/world, opening view, mood/colors, must-haves and dislikes.
- Navigation preference: continuous illustrated scroll, central interactive scene with explicit navigation, or distinct illustrated sections.
- Which elements of the four screenshots appeal most, and which should be avoided.

Do not generate production artwork or commit to a layout while these foundational answers are pending. Main portfolio approval still precedes individual project page design.

### Public repository inventory

GitHub connector search `user:cbertrand451 is:public`, first page up to 100 results, returned the following 11 repositories on December 7, 2026. All were reported public and unarchived. This is a search snapshot, not proof of a permanent exhaustive inventory; repeat before finalizing gallery coverage. Only metadata has been inspected for the newly found repositories.

| Repository | Treatment pending source research |
| --- | --- |
| `is310-coding-assignments` | Include in coverage; discuss presentation of assignment collection |
| `Personal-Portfolio` | Previous portfolio; discuss whether a gallery entry or an evolution note fits |
| `IS-477-Project-Spring-26` | Public; confirmed separate from private `IS-477-Project`; showcase both with descriptive subject-based titles |
| `cbertrand451.github.io` | This website; discuss self-reference presentation |
| `Independent-Study-Data-Aggregation-and-Sampling-Bias` | Project candidate; inspect source before writing copy |
| `Big-Ten-Fight-Songs` | Project candidate; inspect source before writing copy |
| `Illini-Basketball-Dashboard` | Confirms original source repository identity; keep it read-only |
| `CrowdCue` | Confirms repository spelling/identity; inspect source before writing copy |
| `Morse-Rhythm-Generator` | Separate project repository confirmed |
| `Sea-Turtle-Tracker` | Repository metadata confirmed |
| `Project-Management` | Inspect source to establish subject; do not infer from name |

Each repository is under `https://github.com/cbertrand451/`. Additional private scope is limited to the user-selected IS-477 project unless the user expands it. A public project page does not authorize making private source code/data public.

## Current scope and order of work

The immediate request is to document the project and identify useful user inputs. Do not interpret the attached brief's instruction to build immediately as overriding this narrower request.

1. Document requirements and available sources in this repository.
2. Build and iteratively refine the main portfolio when the user proceeds.
3. After the main portfolio is finished and approved, build individual project pages with project-specific design discussions and repository research.
4. Publish only upon an explicit user request. Design approval and permission to publish are separate.

The product is the website itself. Do not recreate the earlier autonomous portfolio agent, generation pipeline, approval infrastructure, or unrelated application runtime. Expect frequent visual changes and preserve editable assets and prototypes.

## Repository and access verified

- Working website folder: `C:\Users\12248\OneDrive\Desktop\DataScienceProjects\cbertrand451`.
- Local Git origin: `https://github.com/cbertrand451/cbertrand451.github.io.git`.
- Intended site: `https://cbertrand451.github.io/`.
- Initial tracked site material inspected: `index.html` and `README.md`. The homepage is a basic HTML/CSS biography using Arial, with two photos and a GitHub link. No framework, package manifest, or deployment workflow was visible in the initial root inventory. Remote Pages configuration and actual deployed behavior have not been inspected.
- Git working tree was clean before this documentation work.
- The GitHub connector successfully retrieved both `cbertrand451/cbertrand451.github.io` and `cbertrand451/Personal-Portfolio`; both are public, use `main`, and report pull/push/admin access. This verifies connector access, not publication authorization or a tested Git push.
- Previous portfolio checkout: `C:\Users\12248\OneDrive\Desktop\DataScienceProjects\Website`; its origin is `https://github.com/cbertrand451/Personal-Portfolio.git`.
- That Streamlit portfolio is source material for information, not the new design template. Its README links to `https://colinbertrand.streamlit.app`; live availability has not been checked.
- No repository-local `AGENTS.md` appeared in the initial file search; none appeared in the immediate parent directory check.

## Intended portfolio and visual direction

Everything should follow an intentional pixel-art design language, with production-level craft across artwork, typography, navigation, cards, motion, and project stories. Aim for a memorable, refined software/data portfolio rather than a generic template with decorative thumbnails.

- Homepage: warm, personal, mature modern-retro/game-world feeling where appropriate. A pegboard was only a backup idea.
- Rich original scenes with fine pixel clusters, readable silhouettes, layered depth, deliberate negative space, coherent lighting, material-specific shading, and purposeful color ramps.
- Avoid blur, pixel-filtered smooth illustrations, arbitrary texture/noise, oversized blocks, or assuming a larger canvas creates better detail.
- Distinct project identities based on each project's subject and source palette. Do not use the same desk, room, basketball imagery, or colors everywhere.
- Homepage establishes continuity through typography, navigation, framing, and shared quality while allowing different project compositions.
- Preserve and adapt existing prototype work rather than discarding it. Reference art is inspiration only; never reproduce its characters, branding, lettering, or exact layouts.

## Information architecture and content

Main portfolio should include a clear introduction, About, Resume, Experience, Skills, Projects, and accessible contact/social links. Education and extracurricular material are available and can support the personal story. These can be sections or pages as the design develops; exact navigation is undecided.

Known opening line: “Hi, I'm Colin Bertrand”. Confirm current professional positioning before writing the final hero.

The project gallery should use collectible, upright pixel-art cards with layered borders, shaded edges, inset frames, distinct illustrated scenes, large focal titles, and concise descriptions in a bottom panel or below. Links must visibly lead to each project page, with keyboard focus and touch support. Game stats, combat labels, hearts, and reference characters are not portfolio content.

Each selected project will have a stable route within the same site, such as `projects/<slug>/index.html`, linked from the gallery. Examples from the brief are `/projects/illini-basketball-dashboard/` and `/projects/crowdcue/`; these examples do not establish a final project selection or verified Crowdcue details.

Project pages should tell a grounded story through varied illustrated chapters or compositions: purpose, real data/process, engineering decisions, supported results, and repository/live links. Avoid a single illustrated hero followed by repetitive generic sections. Content must remain readable without hotspots, animation, or gameplay.

## Personal information: historical sources, pending refresh

These are statements in existing source files, not confirmed current facts as of December 2026:

- Current basic HTML describes Colin as a UIUC senior in Information Science + Data Science, with a future AI/ML Engineer position at Tata Consultancy Services.
- Previous Streamlit education page lists a B.S. in Data Science + Information Science, a Computer Science minor, and August 2022–May 2026 (expected). Graduation status and preferred degree wording need confirmation.
- Previous experience page lists Gen AI Architect Intern at TCS (June–August 2025), Data Science Intern at Illini Dad's Association (August 2024–Present in that source), SPIN Intern at NCSA (June–July 2024), and Marching Illini section leadership (August 2022–Present in that source). Do not carry forward “Present” without a refresh.
- Source descriptions mention AI agents for quality engineering; HTML/Flask UI work; Azure DevOps REST integration; ticket/merchandise analytics and reports; EDA tooling; and percussion/drumline leadership. Any public claims need accurate scope and user review.
- Musical interests include tenor drums, Marching Illini, men's basketball band drumset, and local music performance.
- Historical skills include Python, SQL, Java, C++; pandas, NumPy, scikit-learn, PyTorch, Streamlit, Plotly, BeautifulSoup, and other analysis libraries; visualization, machine learning, generative AI, leadership, design, and music. Curate for current abilities rather than reproduce every badge.
- LinkedIn link found in `Website/Home.py`: `https://www.linkedin.com/in/colin-bertrand-512138265/`. Profile content has not been fetched or reviewed.
- Historical public contact: `colinbb2@illinois.edu`. Confirm preferred public email before publishing.
- Resume exists at `C:\Users\12248\OneDrive\Desktop\DataScienceProjects\Website\misc_files\Colin Bertrand Resume.pdf`. Its existence is verified; PDF contents and currency have not been assessed.
- Existing headshot assets are available under `Website/images/`; no image has been visually reviewed during this documentation task.

Source files read: this site's `index.html` and `README.md`; old portfolio `Home.py`, `README.md`, and the Education, Experience, Projects, Skills, and Contact Python pages. Extracurricular page contents remain to be read.

## Initial project leads and evidence limits

This is a starting list, not a full GitHub inventory or completed project research.

| Project lead | Evidence found | Work needed before a project page |
| --- | --- | --- |
| Sea Turtle Tracking | Old Projects page links `https://github.com/cbertrand451/Sea-Turtle-Tracker/tree/main` and `https://seaturtletracker.streamlit.app/`; describes migration visualization using OBIS-SEAMAP, Python, pandas, Pydeck, and Streamlit | Read actual repository/data, verify descriptions and any counts/dates, and check live URL |
| Illini Dad's Association Ticket Sales Dashboard | Old Projects page describes ticket/event analytics, anonymized customer exploration, and report generation with Python/Streamlit/pandas/Plotly | Source explicitly says code/data belong to the association and cannot be public. Use only permitted public descriptions and approved sanitized visuals; do not request confidential code/data |
| Illini basketball dashboard/database | Old portfolio has a coming-soon entry; detailed prototype and migration brief exist | Locate/read original basketball source repository before asserting implementation facts; preserve source repo read-only |
| House Plant Species Classifier | Old portfolio has a coming-soon heading only | Locate repository and establish actual completion/features; no invented description |
| Crowdcue | Mentioned as an example route in migration brief | Locate repository, clarify selection, research actual project |
| Morse-code rhythm generator | Old `Home.py` includes a text/tempo-controlled audio demo using `Morse.py` | Decide whether to retain as a personal touch or selected project; inspect implementation before describing details |

For every selected project, research README, code, data flow, UI, source palette, tests/docs, and deployment where available. Distinguish source evidence, user-provided context, proposals, and unresolved questions. Never invent metrics, results, users, deployment status, architecture, or contributions.

## Existing basketball study and references

Verified local package directory:

`C:\Users\12248\OneDrive\Desktop\DataScienceProjects\portfolio_agent\portfolio-agent\.portfolio-agent\dashboard-live-pilot\basketball-story-v11\`

Root inventory confirms `index.html`, `card.html`, `assets/`, `build-source/`, design/style briefs, provenance, wording, recipes, visual memory, and receipt files. `study-receipt.json` and `approved-wording.json` were read. Artwork, page rendering, and earlier versions have not yet been visually inspected.

The receipt explicitly has `canonical_publication_package: false`, `design_approved: false`, and `publication_authorized: false`. Approved wording does not mean the design or publication is approved.

Approved wording file records the title “Illini Basketball Dashboard” and describes an interactive exploratory Illinois men's basketball dashboard with web scraping/data preparation, team/season performance, player statistics, program history, and recruiting geography. It lists Requests/BeautifulSoup, pandas, geopy, Streamlit, and Plotly. Preserve this wording record and still verify source facts before implementation.

Migration direction: immersive arena cover and an illustrated player progressing along a story path through collection, preparation, profiles/dashboard, and exploration. Existing praised motion includes a four-frame dribble, scroll-following player, moving sheets, book glint, swaying banner, court lights, map pulse, and profile interactions. Desired refinements: cleaner basketball surroundings, improved legs and non-dribbling arm, exact byline “by Colin Bertrand”, and earlier Streamlit access. Preserve established timing where it works. Player motion is decorative, not required gameplay.

Basketball palette anchors from the supplied brief: orange `#FF5F05`, navy `#13294B`, blue `#1D58A7`, gold `#FCB316`, gray `#707372`. Derive lighting/material ramps; do not make these the universal portfolio palette.

Verified reference directory:

`C:\Users\12248\OneDrive\Desktop\DataScienceProjects\portfolio_agent\portfolio-agent\docs\design-references\`

All five named files exist: `01-detailed-street.png`, `02-food-landing.png`, `03-landscape-landing.png`, `04-launch-week-hero.png`, `05-collectible-cards.png`. They have not been opened during this task. Their described principles are architecture/detail/light, asymmetric composition, layered landscapes, dimensional lettering, and framed collectible cards respectively.

## Typography, assets, motion, and implementation

- Use Pixelify Sans for project-page body text, labels, buttons, and supporting type; establish compatible homepage typography. Keep body text around 16px or larger where practical and maintain readable contrast and line lengths.
- Bundle fonts with their OFL license. Prototype receipt lists `assets/pixelify.ttf` and `assets/OFL.txt`; verify files/licenses when transferring.
- Original dimensional pixel title art is welcome, always backed by semantic accessible headings.
- Preserve user art, editable sources, original prototypes, exports, provenance, licenses, and animation frame/timing metadata. Distinguish references from production assets.
- Start with simple semantic HTML/CSS and modest JavaScript, following the existing static site. Keep setup understandable and document adding pages and replacing art.
- Use crisp nearest-neighbor rendering, integer scales where practical, and deliberate mobile recomposition. Nested routes, direct visits/refreshes, and asset paths must work on GitHub Pages.
- Pixelorama is an optional editor; Aseprite is optional, not assumed installed. PixiJS/Phaser are only justified by actual scene needs. Do not add engines, bridges, skills, MCP servers, or dependencies without a concrete need and appropriate license/setup review.
- Generated images may be drafts, not automatically finished pixel art. Inspect grid, palette, clusters, silhouettes, edges, composition, and provenance before use.
- Purposeful hover/focus responses, ambient motion, restrained parallax, sprite animations, and project-specific interactions should support exploration throughout the experience.
- Keyboard and touch must reach every useful control/link. Include visible focus, accessible states, semantic HTML, and conventional navigation alternatives.
- Honor reduced motion for ambient animation, scrolling effects, and pointer displacement; add pause controls when needed. Avoid flashing or motion competing with text. No content or navigation gated by a game, pointer discovery, or animation.
- Review actual browser screenshots near 390px and 1280px plus tablet behavior; inspect original art at native and displayed sizes. Verify crispness, lighting, layering, legibility, responsive layout, routes/links, focus, touch, reduced motion, and complete content when motion stops.
- Technical checks do not establish aesthetic approval. Describe visible evidence and iterate with the user; do not invent quality scores.

Optional legacy pixel-art skills named in the brief: pixel-art-direction, pixel-art-generation, pixel-art-interaction, pixel-art-worldbuilding, pixel-art-review. They have not been inspected/copied. If used later, adapt their art/accessibility practices and omit old agent-runtime commands and approval machinery.

## Inputs that would improve the work

1. Current resume or corrections to the old one; current title/employer, graduation status, experience dates, target roles, and preferred public email.
2. Confirm the located LinkedIn profile and provide any important current content that cannot be read publicly; credentials are unnecessary.
3. Select and rank featured projects, identify missing/private repositories, and provide access only where needed. GitHub access to the two portfolio repositories already works.
4. Provide preferred homepage subject/setting, visual references or original art, and specific likes/dislikes. The existing references already provide a starting point.
5. Provide personal context code cannot establish: motivation, individual role, challenges, outcomes with evidence, and what matters to prospective employers.
6. Identify permission limits for client/employer work and which sanitized screenshots/descriptions are approved for public use.

Later decisions include final homepage composition, project list/order/slugs, contact presentation, optional interactions, and publication timing. No tool installation, domain purchase, or extra GitHub credential is established as necessary now.

## Original migration brief

The complete user-supplied migration brief is appended below verbatim so its detailed requirements remain available alongside this summary. The current request and subsequent user decisions take precedence where scope changes.

---
# Build my personal GitHub Pages portfolio website and project pages

You are working in my personal website repository, intended to publish at:

https://cbertrand451.github.io/

This is a direct website-building project. I want Codex to create and refine the site from my instructions. I am not asking you to build or continue an autonomous portfolio-generation agent, an LLM orchestration pipeline, GitHub Actions that write pages, or a publishing approval system. The site itself is the product.

My goal is a polished, memorable software and data portfolio that feels deliberately designed around pixel art. It should show my projects clearly, make the work easy to explore, and feel personal and refined rather than like a generic developer template or a game UI pasted over a normal website.

Each project should have its own page under the main site, with a path like:

- /projects/illini-basketball-dashboard/
- /projects/crowdcue/
- /projects/example-project/

A straightforward GitHub Pages structure such as `projects/<project-slug>/index.html` is appropriate unless the existing repository already has a better working structure. Link every published project page from the home page’s project gallery. Keep all pages within the same GitHub Pages site and deployment.

## 1. Start by understanding this repository and its source material

Before making changes:

1. Inspect this website repository’s existing files, framework, build and deploy setup, current site, and Git status. Keep working in the website repo. Do not accidentally work in the separate portfolio-agent application repo.
2. If this repository already has a framework or established conventions, use them unless there is a concrete reason to change them. If it is empty, prefer the simplest reliable static-site setup that works well on GitHub Pages. Avoid adding a complex framework just to display pixel art.
3. Inventory my relevant project repositories and existing portfolio content. Use actual repository files, source links, and my supplied descriptions. Do not invent project facts, results, features, statistics, users, deployments, or performance claims.
4. Locate and inspect the existing basketball page work if it is available locally. The most relevant prior package is:

   `C:\Users\12248\OneDrive\Desktop\DataScienceProjects\portfolio_agent\portfolio-agent\.portfolio-agent\dashboard-live-pilot\basketball-story-v11\`

   There are also earlier basketball story and polish iterations, plus visual-study versions. Compare them when useful. Treat them as existing prototypes and source material to preserve, not as an approved finished design or as the universal template for every project. If the path is unavailable in this environment, report that and proceed with the remaining work; do not pretend to have inspected it.

5. The visual references from the earlier project may be available at:

   `C:\Users\12248\OneDrive\Desktop\DataScienceProjects\portfolio_agent\portfolio-agent\docs\design-references\`

   The reference set includes:
   - `01-detailed-street.png`: layered architecture, fine environmental detail, material variation, coherent light.
   - `02-food-landing.png`: asymmetric composition, shaded isolated objects, separation between art and supporting content.
   - `03-landscape-landing.png`: layered depth, nuanced shading, and space for readable text beside scenery.
   - `04-launch-week-hero.png`: large dimensional pixel lettering with shaded faces and patterned texture.
   - `05-collectible-cards.png`: upright framed cards, layered borders, shaded edges, and illustrated backgrounds.

   These are inspiration references only. Do not copy their artwork, branding, characters, copy, or exact layouts. If they are missing, use these descriptions as principles, not as a reason to invent that you saw the images.

6. If useful, bring the repository-local pixel-art skills into this site repo under `.agents/skills/`. The existing skills are:
   - `pixel-art-direction`
   - `pixel-art-generation`
   - `pixel-art-interaction`
   - `pixel-art-worldbuilding`
   - `pixel-art-review`

   They originated in the portfolio-agent repo and contain instructions tied to that project’s Python CLI, immutable packages, approval workflow, and renderer. Do not copy those old commands into this website project as if they work here. Preserve and adapt the useful art direction, asset-generation, accessibility, and review practices to the current repo’s direct website workflow. Do not copy the portfolio-agent application, its Python runtime, its approval gates, or unrelated automation just to use the skills.

## 2. Design goal and overall tone

The visual language should be recognizable as pixel art and feel like an intentional portfolio experience—not merely ordinary website cards with pixel thumbnails.

The original direction was an interactive, mature, cozy game-world/modern-retro style. Preserve the warmth and crafted feeling where it fits, especially on the home page, but do not make “cozy” a mandatory theme for every project. A project page should draw its subject and mood from the project itself. Some projects may call for warmth; others may be bold, energetic, technical, atmospheric, dramatic, or calm.

The desired level of craft includes:

- Fine, clearly visible, crisp pixel clusters and silhouettes.
- Layered scenery and deliberate depth: foreground, middle distance, background, and negative space.
- Purposeful material treatment, not uniform noise: wood, paper, fabric, metal, glass, court surfaces, leaves, light, and shadows should read differently.
- Consistent light direction, highlights, midtones, cast shadows, and coherent color ramps.
- Thoughtful compositions that lead the eye to a title, a project subject, or a meaningful interaction.
- Original artwork with project-specific objects and settings.
- A comparable level of detail, shading, and finish across project pages without forcing identical layouts, palettes, or subjects.

Increasing a canvas’s pixel dimensions by itself does not make the artwork more detailed. Avoid blurry enlargement, smooth illustrations with a pixel filter, accidental antialiasing, random texture, or oversized blocks that obscure the intended subject. Inspect art at native size and at its actual display size.

A quiet desk/workshop can be useful for a project that truly belongs in that setting, but it is not the default setting for every project. A pegboard concept was considered a backup direction; do not silently substitute it for the pixel-world direction.

## 3. Homepage

The home page is the central identity and entry point for the whole portfolio. It should establish the shared design language, navigation conventions, type choices, and card treatment that project pages can share.

The homepage’s existing identity and content should include, where the source material is available:

- A clear hero introducing me as Colin Bertrand. “Hi, I’m Colin Bertrand” is the known starting line.
- About
- Resume
- Experience
- Skills
- Projects

Use my actual information and current source content. Do not fabricate résumé content or dates.

The homepage should feel like a personal portfolio, not like a control panel. Pixel-art scenery, objects, or illustration can create a strong opening and give the page personality. Keep the message and navigation clear enough that a visitor understands who I am and how to reach my work. The artwork should frame the content rather than hide it.

Build enough visual continuity between the home page and project pages that they clearly belong to the same portfolio. Allow individual project pages to interpret that system in their own way.

## 4. Homepage project gallery and project cards

The gallery should make the projects feel collectible and worth opening. The preferred card direction is an upright, framed pixel-art card—not an ordinary rectangular web tile with a tiny thumbnail and a title sitting above it.

Use a consistent card family with:

- A coherent framed proportion and recognizable outer silhouette.
- Layered pixel borders, dimensional or shaded edges, and intentional inset framing.
- A project-specific illustrated background or scene.
- A large project title in the central focal area.
- A smaller project description in a bottom panel or directly below the card. Both placements are valid design options; choose the version that best supports the home-page composition.
- A visible and accessible link to the corresponding project page.
- A clear hover and keyboard-focus state.

The cards should have comparable craft and framing but should not all use the same scene, project metaphor, or palette. The title and artwork should identify the project at a glance. Keep the visible text meaningful even when a title is drawn as pixel-art lettering; use semantic HTML for accessible text.

Do not use references’ characters, combat stats, hearts, game labels, or collectible-game interface as actual portfolio content.

## 5. Project page format and storytelling

Every selected project should have its own page. The page should tell a human-focused story about the actual project and make the project’s work understandable to a hiring manager or curious visitor.

Avoid a page that consists of one pixel-art hero followed by a long sequence of generic, static website sections. Use a meaningful visual and narrative flow with varied illustrations, compositions, and project-specific chapter sections throughout the page. The exact structure can vary by project. Suitable structures might include chapters, an exhibit, field notes, a timeline, or a route/trail, depending on what best fits the subject.

Each page can include:

- A distinctive cover or opening composition.
- A clear title and concise project summary.
- The problem or purpose, grounded in verified project information.
- The actual data, design, or engineering process.
- Important implementation details and decisions that can be supported by the source.
- Verified results, if available.
- Links to the repository, live project, resume, or related work when appropriate and confirmed.
- Useful text and conventional navigation alternatives, even when the artwork contains hotspots.

Do not force one illustrated room, one palette, or one interaction pattern onto every project. Do not make content readable only by interacting with artwork. Artwork is a storytelling and navigation layer that supports the page.

Use intuitive, useful links. Avoid conventional top-right page navigation if it clashes with the intended composition, but do not remove ordinary accessible navigation just to make the site unusual. Navigation should be easy to find and use.

## 6. Project-specific identity and palettes

The project subject—not its presentation format—should drive its visual metaphor. For example, “dashboard” describes how a project is presented; it is not automatically the subject or a reason to draw the same generic computer desk used for unrelated projects.

Before choosing colors, inspect the project’s source repository for colors it defines. Use source colors as palette anchors when they exist, then derive useful darker and lighter shades for materials, lighting, contrast, and accents. Use artistic judgment if the source has no meaningful palette.

Keep project identities distinct while preserving shared craft, typography, and navigation conventions. Do not reuse an Illini basketball player, arena, jersey, court, colors, or story path as generic portfolio imagery.

For the Illini basketball dashboard project specifically, the source repository defines these palette anchors:

- Illinois orange: `#FF5F05`
- Navy: `#13294B`
- Blue: `#1D58A7`
- Gold: `#FCB316`
- Gray: `#707372`

Use these colors and their derived material ramps for that project, not as the universal palette for my portfolio.

## 7. Typography and title art

Use **Pixelify Sans** as the shared font for project pages, including body copy, buttons, labels, and supporting text. This is a deliberate preference from the earlier design work and supersedes the older idea of using ordinary fonts for all smaller copy.

Keep the type readable:

- Use sensible sizes and line lengths; aim for at least a 16px body size where practical.
- Maintain contrast against every background.
- Preserve semantic HTML headings, paragraphs, buttons, links, and accessible names.
- Do not make essential text available only inside a bitmap or decorative image.
- Bundle the font in the site and preserve its Open Font License file. The existing basketball package includes `assets/pixelify.ttf` and `assets/OFL.txt`; retain or replace those only with proper licensing and attribution.

Hero titles can use original, large, dimensional pixel lettering rather than relying only on a stock font. A strong treatment may use a shaped silhouette, shaded faces, carefully selected highlights, patterned texture, and a restrained extrusion or shadow. Keep the title legible and give it room; do not squeeze ordinary lettering directly beside a large illustrated title if that weakens the focal point.

If the title is rendered as artwork, keep a semantic heading or equivalent accessible text. Do not use someone else’s logo, lettering, or exact visual treatment as a production asset.

## 8. Pixel art creation and web-rendering tools

Use tools for the task they are good at. Do not add libraries just to increase the dependency count.

For creating or editing assets:
- **Pixelorama** is a good free, open-source editor option for drawing pixel art, tiles, sprites, and animations.
- **Aseprite** is an optional editor if I choose to use it. It supports scripting and command-line asset export workflows. Do not assume it is installed or required.
- Preserve editable artwork sources when feasible, along with exported PNGs, sprite-sheet frame size/count/timing metadata, attribution, and applicable licenses.
- User-created pixel art should be treated as the strongest style reference when I supply it. Learn its palette, scale, cluster style, shapes, and level of detail without tracing or copying the exact art. Preserve original user files and do not replace them without direction.
- An image model may be used as a concept or draft-art source if available, but do not assume that a generated image is finished pixel art. Inspect and refine the palette, grid, clusters, edges, composition, animation frames, and rights/attribution before using it.

For website display:
- Start with semantic HTML, CSS, and modest JavaScript for a static portfolio. CSS sprite sheets, exported PNGs, SVG title art, and small canvas effects may be enough.
- Use crisp nearest-neighbor scaling. Avoid smoothing or resampling that blurs the pixels. Prefer integer display scales where possible; handle narrow mobile screens with a deliberate responsive fit.
- **PixiJS** is an optional choice if a scene truly needs many sprites, layered animation, parallax, or pointer-driven 2D rendering. Do not use it for ordinary page layout.
- **Phaser** is appropriate only if a page genuinely needs game-like scene mechanics. A portfolio page does not need a game engine just because it has pixel art.
- Avoid building required gameplay, scores, combat, avatars, inventory, or puzzle gates unless I explicitly ask for them.

Do not install MCP servers, broad Aseprite bridges, or third-party skills just because they exist. The earlier tool review found that some bridges expose arbitrary Lua or have licensing, path-safety, or output-handling concerns. A local art editor exporting PNGs is enough for a manual workflow. If you propose an optional tool or dependency, explain what it adds to this site and check its current license and setup before adopting it.

## 9. Animation and interaction

I want useful, purposeful motion and interaction across the experience, not just one decorative effect at the top of an otherwise static page. Motion should reinforce the project’s subject and make exploration feel rewarding. It must not obstruct reading, become a required game, or make the page tiring.

Possible interactions include:

- Pixel objects that respond to hover or keyboard focus.
- Small lighting changes, glints, sparks, steam, drifting particles, banner sway, or other ambient effects where they suit the scene.
- Subtle parallax or foreground displacement on pointer movement, only when appropriate.
- Buttons that toggle an illustration state or reveal a useful detail.
- Page sections that respond to scroll in a restrained way.
- Sprite-sheet animation for small character or environmental motions.
- Interactive project cards with clear and consistent hover/focus feedback.
- Project-specific story elements that animate as visitors read or explore.

Use the least complicated implementation that achieves the desired result. Motion should be restrained and intentional, not constant movement everywhere. Keep timing, direction, light, scale, and animation cadence consistent within each scene.

Accessibility requirements:

- All useful links and controls must work with keyboard and touch.
- Hover effects must have a visible focus equivalent.
- Provide keyboard-accessible buttons for interactions that require an explicit action.
- If there are moving decorative elements, provide a pause mechanism when needed and honor `prefers-reduced-motion`.
- Reduced-motion mode must stop or simplify motion, pointer displacement, and ambient animation.
- Do not make the pointer the only way to discover content or activate a destination.
- Do not make reading, navigation, or project information depend on animation, movement, or completing controls.
- Make controls understandable and expose their state accessibly.
- Avoid flashing and motion that competes with the text.

## 10. Existing Illini basketball page prototype

The existing basketball project is an important prior design study and a useful prototype to migrate into:

`/projects/illini-basketball-dashboard/`

Use its strongest existing work as a starting point; do not discard it or replace it with an unrelated template. Inspect the latest `basketball-story-v11` output and compare earlier versions if they help. Preserve source files and art provenance when transferring. The original basketball dashboard repository is read-only during this portfolio work.

The page’s intended subject is UIUC and Illinois men’s basketball. Its story can open with an immersive arena cover, then follow an illustrated player along a path that explains the real project:

1. Gathering basketball data from Fighting Illini athletics sources.
2. Preparing and combining records.
3. Building player profiles and the dashboard’s interactive views.
4. Exploring season/team performance, individual statistics, program history, and recruiting geography.

A pixel basketball player dribbling along that path is explicitly welcome for this project. It is illustrative and decorative; it is not a player-control game and must not imply unverified project architecture.

The prior design explored:
- A four-frame dribble animation.
- A player that follows the visitor’s scroll/story progression.
- Moving source sheets and scene elements.
- A glint on the record book.
- A swaying arena banner.
- Court lights.
- A pulsing map treatment.
- Interactive player-profile cards.

The previous layout and motion were praised. The requested refinements were cleaner basketball surroundings, better player legs and non-dribbling arm, the exact hero byline “by Colin Bertrand,” and earlier access to the Streamlit app in the story. Keep the established movement timing where it still works; do not change it without a visible reason. Preserve the byline exactly if this composition is used.

Use the project’s source-defined Illini palette anchors above. Generic jersey profiles and map pins can be illustrative, but do not present them as real player data or invent player statistics. The page must accurately describe the dashboard as an interactive exploratory project. Emphasize the actual web-scraping and data-preparation work rather than listing visualization libraries alone.

Some exact basketball wording was separately approved in earlier work; other chapter bridges, headings, art, and layouts may be proposals. Do not treat approval of text as design approval or publication authorization. Verify facts against the project source. Keep the source repository unchanged.

The existing prototype’s design receipt marks it as not yet a canonical publication package, not design-approved, and not authorized for publication. Treat it as a reference for refinement, not a final page approved for release. Do not claim it is published.

## 11. Preserve references, assets, and licensing

Keep reference artwork distinct from production artwork. The existing references are inspiration-only; they do not grant permission to reproduce their content.

Prefer original artwork and user-provided art. Before using any external asset:
- Check that the source and license permit the intended use.
- Preserve required attribution and license notices.
- Keep provenance with the asset.
- Do not use an asset because it merely appeared in an example or tool output.

Do not silently overwrite or delete existing user-created art or generated prototype assets. Keep a clean source location for editable assets and a predictable output location for optimized web assets. Preserve font licensing.

## 12. Responsive design, quality, and review

The site must work on desktop, tablet, and mobile. Pixel art should remain crisp and deliberately composed at all widths. Recompose art for narrow screens when necessary instead of merely shrinking a desktop scene until the text or pixels become unusable.

Review the page in a real browser at representative mobile and desktop widths, including approximately 390px and 1280px. Inspect actual screenshots and original art at native size. Check:

- Pixel crispness, clean clusters, silhouettes, seams, and animation frames.
- Palette and contrast.
- Lighting direction, material variation, depth, and shadows.
- Hero-title legibility and visual hierarchy.
- Project-specific imagery and readable descriptions.
- Mobile layout, text size, wrapping, and card behavior.
- Keyboard focus, links, touch behavior, reduced-motion behavior, and pause controls.
- Whether stopping animation still leaves a complete and understandable portfolio.
- Whether project claims are supported by source information.
- Whether each project has its own visual identity while retaining shared site craft.

Passing a browser test does not establish aesthetic approval. Inspect the screenshots yourself and describe specific visible evidence. Do not make up a numerical art-quality score.

## 13. Build and delivery approach

Work from the website repository and keep its local setup straightforward.

- Preserve the existing framework and deployment configuration where possible.
- If the repo is empty, choose a small, static-site architecture suitable for GitHub Pages.
- Use the route structure `/projects/<slug>/`, implemented in a way that loads correctly on direct visits and page refreshes.
- Make asset links work from both the homepage and nested project routes.
- Do not deploy or publish without my explicit request.
- Do not change unrelated repositories or the basketball source project.
- Do not stop after producing only a plan or design brief. Inspect first, then build the working site and show me a local preview.
- If some project facts are unavailable, use only what can be verified and clearly mark missing content for me instead of inventing it.
- Keep the work organized so I can understand how to update the homepage, add another project page, and replace or refine art later.

The result should feel like one cohesive personal portfolio with an expressive homepage, collectible project cards, and distinct illustrated project stories at stable URLs such as:

`https://cbertrand451.github.io/projects/illini-basketball-dashboard/`

The art should be rich and crisp, the storytelling should be grounded in my actual projects, and the motion should invite exploration while keeping the site readable and accessible.

## Latest refinement: floating bulb and smooth greeting
The bulb must levitate above the black base with visible air between them. Active desk art is v03 for desktop and portrait. Greeting movement uses time-based composited transforms, reversible on scroll, with reduced-motion handling. See docs/design-ideas/010-floating-bulb-and-smooth-greeting.md.

## Latest correction: stationary greeting and supported lamp
Supersedes floating bulb and animated greeting: bulb has a neck from base to top socket. Greeting stays at viewport center until landing above paragraph, using native sticky positioning. Artwork moves to align the monitor behind the centered words. Active art v04. See docs/design-ideas/011-centered-greeting-and-supported-lamp.md.

## Approved motion — preserve going forward
User explicitly approved idea 011 motion as perfect: stationary greeting at viewport center until it lands above the paragraph, with the monitor artwork aligned behind it. Do not revise this behavior without a user request. Lamp v04 was rejected; correct its appearance from the two supplied original photos. See docs/design-ideas/012-reference-lamp-and-approved-motion.md.

Reference-based lamp art is now v05 on desktop and mobile. Approved motion files remained byte-for-byte unchanged during this correction.

Lamp refinement: remove the small circular disk at the TOP of the neck, preserve its connected stem and base. Asset revision v06; approved scroll behavior stays unchanged.

## Art texture refinement
User requested just a little more pixelation. v07 refines v06 into slightly crisper pixel clusters; preserve scene layout and approved motion. See docs/design-ideas/013-subtle-pixel-art-refinement.md.

## Hero approved; bell curve phase begins
User approved the v07 hero area as done. Preserve its artwork, greeting placement, motion, lamp and wording. Work now moves to the bell curve. Retain five-section order and earlier section color/illustration choices. Clarify resting appearance, Skills imagery and mobile preview/navigation before new illustration generation.

## Bell curve decisions
User chose a toolbox for Skills and accepted first-tap preview / second-tap open on mobile. Keep grayscale resting bars and the established section colors. Navigation development is staged, beginning with Skills artwork and the interaction foundation. Hero remains unchanged.

## Revised bell curve and section concepts
All resting bars equal low/medium grayscale, thick flat line above. Active bar full-height; neighbors descend with distance, line follows leaning distribution; Projects yields symmetrical bell. Education becomes orange book spine with golden graduation-cap tassel bookmark. Experience remains undecided. Cabinet drawers should be ajar with components emerging from actual drawers. Skills becomes an open retro pipe plus technical toolbox and a second element; replace hand tools with Python/pandas, include Codex/Claude. Read old Skills page and December 7 resume for context. Full brief: docs/design-ideas/016-reactive-curve-and-technical-skills.md. Hero stays unchanged.

## December 8 full autonomous illustrated pass
User authorized finishing all specified hero/bar changes without clarification while away. Implemented hero v08 (supports, embedded Welcome!, gentle 18% capped dim), while preserving stationary greeting/native handoff. Five bar bodies now book, skyscraper, ajar cabinet, thick-rimmed open pipe, and equal-width drum stack. Sixteen separate PNGs plus native Block I and independent SVG model plots/cards support individual motion. First-tap preview/second-tap open remains. Full requirements, decisions, assets/prompts and validation recorded in docs/design-ideas/017-complete-illustrated-navigation-pass.md. All newly illustrated designs await user review. No deployment.

## December 8 navigation refinement pass
User requested shelf-support, simpler frontal Alma Mater, symmetrical book/tassel layering, stationary experience papers, aligned glowing drawers with three category cards, closer pipe components with brief sparks, rear-layer flamingo/claw, left-facing approach wave, and removal of on-bar titles. Implemented and browser-checked at desktop and 390/320px mobile widths. Preserve approved greeting motion. Full notes: docs/design-ideas/018-navigation-art-and-layer-refinements.md. New art awaits review; nothing deployed.

## Book tassel and gentle ambient navigation motion
Latest user pass: short two-layer hook-over tassel, centered vertical Education spine title, scattered crumpled paper beside sheets, independently pulsing drawer glows and 5px card bob, consistent teal pipe top, centered flamingo and symmetrical drum impact splash. See docs/design-ideas/019-book-cabinet-motion-and-water-impact.md. Hero unchanged.

## Data Science book and layered splash
Spine now reads Data Science for Dummies, centered vertically. Larger simpler splash v02 renders behind drums plus foreground foam; claw rotates upward with arm partly hidden. See docs/design-ideas/020-data-science-book-and-layered-splash.md.

## Clean project diagrams and corrected shelf supports
Three SVG card diagrams rebuilt with closed panel/node boundaries and clean connectors. Hero v10 desktop/mobile uses one shelf post at each end, continuous to desktop; duplicate inner right post removed. Only source monitor registration constants updated; approved scrolling preserved. See docs/design-ideas/021-clean-card-graphics-and-single-shelf-posts.md.

## Independent water sprites
User requested genuinely separate generated front and rear splashes because the clipped duplicate cut across the drum. Two new v03 sprites now wrap around drum z3 with rear z2 and front z4, no clipping; bottom rim remains visible. See docs/design-ideas/022-independent-front-and-rear-water-sprites.md.

## Raised bear paw side attachment
New reference-based pixel paw/forearm v02 replaces rotated old claw. Upright paw with pads and silver claws, longer curved arm, orange/navy band. Exposed portion sits beside drums; root concealed by opaque shells. Desktop/mobile reviewed. See docs/design-ideas/023-raised-bear-paw-from-drum-side.md.

## Project card direction — latest user correction, December 12, 2026

Every project card must have its own visual identity: subject, palette, materials, edges and composition. Consistency comes from the simple chunky pixel art, not identical navy frames. Illinois retains its recessed navy basketball display. Sea Turtle Tracker's latest draft is beach/sand themed with turquoise shallows and an independent driftwood title sign. Do not copy one card's frame onto another project. Ground each design in its repository before choosing motifs.

Every card needs a planned, uncluttered title area with internal padding and sufficient contrast. Title lettering must stay inside that area, away from subject art and borders, at desktop and mobile sizes. Illinois's live title is constrained to its existing navy bottom rail (83–97% of height), with responsive font sizes. Future generation prompts must explicitly reserve the title space and its exclusion zone. Turtle v02 remains a draft for user review.

Sea Turtle card correction: no physical tracker, tag, or antenna attached to the turtle. Latest review draft is `assets/art/sea-turtle-card-v03.png`, with a natural shell, much simpler pixel clusters and broad flat shading. The separate GPS route remains in the water. Beach identity and padded driftwood title sign remain. Prefer this reduced-detail style for future card work. Draft remains unpublished pending user review.

Latest correction: do not publish any Sea Turtle card yet. User rejected the bright beach palette and childish feel. Seek a technical, sophisticated marine-research direction: muted mineral sand/teal/olive, natural anatomy, restrained map motifs and a separate charcoal title panel, while retaining readable pixel art. v04 explores this direction and remains an unpublished draft. Illinois title-rail spacing fix was pushed separately in fd7092f.

Sea Turtle v05 draft adds a substantially deeper sand/bronze frame, stepped bevels, inner walls and shadows. The charcoal title panel sits in its own recess below a raised crossbar. Interior remains the muted marine-research design. Explicit no-publication instruction still applies until user approves publishing this turtle card.

Sea Turtle v05 approved for publishing: user said "Great push that". Approved muted survey-style card is integrated as dashboard card 02 using `assets/art/sea-turtle-card-v05.png`. Its white title is already contained within the recessed charcoal panel in the approved artwork; no duplicate overlay is added. This supersedes earlier no-publication requests for v05. Earlier unapproved drafts remain local. Next proposed repo: CrowdCue; README confirms a collaborative Spotify queue for guests while host retains playback control. Read source before designing that next card.

CrowdCue v02 approved for publishing and integrated as card 03; user specifically liked its equipment frame and approved the simplified silhouettes. Next suggested project is Independent-Study-Data-Aggregation-and-Sampling-Bias. README confirms Portal Project rodent data, aggregation/sampling/missingness analysis and downstream ML preparation; inspect individual notebooks before making claims about models or selecting a particular rodent species. Explore a distinct restrained desert field-study visual direction with sampling/data motifs.

Independent Study v03 approved for publishing and integrated as card 04. Latest user-visible title is only "Independent Study", superseding the long UIUC title. Treat the project as a lesson series, grounded in markdown across all seven notebooks, rather than a model-optimization project. Next proposed repo: Big-Ten-Fight-Songs. Previously read README describes Streamlit comparisons of tempo, duration and lyrical tropes, school profiles, and Battle of the Bands. Explore a unique marching-band/brass/sheet-music direction after user chooses it.

Latest approved Big Ten card is v05, with muted pixel trees/lake outside the true circular open drum; ribbons are rejected. Integrated as dashboard card 05. New global interaction requirement: cabinet light matches the hovered or selected card using one or multiple colors; keyboard focus also supported, hover takes priority over pinned selection, idle returns soft white. Each future designed card must include a deliberate glow palette in `cardThemes`. Next proposed repo is Morse-Rhythm-Generator; README confirms text-to-Morse musical bars, selectable 4/4 or 12/8 timing, tempo and optional metronome playback. Explore a distinct technical telegraph-key/timing-track direction after user chooses it.

Morse Rhythm Generator v02 approved for publishing and integrated as card 06 in the dashboard/interface drawer, with Rhythm tool readout and source slate/gold glow. User requested the vintage text-to-music scanner in place of the metronome, preserving the key below and reserved title plaque. Next suggested repo: IS-477-Project-Spring-26. README inspected Dec 12, 2026 (blob af47eb53115c464af6f092c6dbe0c787585aa323): Chicago Bulls draft picks versus season outcomes, rookie metrics and exploratory linear regression/Random Forest analysis, small sample of 39. Distinct red/black scouting-board card direction; avoid another jersey/court composition or definitive predictive claims.

Bulls Draft Analysis v02 approved for publishing. User preferred scouting board foreground with subtle background data pipeline motifs over the literal labeled workflow. Integrated as ML card 07 with red/ivory glow and Data pipeline · ML readout. Earlier literal v01 image remains local.

Next proposed card: Culture as Data, for is310-coding-assignments. README and api-getting-data/README.md inspected; lavender assignment links Trefle scientific-name data to Europeana cultural records. Proposed restrained museum specimen case with pressed lavender, muted plum/sage/charcoal and faint archive/data motifs. Represents a broader coursework collection, not a standalone botanical app. See docs/design-ideas/culture-as-data-concept.md. Bulls integration passed syntax/build/diff checks and browser artwork/category/readout/selection glow verification with no console errors.

IS 310: Culture as Data v01 approved for publishing. Course identifier must remain in the title. Integrated card 08 with lavender/sage glow. New user interaction: arrows must not shift as readout text changes; fixed-width grid implemented. Card click now opens a viewport-covering dialog with enlarged card and View project button below, leading to its own local project page. Native focus trap, Close, Escape, return focus and reduced motion supported. Eight concise project pages are initial content, with deeper project-specific design still possible. All eight initial slots are now real cards; Agentic AI drawer is currently empty and displays More projects soon without invalid orbit angles. Do not misclassify coursework as AI to fill it.
Next proposed repository: Project-Management, specifically user-authored FINAL PAPERS/COLIN_BERTRAND.md, a Spotify Top 10 Tracker proposal/12-week project plan (blob 6754ff0ad3855e451b615a34de4334b50fc32cda). Suggested distinct record-library/ranked sleeves concept with quiet milestone marks, title Top 10 Tracker and Project Plan subtitle. Do not claim proposed app is implemented; avoid other students submissions. Details in docs/design-ideas/top-ten-tracker-concept.md.

Top 10 Tracker v02 approved for publishing with user-requested IS 340 identifier. Class is Project Management; repo workflow image CB_Workflow_IS340.png and official https://ischool.illinois.edu/academics/courses/is340 confirm identity. Preserve class-proposal wording throughout card/readout/detail page; no deployed app claims. Added ninth orbit slot in dashboard/interface drawer with burgundy/cream glow. Viewer close bug fixed: restored focus must not keep orbit held. Closing clears transient hover/focus tracking and ignores synthetic re-entry until fresh pointer movement or Tab; focus still returns for accessibility. Explicit pause and reduced motion retained. Tested Close and Escape by observing changing rotateY angles without another click. Source evidence and prompt in docs/design-ideas/top-ten-tracker-card-v02.md.

Latest gallery scope: user explicitly excludes Personal-Portfolio and cbertrand451.github.io cards. IS-477-Project is now readable and is the final remaining project for now (nine completed, one remaining). README and integration/analysis/Snakefile reviewed. Subject is college-major median earnings vs county per-capita income, tier-based integration and data lifecycle; not the separate Bulls project. Proposed Education & Income / IS 477 · Data Pipeline card with muted teal/pewter atlas frame, simple U.S. map, graduation-cap/academic ledger foreground and subtle comparison/data background. Await design discussion, no generation requested yet. See docs/design-ideas/education-income-concept.md for source SHAs and interpretation limits.

User approved publishing Education & Income v01 and asked to stop after this work. Ten current project cards complete; no more cards requested. Integrated final card with Data pipeline readout and teal/pewter glow, source-grounded detail page. Skills/Extracurriculars retain barebones content and now show exact message this page is still under construction! after pixel-reveal-complete. Native modal supports Continue to page, Escape and outside click, then focuses main. Notice is shown each fresh page load; reduced-motion and canvas-failure paths signal readiness too. User explicitly authorized pushing the popup without another design approval. Browser and fallback checks passed.

Latest refinement: viewer dismissal must visibly reverse the card zoom into its orbit slot, not disappear. Implemented 380ms return using freshly measured source bounds, inverse opening easing, fading page cover, source visibility handoff and close/cancel guards. Orbit remains held until landing and then resumes automatically, preserving focus and reduced motion. User also removed bottom instructions and card count: show only current category, e.g. All projects. Verified browser Close/Escape return paths, state cleanup, resumed rotation and clean category labels.
