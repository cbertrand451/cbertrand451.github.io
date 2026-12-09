# 026 — Coursework on paper and a smaller landed title

December 8, 2026. User liked the Education layout but wanted more color and less black/orange, suggested putting the coursework on paper as well, and requested that “My Education” shrink to two-thirds its opening size by its left-hand landing.

- Coursework now sits on a continuous cream graph-paper sheet with navy binding, stacked paper edges, and small teal, lavender, and terracotta tabs. The degree slip retains its approved navy leather backing.
- Use navy ink, alternating teal/blue/lavender semester rules and map markers, and a muted orange route. Course names and terms are unchanged; all 21 links remain.
- The same heading scales from 1 to 2/3 over the existing leftward slide, using the same smooth scroll progress. Its left-center transform origin preserves alignment with the paper. A measured height adjustment retains the 22px desktop / 18px mobile visual gap beneath the shrunken heading. Scroll reversal restores full opening size. Reduced motion uses the final scale without animated travel.
- Homepage and approved campus art remain unchanged. No catalog component code or generated artwork adopted in this pass.

Browser review at 1280×800, 390×844 and 320×700: paper palette and long link wrapping inspected, no horizontal overflow, no console errors. Desktop title width changes from approximately 712.06px to 474.70px, with matching title/paper left edges and a 22px gap. Reverse scrolling restores scale 1. JavaScript syntax, public build, and whitespace checks pass. Local only; no push or deployment.
