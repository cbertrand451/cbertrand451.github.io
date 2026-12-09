# 027 — Left-hand degree paper, graduation portrait, and school links

December 8, 2026. User requested a left-aligned degree paper and heading, another two-thirds reduction of the landed heading, orange degree paper with a pixel Block I, their supplied unmodified graduation photo in a square wood frame with orange/navy accents, full-width coursework, removal of the three top tabs, “Relevant Coursework,” and school-hosted links for all classes.

## Layout and artwork

- Expand the shared Education column to the viewport minus 2.5vw side gutters (18px minimum / 44px maximum), with no desktop max-width. At 1280px the degree/title left edge is 32px instead of approximately 72px.
- Degree paper and portrait share a desktop row. The paper is orange with navy ink and its existing navy leather backing. Existing crisp Block I SVG sits on the right. Mobile stacks the paper and portrait and places the Block I in the paper's upper right, leaving full text width below it.
- Copy the supplied WEBP byte-for-byte to `assets/art/education-graduation-photo.webp`. SHA-256 matches the original. Use a CSS square crop with object-fit cover, centered at 35% vertically. No filters, pixelation, recoloring, generated edits, or image recompression. CSS supplies the wood grain, beveled frame, navy inner border, and orange accent line.
- The title's final scale is now 4/9 of its original hero scale, equivalent to two-thirds of the previous 2/3 landed scale. Preserve reverse scrolling and the aligned visual gap.
- Shorten the hero handoff again: start when the lawn reaches 70% of a viewport above the scene bottom, and complete the slide over 18% of a viewport. Reviewed desktop hero track is approximately 1029px. The lawn now leads directly into the title and degree row.
- Relevant Coursework fills the shared page width. Remove the three decorative colored tabs. Tighten stop spacing and course link line height; retain the paper map and all 21 course titles/terms.

## School and department links

All 21 course links now use the respective school/department website. No Course Explorer URL remains in the public Education HTML.

- CS 124/128/277/307: verified individual pages at `https://siebelschool.illinois.edu/academics/courses/cs<number>`.
- IS 203/204/205/206/226/305/310/312/327/340/407/467/477: verified individual pages at `https://ischool.illinois.edu/academics/courses/is<number>`.
- Calculus III: [Math department syllabus](https://math.illinois.edu/resources/syllabus-math-241).
- Linear Algebra for Data Science: [Math department description](https://math.illinois.edu/academics/course-schedule#:~:text=MATH%20227%20-%20Linear%20Algebra%20for%20Data%20Science).
- Data Science Discovery / Exploration: [Statistics department course catalog](https://stat.illinois.edu/academics/course-catalog), with text-fragment links to the respective full course headings.

## Review

Desktop 1280×800: orange paper/Block I on the left, square portrait on the right with the supplied face/cap visible, full-width coursework below, no top tabs. Landed title width approximately 316.47px, compared with previous 474.70px, aligned at x=32. Mobile 390×844 and 320×700: responsive stacking, square photo, no horizontal overflow. Reverse scrolling restores full heading scale. All 21 course links retained, no captured console errors. Photo hashes match. JS syntax, export and whitespace checks pass. Homepage unchanged. Local only; no push/deployment.
