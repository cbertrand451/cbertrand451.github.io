# 021 — Clean card diagrams and single shelf supports

December 8, 2026. Requested fixes implemented for local review.

## Project cards

Rebuilt all three native SVG diagrams with complete closed rectangle boundaries, consistent two-unit strokes and clear spacing. Pipeline card shows a complete table, transformation panel and dashboard joined by closed filled arrows. Models card shows a closed chart frame, grid, regression line and sample points. Agentic card shows three complete nodes with connected branches, terminal and completion symbols. Deliberately open chart lines and connector paths are distinct from panel boundaries; no panels rely on unfinished paths. Preserve exact card labels, colors, position and subtle bobbing.

## Hero shelf

Desktop and mobile v10 artwork has exactly one continuous black metal support at each end of the shelf. Remove the extra inner right upright behind the plant bottle; keep the right end support behind the lamp. Left support reaches the desktop behind the laptop. Preserve other scene objects and approved greeting scroll behavior.

Built-in image edits, saved to assets/art/desk-shadow-desktop-v10.png and assets/art/desk-shadow-mobile-v10.png. Exact shared prompt is in studies/refinement-v05/hero-support-prompt.md. Previous versions retained. Re-measured black monitor interiors after edit and updated only the source-image registration constants in home.js: desktop center (.5,.428699), mobile (.481408,.403064). No scroll-motion changes.

## Verification

Reviewed desktop and 390px mobile hero and active project cards in the browser. Complete monitor remains visible on mobile; no broken loaded images or captured console errors. Existing bell-profile, keyboard/touch interaction and reduced-motion harness passes. Public static export succeeds; no deployment performed.
