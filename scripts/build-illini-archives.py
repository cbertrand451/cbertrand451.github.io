"""Render the public trail pages from the ignored local archive spreadsheets."""

import csv
import re
from collections import defaultdict
from datetime import date
from html import escape
from pathlib import Path
from random import Random
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / ".illini-archive-source"
ART = "../../assets/art/extracurriculars/trail/"

SCENES = {
    "2022-08-27": ("", ["../../education-alma-v02.png", "vintage-shield-v03.webp", "flamingo:peek"]),
    "2022-09-22": ("", ["flamingo:football-kick"]),
    "2023-01-01": ("reliaquest-bowl", ["flamingo-float.webp", "reliaquest-logo.webp", "clearwater.webp"]),
    "2023-10-21": ("", ["vintage-illinois-block-v02.webp", "flamingo:march"]),
    "2023-11-10": ("", ["flamingo:football"]),
    "2024-09-07": ("", ["flamingo:football-carry"]),
    "2024-10-19": ("", ["illinois-wordmark-v02.webp", "flamingo:sticks"]),
    "2024-12-31": ("citrus-bowl", ["flamingo-oranges.webp", "citrus-logo.webp", "citrus.webp"]),
    "2025-08-24": ("", ["illini-cape-v03.webp", "flamingo:reach"]),
    "2025-09-27": ("", ["flamingo:football-tee"]),
    "2025-10-11": ("", ["flamingo:football-tuck"]),
    "2025-12-29": ("music-city-bowl", ["flamingo-guitar.webp", "music-city-logo.webp", "nashville.webp"]),
    "2026-03-15": ("ireland-tour", ["kilkenny.webp", "ireland-logo.webp", "dublin.webp"]),
}
STICKERS = ["wordmark", "pennant", "orange-block", "helmet", "cheer", "shield", "script", "navy-block", "foam-finger"]
DRUMLINE_FLAMINGOS = [
    "look-back", "preen", "cone", "orange", "snare", "backwards-cap",
    "shako", "bow", "whistle", "asleep", "spool", "wings", "sideline-marker", "cymbal",
    "pennant", "umbrella", "hop", "binoculars",
    "drum-major", "flower", "high-step", "drum-bag", "bass-drum", "turnaround", "flag",
]
HOOPS_FLAMINGOS = ["basketball", "megaphone", "lawn-chair", "trumpet"]


def read_archive(path):
    seasons = defaultdict(lambda: defaultdict(list))
    with path.open(encoding="utf-8-sig", newline="") as source:
        rows = csv.DictReader(source)
        required = {"performance_date", "upload_date", "video_or_event", "video_url", "season"}
        if not required.issubset(rows.fieldnames or []):
            raise ValueError(f"Missing archive columns in {path.name}")
        for row in rows:
            if not row["video_or_event"].strip():
                continue
            season = re.fullmatch(r"Band (\d+)", row["season"].strip(), re.IGNORECASE)
            band = int(season[1]) if season else float("inf")
            performance = row["performance_date"].strip()
            upload = row["upload_date"].strip()
            try:
                event_date = date.fromisoformat(performance or upload).isoformat()
            except ValueError:
                event_date = ""
            posted = bool(event_date and not performance)
            seasons[band][(event_date, posted)].append(row)
    if not seasons:
        raise ValueError(f"No entries in {path.name}")
    return seasons


def media_entry(row):
    title = escape(row["video_or_event"].strip())
    url = row["video_url"].strip()
    try:
        parsed = urlsplit(url)
        linked = parsed.scheme in ("http", "https") and bool(parsed.hostname)
    except ValueError:
        linked = False
    if linked:
        entry = f'<a href="{escape(url, quote=True)}" target="_blank" rel="noopener noreferrer">{title}</a>'
    else:
        entry = f'<span class="trail-entry-pending">{title}</span>'
    details = [row.get("platform", "").strip()]
    if re.search(r"band unconfirmed|possible hoops band", row.get("band_evidence", ""), re.IGNORECASE):
        details.append("Band appearance unconfirmed")
    if not linked:
        details.append("Link unavailable")
    label = escape(" · ".join(filter(None, details)))
    if label:
        entry += f'<small class="trail-entry-details">{label}</small>'
    return f"                  <li>{entry}</li>"


