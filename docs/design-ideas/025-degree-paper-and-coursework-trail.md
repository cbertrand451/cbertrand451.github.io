# 025 — Degree paper and chronological coursework trail

December 8, 2026. User requested a shorter transition from Foellinger to the degree details, a paper slip with navy leather backing, both band activities, and a concise orange plotted trail of relevant technical coursework.

## Layout

- Preserve the approved campus image and its painted green-to-black lawn fade. Remove the additional 96px scene extension. Start the title handoff as the dark lawn passes the centered heading, rather than waiting for the entire scene to leave the viewport. Shorten the slide from half a viewport to 24% of a viewport. Retain reversible native sticky release and the 15% dim cap. At the reviewed 1280×800 size, the hero track is approximately 1237px instead of approximately 1941px.
- Cream textured paper sits inside navy leather-style CSS backing, with inset stitching, edge highlights, and a restrained navy/gold rule. These are authored CSS surfaces, not new generated raster artwork.
- Retain the approved degree wording and dates. Add the exact activities Marching Illini Drumline and Men's Basketball Band.
- Nine chronological semester stops contain 21 technical and supporting courses. Same-semester courses share a stop to keep the trail concise. Desktop alternates text beside a stepped orange route; mobile uses one readable column beside a narrower winding route. A subtle dotted grid supports the map direction. The route draws once in 1.1 seconds when it enters view; content remains immediately readable. Existing reduced-motion rules disable the animation.
- Route coordinates use actual marker positions and ResizeObserver so wrapped titles stay connected. The semantic ordered list remains readable without JavaScript.

## Course evidence and privacy

Reviewed all four transcript pages locally. Only the selected course titles and credited terms were transcribed into the site. No transcript PDF, transcript screenshots, grades, GPA, credit totals, personal identifiers, academic standing, or earlier attempt history were copied into the repository or public export. The transcript remains in its original Downloads location; temporary page renders are outside the repository.

The user-supplied timeline is the authority for when a course was taken. Official Illinois Course Explorer descriptions supply the full titles and outbound links. Where the historical description could not be retrieved, use a verified later offering of the same course for the description; the displayed semester remains the transcript term. Generic independent-study/practicum titles and unrelated general-education subjects were omitted rather than inferring a technical topic. No account of a major change is published.

Each course name in `education/index.html` contains its source link. Core examples: [Concepts of Machine Learning](https://courses.illinois.edu/schedule/2024/fall/IS/327), [Modeling and Learning in Data Science](https://courses.illinois.edu/schedule/2024/fall/CS/307), [Data Management, Curation & Reproducibility](https://courses.illinois.edu/schedule/2026/spring/IS/477). Other titles cover programming, calculus/linear algebra, analytical foundations, research design, HCI, databases, algorithms, data communication, project management, computing, and data ethics. 21st timeline/path references were consulted; no catalog component source was adopted.

## Verification

- Compared all 21 course/term pairs against credited transcript entries; each appears once and all nine terms are chronological.
- Read the official description pages for every linked course. Some links use later verified offerings as noted above.
- Browser review at 1280×800, 390×844, and 320×700: paper and stitching are visible, activities fit, long links wrap, the orange path follows its markers, and no horizontal overflow or content overlap was found. No captured console errors.
- JavaScript syntax, public static export, and whitespace checks passed. Export contains only referenced public assets; no transcript artifacts.
- Homepage artwork and navigation unchanged. Changes remain local; no push or deployment performed.
