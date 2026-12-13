# Morse Rhythm Generator card v01 — review draft

Status: explicitly unpublished pending user approval or rejection. No live code integration.

## Source evidence

- [.streamlit/config.toml](https://github.com/cbertrand451/Morse-Rhythm-Generator/blob/main/.streamlit/config.toml), blob `51d0c160c0a811677f5c05ba7820aeaa0db2f79a`.
- [styles/app.css](https://github.com/cbertrand451/Morse-Rhythm-Generator/blob/main/styles/app.css), blob `b5a343b5c6beacb520664ed2502e8dad35f712c6`.
- [app.py](https://github.com/cbertrand451/Morse-Rhythm-Generator/blob/main/app.py), blob `92908bbad66fa185f8c3b60ae928d576c62205e2`.
- [render_svg.py](https://github.com/cbertrand451/Morse-Rhythm-Generator/blob/main/render_svg.py), blob `fce343708135431c4b8887ccfda926b1da806573`.
- [rhythm.py](https://github.com/cbertrand451/Morse-Rhythm-Generator/blob/main/rhythm.py), blob `9da6b4aa8cb7b4a08cec1a45aabf6cd6ab4c01ae`.

Active palette: config uses slate `#5E6973`, warm gray `#D2D0D0`, white `#FFFFFF`, text `#515149`; CSS rhythm frame and app highlight use gold `#C5A572`. Rendering uses `#111`/`#333` for notation. Blue/orange hexes at the bottom of app.py are comments, not the active UI palette; excluded from the design.

App converts text through Morse tokens to timed note/rest events, splits into musical bars, renders notation and can play audio with optional metronome. Time signatures 4/4 and 12/8 are offered. Card uses a telegraph key as a visual metaphor for Morse input, notation strip for conversion, and metronome cue for timing. The diagram is schematic, not an exact mapping/score or a claim of standard telegraph timing (the project intentionally defines its own rhythm constants).

## Design

Distinct slate precision-instrument casing, ivory work surface, gold brackets/key/frame accents, minimal notation and metronome. Limited pixel detail. White two-line title in a dedicated charcoal/gold plate with padding, separate from illustration.

Asset: `assets/art/morse-rhythm-card-v01.png`. Built-in image_gen new generation, no reference images. No publishing until user approves.

## Final generation prompt

```text
Use case: stylized-concept. Design a NEW portrait 3:4 pixel-art portfolio card for "Morse Rhythm Generator". The project turns entered text into Morse-code rhythms, displays them as musical bars, and plays them with an optional metronome. Give the card a unique technical visual identity, not a copy of any sports, beach, lesson-book or DJ frame.
USE THE ACTUAL ACTIVE SOURCE-CODE PALETTE: slate gray #5E6973, light warm gray #D2D0D0, ivory/white #FFFFFF, charcoal olive-gray #515149, muted WARM GOLD #C5A572 (used for its rhythm-grid frame). Darker charcoal may be used for deep shadows. No bright green, blue stage lighting, red/orange accents or rainbow. Restrained, sophisticated precision-instrument aesthetic.
Physical card concept: a compact ANALOG TELEGRAPH / RHYTHM LAB INSTRUMENT with a raised slate-gray outer casing, warm-gold corner braces and a recessed ivory working panel. Depth is shown through simple stepped bevels, clean inner walls and solid shadows; understated rather than ornamental. The card remains a full portrait rectangle with integrated casing, no external table or mockup.
Main visual in upper 78 percent: one clearly readable TELEGRAPH KEY in the lower-middle of the scene, its large dark knob and single warm-gold lever on a simple ivory/slate base, viewed slightly from above. Simplify the mechanism to a handful of recognizable large shapes, no cluttered coils, cables, tiny screws or elaborate machinery. Above/behind the key is a broad WHITE PAPER RHYTHM STRIP inset into the instrument: top row has a few simple Morse dots/dashes, a small downward conversion arrow, bottom row shows bold black noteheads and stems grouped into a few rhythm cells. Readable broad marks, sparse, not tiny notation text. These are illustrative conversion cues, not an exact music score. On one side a SMALL simple metronome pendulum/timing indicator with a couple tick marks subtly represents the optional click. No extra props, people, faces, logos, magical effects or screens full of tiny UI.
Whitespace: keep the hardware, notation strip and timing cue spaced deliberately with quiet warm-gray negative space. Let the telegraph key be the main object, diagram secondary. No intricate textures.
Title: bottom 22 percent is an assigned flat CHARCOAL TITLE PLATE, framed with a simple warm-gold inset border. Exact title in TWO centered WHITE PIXEL lines:
"Morse Rhythm"
"Generator"
Generous padding around both lines. No paper, key, shadows, screws, ticks or decorations behind or over letters. No other readable words, fake numbers, captions or watermark.
Style: deliberately handmade 16-bit pixel art, moderately chunky uniform square clusters, logical grid about 128 by 176 or 144 by 192, roughly 14–18 colors. Flat fills and at most 2–3 broad shade bands per material. Crisp stepped outlines, no anti-aliasing, no gradients, no grain, no dither, no photorealistic shiny metal or glossy 3D render. Mature, calm, precise, easily legible at 150 pixels wide. Opaque background, edge-to-edge complete card.
```

