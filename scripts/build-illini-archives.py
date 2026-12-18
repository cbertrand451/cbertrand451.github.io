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

DRUMLINE_SCENES = {
    "2022-08-21": ("", ["../../education-alma-v02.png"]),
    "2022-08-27": ("", ["sticker:pennant"]),
    "2022-09-10": ("", ["sticker:orange-block", "flamingo:shako"]),
    "2022-09-22": ("", ["flamingo:football-kick"]),
    "2022-09-25": ("chicago-bears-halftime", ["staley-flamingo-football-toss.png"]),
    "2022-10-22": ("", ["flamingo:bass-drum"]),
    "2023-01-01": ("reliaquest-bowl", ["flamingo-float.webp", "reliaquest-logo.webp", "clearwater.webp"]),
    "2023-10-21": ("", ["vintage-illinois-block-v02.webp", "flamingo:march"]),
    "2023-11-10": ("", ["flamingo:sticks"]),
    "2024-09-07": ("", ["flamingo:football-carry", "sticker:helmet"]),
    "2024-10-19": ("", ["illinois-wordmark-v02.webp"]),
    "2024-12-31": ("citrus-bowl", ["flamingo-oranges.webp", "citrus-logo.webp", "citrus.webp"]),
    "2025-08-24": ("", ["sticker:cheer"]),
    "2025-09-26": ("", ["illini-cape-v03.webp", "flamingo:drum-major"]),
    "2025-09-27": ("", ["flamingo:football-tee"]),
    "2025-10-11": ("", ["flamingo:football-tuck"]),
    "2025-11-01": ("", ["metallica.webp"]),
    "posted:2025-11-28": ("", ["flamingo:backwards-cap"]),
    "2025-12-29": ("music-city-bowl", ["flamingo:nashville-snare", "music-city-logo.webp", "nashville.webp"]),
    "2026-03-15": ("ireland-tour", ["kilkenny.webp", "ireland-logo.webp"]),
    "2026-03-17": ("dublin-parade", ["dublin.webp", "flamingo:dublin-suitcase"]),
}
HOOPS_SCENES = {
    "2025-11-07": ("", ["hoops/jersey.webp"]),
    "2025-11-09": ("", ["hoops/basketball.webp"]),
    "2025-12-13": ("", ["hoops/drumset.webp"]),
    "2026-02-15": ("", ["hoops/patches.webp"]),
}

# Performances supplied directly by Colin and kept alongside the media archive.
HOOPS_PERFORMANCES = (
    (156, "2025-03-13", "Big Ten Tournament, second round · Illinois vs. Iowa", "Gainbridge Fieldhouse · Indianapolis, IN"),
    (156, "2025-03-14", "Big Ten Tournament, quarterfinal · Illinois vs. Maryland", "Gainbridge Fieldhouse · Indianapolis, IN"),
    (157, "2025-11-19", "Illinois vs. Alabama", "United Center · Chicago, IL"),
)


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
    if "venue" in row:
        venue = escape(row["venue"])
        return f'                  <li><span class="trail-entry-event">{title}</span><small class="trail-entry-details">{venue}</small></li>'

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


def season_headings(band):
    if band == float("inf"):
        return "season-unknown", "Season unknown", "Season unknown"
    year = band + 1868
    label = f"{year}–{str(year + 1)[-2:]}"
    return f"band-{band}", label, f"{label} · Band {band}"


def archive_sections(seasons):
    undated = []
    for band, stops in sorted(seasons.items()):
        season_stops = []
        recaps = []
        for (day, posted), rows in sorted(stops.items(), key=lambda item: (not item[0][0], *item[0])):
            entries = []
            for row in rows:
                if band != float("inf") and row.get("ensemble_or_context", "").strip().casefold() == "season recap":
                    recaps.append(row)
                else:
                    entries.append(row)
            destination = season_stops if day or band != float("inf") else undated
            if entries:
                destination.append((band, day, posted, entries, "Date unknown"))
        if recaps:
            season_stops.append((band, "", False, recaps, "Season recap"))
        if season_stops:
            yield (*season_headings(band), season_stops)
    if undated:
        yield ("undated", "Undated", "Undated", undated)


def render(seasons, court):
    navigation, route = [], []
    scenes = HOOPS_SCENES if court else DRUMLINE_SCENES
    for anchor, label, title, stops in archive_sections(seasons):
        navigation.append(f'            <a href="#{anchor}">{label}</a>')
        heading = label if court else title
        route.extend([f'          <section class="trail-season" id="{anchor}">',
                      f"            <h3>{heading}</h3>", '            <ol class="trail-stops" role="list">'])
        for band, day, posted, rows, heading in stops:
            scene_key = f"posted:{day}" if posted else day
            stop_anchor, pieces = scenes.get(scene_key, ("", []))
            classes = "trail-stop trail-stop--illustrated" if pieces else "trail-stop"
            ident = f' id="{stop_anchor}"' if stop_anchor else ""
            if day:
                parsed = date.fromisoformat(day)
                formatted = f"{parsed:%b} {parsed.day}, {parsed.year}"
                heading = ("Posted " if posted else "") + f'<time datetime="{day}">{formatted}</time>'
            route.extend([f'              <li class="{classes}"{ident}>',
                          f"                <h4>{heading}</h4>", '                <ul class="trail-entries" role="list">'])
            route.extend(media_entry(row) for row in rows)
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
    drumline = read_archive(SOURCE / "marching-band-and-drumline.csv")
    hoops = read_archive(SOURCE / "hoops-band.csv")

    # Colin joined Hoops Band in 2024–25. The Double Beat clip from the
    # previous season belongs to the drumline archive.
    early_hoops = hoops.pop(155, {})
    double_beat_date = ("2024-02-28", True)
    double_beat_url = "https://www.instagram.com/illinidrumline/reel/C36wyF5s6ML"
    for row in early_hoops.get(double_beat_date, []):
        if row["video_url"].strip().rstrip("/") == double_beat_url:
            entries = drumline[155][double_beat_date]
            if not any(entry["video_url"].strip().rstrip("/") == double_beat_url for entry in entries):
                entries.append(row)

    for band, day, title, venue in HOOPS_PERFORMANCES:
        hoops[band][(day, False)].append({"video_or_event": title, "venue": venue})

    outputs = {}
    for page, seasons in [("illini-drumline", drumline), ("basketball-band", hoops)]:
        target = ROOT / "extracurriculars" / page / "index.html"
        navigation, route = render(seasons, court=page == "basketball-band")
        html = replace_block(target.read_text(encoding="utf-8"), "navigation", navigation)
        outputs[target] = replace_block(html, "route", route)
    for target, html in outputs.items():
        target.write_text(html, encoding="utf-8")
