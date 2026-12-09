# 024 — Education campus hero and degree details

December 8, 2026. Implemented locally from the user's pasted Education brief. The approved image and three drafts were already committed in 8c22cda; this pass connects the final image to the dedicated page. No artwork regeneration or homepage changes.

## Approved direction

- Use `assets/art/education-foellinger-lawn-fade.png`. The empty Foellinger scene includes the approved extended lawn, with an even green-to-black fade painted into the image. No pixel decay, mask, or disappearing squares.
- Center “My Education” in the viewport using the homepage's Pixelify scale, weight, tracking, and layered shadows. The outdoor scene has no monitor registration.
- Scene scrolls naturally upward. Additional opacity dim stops at 15%.
- Hold the same native sticky title at viewport center until the full scene clears, plus 12% of a viewport of centered hold. Slide it left with a smoothstep over the next half viewport. Its final left edge matches the degree content. Native sticky containment releases it into normal scrolling at the end of that slide. Scrolling upward reverses all stages.
- Desktop retains the full artwork width. Mobile uses a centered portrait crop preserving the dome and entrance. Scene height includes the image's complete dark lawn edge.
- Degree copy comes directly from the brief: University of Illinois Urbana-Champaign; Bachelor of Science in Information Science + Data Science; August 2022–May 2026.
- Coursework remains “Course list coming soon.” No courses or extra résumé claims invented.
- Notebook, workbench, and semester bookshelf remain unselected directions. No illustrated coursework system implemented yet.

## Implementation and review

`education/index.html`, `assets/education.css`, and `assets/education.js` implement the page without dependencies. Both return links target `../#portfolio`; existing homepage touch behavior is unchanged. JavaScript measures the heading after font load and on resize. Reduced motion and disabled JavaScript use a static title beneath the campus scene, with all content and links accessible. CSS caps the heading width for narrow fallback layouts.

Real-browser review at 1280×800 and 390×844: visible dome/entrance, correct title centering, no horizontal overflow, 0.85 minimum scene opacity, centered hold after the scene leaves, title/content left-edge alignment, natural title release and reverse slide. Mobile degree lines wrap cleanly; footer and Coursework remain readable. Back to portfolio returned to the homepage anchor. Browser reported no console errors. JavaScript syntax, public export, and whitespace checks passed. No 21st catalog component was adopted; the references did not match the specific approved sequence. No publication or push performed in this pass.
