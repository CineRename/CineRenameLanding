---
description: "Duplicate video cleanup with CineRename: compare resolutions, bitrates, audio codecs and remove inferior copies safely across your library."
---

# Duplicates

The **Duplicates** module scans your library to spot multiple copies of the same movie or episode, and helps you free up space by keeping only the best version.

## How it works

1. You point to a folder (or several).
2. CineRename indexes all video files, calculates a quality score, and groups them by media identity (title + year for movies, series + season + episode for series).
3. The result is displayed by **clusters**: one cluster = multiple files pointing to the same content.

![Duplicates clusters preview](/assets/img/duplicates-clusters.webp)

## The quality score

Each file receives a score based on:

- **Resolution** — 4K > 1440p > 1080p > 720p > 480p
- **Codec** — HEVC/AV1 (efficiency) with penalty for older codecs
- **Source** — BluRay > WEBRip > HDTV > DVDRip
- **Bitrate** — bonus for high bitrates at equal resolution
- **Audio** — DTS-HD MA / TrueHD > DTS / DD+ > AC3 / AAC
- **Size** — to break ties at equal technical quality

The file with the highest score is marked **Keep**, the others **Candidates for deletion**.

::: tip No automatic deletion
No file is ever deleted without your explicit consent. The module only **proposes**.
:::

## Context menu

On each row of the cluster, **right-click** opens:

- **Open location** — Native Finder / Explorer / Files manager
- **Play video** — launches your default player
- **Force keep** — marks this file as "to keep" (overrides scoring)
- **Force delete** — marks for deletion
- **Exclude from cluster** — if CineRename incorrectly grouped it

## Keyboard shortcut

| Action | Windows / Linux | macOS |
| --- | --- | --- |
| Scan the current Studio batch | <kbd>Ctrl</kbd> + <kbd>F</kbd> | <kbd>Cmd</kbd> + <kbd>F</kbd> |

## Exact SHA-256 duplicate matching

In addition to multi-quality media clusters (e.g., 1080p vs 4K), CineRename computes fast **partial SHA-256 fingerprints** to spot byte-identical copies—even when they sit in different folders or carry completely different filenames. Exact matches are clearly badged in the cluster view so you can remove redundant copies with confidence.

## Duplicate deletion (OS Trash & permanent delete)

When you choose to clean up candidate files, CineRename lets you choose between:

1. **Move to OS Trash (recommended)** — sends selected duplicates safely to the macOS Trash, Windows Recycle Bin, or Linux FreeDesktop Trash so you can restore them anytime.
2. **Permanent delete** — atomically unlinks the file directly from storage (for example on network shares without a trash folder) after an explicit confirmation prompt.

::: tip Safe by default
Use **Move to OS Trash** whenever cleaning local drives. Permanent deletion remains irreversible and is not tracked in rename History, so always review your selection before confirming.
:::

## Best practices

- **Always rename first** — otherwise CineRename struggles to match `MovieX.1080p.x264-GROUP.mkv` with `MovieX.4k.HDR.mkv` because the names don't look alike.
- **Run a dry-run** first — explore the clusters, tweak the overrides, and only then delete.
- **Check multiple editions** — for movies, "Director's Cut", "Extended", "Theatrical" are **not** considered duplicates if explicitly named.

## Known limitations

- For **multi-discs** (a movie split into `Movie - cd1.mkv` + `Movie - cd2.mkv`), CineRename groups them correctly only if the `cd1`/`cd2` or `part1`/`part2` convention is respected.
- For **mixed archives** (zips containing multiple versions), you must first extract or use the Studio to normalize them.
