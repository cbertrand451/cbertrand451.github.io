# 017 — Complete illustrated navigation pass

December 8, 2026. User explicitly authorized completing this entire design pass autonomously while away, including image generation and routine choices, without waiting for clarification. This is local review work; no publication was requested or performed.

## Hero

- Desktop and portrait v08 repair the shelf uprights: right support continues behind the propagation jar to the desktop; left support continues behind the laptop.
- Exact white `Welcome!` is baked into each small laptop screen in perspective. A compact laptop was added to the portrait composition because the earlier portrait omitted it. The large monitor remains blank beneath the live greeting.
- Scene opacity now gently lowers from 1 to a capped .82 across the first .55 viewport of scrolling. The approved stationary centered greeting and natural scene scroll are preserved.
- Re-measured the v08 blank display: desktop center (701,480.5) in 1402×1122; portrait center (363,849.5) in 753×2089. Art registration uses these source coordinates so the monitor stays behind the centered greeting.

## All five bar treatments

| Section | Bar body | Separate illustrated components and behavior |
| --- | --- | --- |
| Education | Orange hardcover spine, navy bands/cover edge, gold accents and cloth-like stripes | Bronze Alma Mater partially occluded behind the left/top of the book; separate orange/navy Block I with white border; independent gold graduation tassel as bookmark. |
| Experience | Blue skyscraper, lit/unlit window grid, rooftop HVAC and antenna | Separate TCS, NCSA and Illini Dads Association pixel badges; Chicago pin/label; independent checked scribble sheets and scrunched paper balls fall/tumble toward the base. |
| Projects | Detailed gray metal cabinet, three dark drawer bays and fronts ajar to different degrees | Three independent project cards emerge from their corresponding drawer levels. Separate turtle and basketball pop out beside the cards. |
| Skills | Teal/green pipe with a thick bright rim, dark open top and heavy lip | Toolbox and Codex/Claude laptop are separate images with opposing spring-like exits; independent linear regression, logistic regression and k-means visualizations rise above the opening. |
| Extracurriculars | Equal-width snare/tom/floor-tom stack; coordinated blue, rose and teal shells; chrome hoops and lugs | Separate pink yard flamingo, brown claw with orange/navy wristband, and wave splashing across the right of the drums. |

The bodies are scalable HTML/CSS constructions. Every mascot/object is its own transparent image or native SVG, not one combined scene. Model charts are independent SVGs. Card faces are separate HTML/SVG miniature illustrations. The artwork can be adjusted/moved independently without regenerating all components.

## Grounding and choices made without clarification

- Employer identities come from `../Website/pages/3_Experience.py` and its existing logos: Tata Consultancy Services, National Center for Supercomputing Applications, Illini Dads Association. No client identity is displayed. Current AI/ML Engineer role is from the user's direct confirmation, which supersedes old internship wording.
- Fetched the public Sea-Turtle-Tracker and Illini-Basketball-Dashboard READMEs through the GitHub connector. They support the GPS turtle/map and basketball/analytics motifs. Also checked IS-477-Project-Spring-26: it is the Bulls draft/season-outcomes analysis, not a houseplant project; no plant motif was incorrectly attributed to it.
- The third project card uses Big Ten Fight Songs, already in the portfolio's public project inventory. Cards are illustrative motifs, not literal screenshots or statistical results.
- Skills content is grounded in the old Skills page and December 7 resume, plus the user's explicit Codex/Claude request; see idea 016.
- Logo illustrations are pixel interpretations for review. Bear claw is an original illustration inspired by the supplied reference, with the requested wristband; it is not an asserted official team logo.
- No new slogans or filler paragraphs were added. Visible new text is the requested `Welcome!`, `Chicago`, existing section/project names, and employer names contained in their marks.

## Files and generation

16 new PNGs are saved in `assets/art/`: two v08 hero versions; separate Skills bag/laptop; bronze statue; tassel; claw; flamingo; wave; turtle; basketball; checked paper; paper ball; three employer badges. `block-i-v01.svg` is a separate native asset. Previous generations remain in the project for review.

Built-in image generation was used, not the API/CLI fallback. Prompt records are in `studies/overnight-v01/`. `scripts/build-bell-markup.mjs` reproducibly assembles the independent DOM objects. `assets/bell.css` and `assets/bell.js` own their appearance/interaction; hero motion remains in its original files.

## Validation and packaging

- Browser-reviewed all five states on desktop and at 390×844; Skills/drums additionally at 320×700. Verified first-tap preview, changing previews, second-tap navigation and returning to the portfolio. No missing rendered image assets.
- Corrected desktop edge clipping for laptop/wave/statue, reduced oversized project cards, and kept the pipe rim visible between separate Skills components.
- Final review at the native ~866px desktop width also confirmed visible Education/Skills artwork and no browser console errors. Image element boxes can include transparent padding beyond a viewport edge; visible artwork remains clear. Preserved the supplied claw reference at `assets/017-bear-claw-reference.png` beside these notes, outside the public export.
- Hero greeting remains centered within about .2 CSS pixels; scene dimming responds to scroll and reverses. Original opening/paragraph handoff behavior remains native sticky.
- `node scripts/check-bell.mjs` exercises the actual event/animation code: equal resting bars, flat line, five strictly descending profiles, center symmetry, reversal, touch preview switching/dismissal, second-tap pass-through and immediate reduced-motion state.
- JavaScript syntax and static export pass. Transparent sprite corners were checked. Public export now follows only referenced public assets: 30 files / 16.3 MB, excluding archived generations, private references and design notes. Sprite assets are lazy-loaded below the hero. Nothing deployed.

This is a complete first illustrated pass for user review, not a claim that the user has approved the new art. Individual destination-page designs remain the later project phase.