def artwork(pieces, variant):
    lines = [f'                <figure class="trail-vignette trail-vignette--{variant} trail-vignette--pieces-{len(pieces)}" aria-hidden="true">']
    for piece in pieces:
        kind, _, name = piece.partition(":")
        if kind == "sticker":
            art = f'<span class="illini-sticker illini-sticker--{name}"></span>'
        elif kind == "flamingo":
            art = f'<span class="trail-flamingo trail-flamingo--{name}"></span>'
        else:
            art = f'<img src="{ART}{piece}" alt="" loading="lazy" decoding="async">'
        lines.append(f'                  <div class="trail-art">{art}</div>')
    return lines + ["                </figure>"]


def place_decorations(stops, court):
    rng = Random(120157 if court else 154157)
    open_stops = [key for key in stops if court or key[1] not in SCENES or key[2]]
    designs = ["cheer", "script", "foam-finger"] if court else STICKERS
    birds = HOOPS_FLAMINGOS if court else DRUMLINE_FLAMINGOS.copy()
    if not court:
        rng.shuffle(birds)
    spacing = 2 if court else 3
    count = min(len(birds), (len(open_stops) + spacing - 1) // spacing)
    positions = [
        rng.choice(open_stops[i * len(open_stops) // count:(i + 1) * len(open_stops) // count])
        for i in range(count)
    ]
    placements = {}
    if positions:
        logo_positions = {int((i + .5) * len(positions) / len(designs)): logo for i, logo in enumerate(designs)}
        for i, (key, bird) in enumerate(zip(positions, birds)):
            pieces = [f"flamingo:{bird}"]
            if i in logo_positions:
                sticker = f"sticker:{logo_positions[i]}"
                pieces = [sticker, *pieces] if rng.random() < .5 else [*pieces, sticker]
            placements[key] = pieces
    return placements


def render(seasons, court):
    navigation, route = [], []
    all_stops = [(band, day, posted) for band in sorted(seasons) for day, posted in seasons[band]]
    all_stops.sort(key=lambda stop: (stop[0], not stop[1], stop[1], stop[2]))
    decorated = place_decorations(all_stops, court)
    for band, stops in sorted(seasons.items()):
        if band == float("inf"):
            anchor, label, title = "undated", "Undated", "Undated"
        else:
            year = band + 1868
            anchor, label = f"band-{band}", f"{year}–{str(year + 1)[-2:]}"
            title = f"{label} · Band {band}"
        navigation.append(f'            <a href="#{anchor}">{label}</a>')
        route.extend([f'          <section class="trail-season" id="{anchor}">',
                      f"            <h3>{title}</h3>", '            <ol class="trail-stops" role="list">'])
        for day, posted in sorted(stops, key=lambda key: (not key[0], *key)):
            stop_anchor, pieces = SCENES.get(day, ("", [])) if not posted and not court else ("", [])
            pieces = pieces or decorated.get((band, day, posted))
            classes = "trail-stop trail-stop--illustrated" if pieces else "trail-stop"
            ident = f' id="{stop_anchor}"' if stop_anchor else ""
            heading = "Date unknown"
            if day:
                parsed = date.fromisoformat(day)
                formatted = f"{parsed:%b} {parsed.day}, {parsed.year}"
                heading = ("Posted " if posted else "") + f'<time datetime="{day}">{formatted}</time>'
            route.extend([f'              <li class="{classes}"{ident}>',
                          f"                <h4>{heading}</h4>", '                <ul class="trail-entries" role="list">'])
            route.extend(media_entry(row) for row in stops[(day, posted)])
            route.append("                </ul>")
            if pieces:
                variant = Random(f"{band}-{day}-{posted}").choice(["lean", "dip", "rise", "tilt", "drift"])
                route.extend(artwork(pieces, variant))
            route.append("              </li>")
        route.extend(["            </ol>", "          </section>"])
    return navigation, route


def replace_block(html, label, lines):
    start, end = f"<!-- archive-{label}:start -->", f"<!-- archive-{label}:end -->"
    before, marker, remaining = html.partition(start)
    if not marker or end not in remaining:
        raise ValueError(f"Missing generated archive markers for {label}")
    after = remaining.split(end, 1)[1]
    indent = before.rsplit("\n", 1)[-1]
    return before + start + "\n" + "\n".join(lines) + "\n" + indent + end + after


if __name__ == "__main__":
    outputs = {}
    for page, csv_name in [("illini-drumline", "marching-band-and-drumline.csv"), ("basketball-band", "hoops-band.csv")]:
        target = ROOT / "extracurriculars" / page / "index.html"
        navigation, route = render(read_archive(SOURCE / csv_name), court=page == "basketball-band")
        html = replace_block(target.read_text(encoding="utf-8"), "navigation", navigation)
        outputs[target] = replace_block(html, "route", route)
    for target, html in outputs.items():
        target.write_text(html, encoding="utf-8")
