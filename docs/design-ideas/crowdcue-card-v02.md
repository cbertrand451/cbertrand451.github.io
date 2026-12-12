# CrowdCue card v02 — simplified crowd review draft

Status: user-approved and integrated for publishing. User likes the audio-equipment frame and wants to capitalize on it, but foreground people were too detailed. Built-in image_gen edited v01: retained graphite speaker casing, green lights and separate title plaque; reduced people to eight simple chunky silhouettes and two phone sprites, with a simpler host silhouette. No faces, hairstyles, accessories or clothing details.

Asset: `assets/art/crowdcue-card-v02.png`. Repo evidence and feature-vs-metaphor distinctions remain as recorded in v01 notes. Earlier draft retained locally.

## Final generation prompt

```text
Edit this CrowdCue project card. The user LIKES THE FRAME: preserve and emphasize its black graphite audio-rack identity, sculpted raised corner rails, green LED segments, side speaker housings, depth shadows, and clean separated CrowdCue title nameplate. Keep the portrait 3:4 composition, Spotify green and black palette, DJ booth, green lights, and queue/vote display. No new objects.
Main correction: the CROWD IS TOO DETAILED. Redraw all foreground people as deliberately SIMPLE, CHUNKY PIXEL SILHOUETTES, about 8–10 people in two loose depth rows. Each person should be just a blocky rounded-square head, short neck, and broad stepped shoulders/torso; one solid near-black fill and ONE muted gray edge shade maximum. NO ears, hair strands, spiky hairstyles, hats, glasses, earrings, facial features, clothing folds, individual fingers, realistic hands or detailed anatomy. Distinguish people only through simple head heights, shoulder widths and position. A couple simple raised block arms communicate energy. Keep 2 small GREEN rectangular phone sprites among them, with only one or two white blocks on each screen; hands are a few chunky pixels, not anatomically rendered. Overall crowd should read as a unified low-detail silhouette layer, not individual detailed portraits.
Give the frame room to be the strongest designed element: keep crowd entirely inside the recessed stage window and away from speaker casings and lower frame lip. Maintain visible inner side walls around scene, with dark breathing room. Do not enlarge the crowd or let figures overflow the frame. Keep DJ a basic simple silhouette too.
Pixel rendering across people should be visibly coarser than before, like intentionally drawn 16-bit crowd sprites, crisp medium square blocks, no anti-aliasing, gradients, texture, dithering or fine detail. Preserve the professional music-equipment mood, not cute cartoon figures.
Preserve exact title "CrowdCue" in white pixel lettering centered inside the bottom black equipment plaque, all margins and padding intact, green dash below. No illustration, people, phones, or decorative features in the title space. No extra text or watermark.
```


Repo sources: https://github.com/cbertrand451/CrowdCue/blob/main/README.md and https://github.com/cbertrand451/CrowdCue/blob/main/PROJECT_SPEC.md. README describes a collaborative Spotify queue; spec covers guest requests/votes, host moderation and a shared queue display. At inspection the root contained docs rather than app code. DJ/event graphics are a metaphor and do not imply CrowdCue streams audio.
