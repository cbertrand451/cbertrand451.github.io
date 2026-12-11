# 035 — NCSA research room and EDA workflow

User requested a NCSA-specific room with desk, three dataset folders, analysis board and report tray, plus a dataset-to-analysis-to-report animation. Expand NCSA text using the Personal-Portfolio source and add only a link to the LinkedIn poster.

## Room and motion

- Existing desk and seated figure retained. Generic server rack replaced with a low cabinet holding three individually coloured dataset folders, a freestanding analysis board and a report tray on the desk.
- A 7.2-second workflow selects one of the three folders, carries a sheet to the monitor, builds illustrative charts on the monitor/board, and delivers a report to the tray. Subsequent cycles advance to the next dataset. No new visible instruction text or replay/separation controls.
- Independent code-native geometry shares the existing depth renderer, neutral floor materials and floor picking. Other roles retain their previous rooms.
- Animation runs only while NCSA is fully open and the document is visible; it stops when another floor is selected or the floor returns. Rendering is capped at 25 frames/second. Reduced motion shows a complete static analysis and three reports.
- Charts and workstation represent the work conceptually and contain no real research measurements.

## Sources and poster

- Refetched `cbertrand451/Personal-Portfolio/pages/3_Experience.py`, blob `503220b2105166a38bd9620867d35ed02a3a238d`. All four NCSA responsibilities retained, along with its exact skill set: Python, Data Analysis, Data Research, EDA.
- User supplied a LinkedIn treasury document cover URL. Browser verified the image opens, titled “Exploratory Data Analysis Tool for Python” by Colin Bertrand and Ed Nykaza. It describes time-series, tabular and survey workflows, Plotly and Missingno visualizations, document statistics reports, PNG/HTML visualizations and CSV summaries. Tool name, dataset styles, libraries and outputs incorporated into the role information.
- The View research poster button uses the exact supplied image URL, not a fabricated PDF target. The link contains a signed expiry parameter; a permanent PDF or LinkedIn document share URL can replace it when supplied. The poster is not embedded or downloaded.
- LinkedIn profile itself was behind a sign-in wall; no private attachment retrieval or unrelated profile edits performed.

## Verification

Browser verified the three-stage live cycle, room at 40/55-degree elevations, expanded role skills/responsibilities and the accessible poster image destination. JavaScript syntax, public export and whitespace checks pass. Local preview only; not pushed or published.

## NCSA room refinement

User requested removing the Stanford endocrinologist responsibility while retaining the Plotly/Missingno responsibility. Removed that bullet from visible role text. Added a small navy floor mat with the established orange/white/navy Block I silhouette at the front right, plus a terracotta pot and layered green leaves at the rear-right corner. Components remain within the NCSA floor bounds, clear of the workstation, folders, report tray and animation paths. Separate emblem planes have distinct heights to avoid coplanar colour flicker.

## Block I rendering and personal figure correction

User rejected the distorted Block I and requested a blonde figure resembling them. The emblem silhouette was correct but the renderer used a triangle fan on its concave polygon, filling the notches. Added ear-clipped triangulation for concave faces and used the same triangles for picking. Existing navy/white/orange emblem geometry retained. Shared seated figure now uses the Education portrait as a reference: fair skin, side-parted swept blonde hair, a light shirt and navy trousers. Hair is layered geometry rather than a dark rectangular cap. No source photo modified.

## Complete office chair

Replaced the narrow left-side post with a full-width backrest, padded rear panel and a continuous top frame behind the figure. Centred its pedestal beneath the seat and added a compact cross base. All parts share the scene depth buffer so the backrest correctly covers the lower torso while leaving the blonde head visible.

## Paper-reader correction

User reported the incoming sheet passing through and protruding behind the computer. Added a small intake mouth at the monitor front. Incoming paper first aligns in front of the slot, then translates toward a fixed intake plane. Both paper and printed marks are clipped to the visible length before that plane, progressively reducing to zero. Generated reports emerge progressively from the same front slot before travelling to the tray. No geometry is drawn through the monitor during intake/output feed. Geometry checks sampled the intake sequence, confirming monotonically shrinking paper and no vertex beyond the intake plane. Browser checked the reader from the low viewing angle; syntax/build/whitespace checks pass.
