# Bulls Draft Analysis v01 — review draft

Status: unpublished pending user review. No live card integration or push.

User approved a red/black recessed scouting-board direction and specifically required that the data pipeline be clear.

Source: [README](https://github.com/cbertrand451/IS-477-Project-Spring-26/blob/main/README.md), blob af47eb53115c464af6f092c6dbe0c787585aa323, inspected in preceding turn. Chicago Bulls draft/rookie data and season outcomes; exploratory regression and Random Forest with only 39 final observations. Do not imply reliable predictions.

[run_all.py](https://github.com/cbertrand451/IS-477-Project-Spring-26/blob/main/run_all.py), blob f163d64a834a6ceddea02327cb42fdac5287399b, inspected for this draft. Orchestrates draft/rookie acquisition, season checksum creation and integrity checks, separate cleaning, integration, final cleaning, EDA and modeling. Season dataset is manually supplied; do not imply every source is automatically acquired. Card compresses workflow into Collect → Clean + Join → Analyze; symbolic chart is not measured output.

Design: Bulls red/black scouting case, deep stepped frame, readable staged data flow and independent padded white pixel title plaque. Palette is a requested Bulls visual direction, not a claim of source UI colors. Built-in image_gen new generation. Intended versioned asset: assets/art/bulls-draft-card-v01.png.

## Final generation prompt

```text
Use case: stylized-concept.
Create one portrait 3:4 pixel-art collectible project card for "Bulls Draft Analysis", a Chicago Bulls basketball data pipeline project. Straight-on view of the entire rectangular card, opaque background. Sophisticated, restrained, clearly hand-designed moderately chunky 16-bit pixel art. Broad flat color blocks, crisp stepped outlines, 2–3 solid shades per material, simple sprites. No photorealism, 3D render gloss, smooth gradients, grain, dithering, tiny ornamental detail or busy AI-looking collage.

Distinctive physical frame: a deep recessed black/charcoal SCOUTING BOARD CASE with rich Bulls red enamel outer edges, stepped inner sidewalls, off-white narrow highlight edges, and visible lower ledge. User should feel they are looking into a shadowbox with depth. Fill the rectangle naturally. Red, black and warm white dominate; no navy, green, gold or neon. Serious sports analytics, not a toy. Frame itself provides dimensionality through hard pixel shadows. No jersey, wood court, players or DJ/equipment motifs.

Main visual is a clear DATA PIPELINE built into the recessed scouting board, not just basketball decoration. One coherent broad S-shaped flow occupying the central 65 percent of the card, with generous space between stages:
Upper left: a short stack of ivory draft/scouting slips, one large basketball silhouette and simple row marks. Short white pixel label "COLLECT" on its own dark strip.
Broad red/white stepped connector with an unmistakable arrow leads to upper/right-middle: two small record sheets merging into one tidy table through a simple processing block. A short separate white pixel label "CLEAN + JOIN".
Another broad right-angle connector and arrow leads down to a single large inset output panel across the lower-middle: a small white chart with red bars and a restrained white line, alongside a minimal branching tree icon to suggest analysis. Short white pixel label "ANALYZE". Do not imply real numerical results: no fabricated statistics, dates, percentages or axis numbers. Pipeline represents collection, cleaning/integration and analysis stages from real source code. Keep arrows coherent, directional and few; no spaghetti cables, floating symbols or dense dashboard tiles.

Bulls identity: bold red/black palette and one small stylized red bull-head silhouette emblem centered in the uppermost frame rail, simple blocky horns and face, no elaborate logo rendering. Leave space around it. Basketball identity should complement the pipeline, never obscure the processing stages. All parts feel like objects mounted inside a scouting case, with subtle block shadows. Open charcoal negative space around pipeline. No crowd or background scenery.

Title: reserve bottom 18 percent as an independent recessed charcoal plaque framed by a thick red crossbar, completely separate from all illustration, arrows and charts. Exact centered WHITE PIXEL title on TWO lines: "Bulls Draft" then "Analysis". Large readable letters, generous left/right and top/bottom padding. No elements overlap this assigned title space. Other text only the three stage labels above. No watermark, extra caption, card suit or decorative microtext.
```

