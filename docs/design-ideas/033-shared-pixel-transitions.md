# Shared pixel navigation default

December 11, 2026. User approved the Education transition and requested it for every page change going forward. Supersedes the Education-only scope in 032.

All six page heads load `assets/pixel-transition.js` synchronously. Document-level click delegation covers internal document links, including return links; existing touch preview handling can still cancel the first bar tap. In-page anchors, external links, downloads, modifier keys, and new-tab targets retain normal behavior. Removed the earlier homepage rectangle transition handler and unused overlay markup.

Every fresh page load reveals from the top once its high-priority image and fonts are ready, with bounded waits. History cache restoration repeats the reveal. Reduced motion bypasses the effect. No session storage dependency remains. Future pages should include this same shared head script, as documented in README.

Browser checks: Experience, Projects, Skills, and Extracurriculars opened from their bars and returned through their portfolio links. Experience hero revealed correctly; no browser errors. Education cover/reveal and mobile touch preview were checked in the preceding iteration. Build and JavaScript syntax checks pass.
