# 022 — Independent front and rear water sprites

December 8, 2026. User rejected the cropped foreground from the reused splash because it cuts across the lowest drum. They explicitly requested TWO separately generated water images that combine into a continuous wrap around the drum stack.

- Generate a rear semicircle splash with taller side spray and a transparent central opening; render behind the shells.
- Generate a separate low front crescent with organic foam edges and transparent space above it; render in front of the feet/base, keeping the bottom rim readable.
- Match navy/teal/cyan/white colors and deliberate simple pixel clusters across both assets. Avoid a straight horizontal foreground cutoff.
- Remove the CSS clipping approach entirely. Preserve the drum artwork, upward claw, centered flamingo and other navigation behavior.
- Save independent files as assets/art/extras-splash-rear-v03.png and assets/art/extras-splash-front-v03.png. Both use built-in image generation, with extras-splash-v02.png as palette/style reference. Exact prompts: studies/refinement-v06/water-prompts.md.

Validation: reviewed desktop and 390px mobile composition. The bottom drum rim remains visible above the low front foam; both independent files load and have computed clip-path none, with rear z-index 2 and foreground z-index 4 around drum z-index 3. Existing bell/navigation/reduced-motion harness passes. Public export succeeds with 30 active files (13.3 MB). New artwork is for local review, with prior versions retained. Nothing deployed.
