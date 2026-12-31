---
description: "Subtitle management in CineRename: automatic OpenSubtitles hash matching, multi-language downloads, sync verification and sidecar renaming."
---

# Subtitles

CineRename integrates a module dedicated to **searching, previewing, downloading, and adjusting external subtitles** via [OpenSubtitles](https://www.opensubtitles.com/).

## What is it for

### Integrated Viewer

Before downloading, the **Show** button opens an integrated text player.
You can read the lines, inspect timestamps, and use the search bar to find a specific keyword before you save a candidate next to the video.

![Subtitle viewer](/assets/img/subtitle-visualizer.webp)

## Naming options

1. **Video hash** — CineRename calculates the standard OpenSubtitles fingerprint (`OSDb hash`) on the first and last MBs of the file.
2. **Metadata fallback** — if no useful candidate is found via the hash, CineRename searches by title, original title, localized title, season/episode and known IDs when available.
3. **Preview and download** — you can inspect a candidate before downloading it.
4. **Plex-friendly naming** — `My Movie (2023).en.srt` next to the `.mkv`, which allows Plex / Jellyfin to attach them automatically.

## Configuration

In **Preferences → Sources and subtitles**:

- **Preferred language** — `en`, `fr`, `es`, `ja`... (ISO 639-1 codes)
- **Fallback languages** — if the primary one is not found
- **Hearing impaired** — whether or not to include SDH subtitles
- **Limit per file** — only download one `.srt` or multiple versions

## OpenSubtitles API Key

CineRename bundles a default API key, sufficient for common use. For larger volumes or to obtain a dedicated quota:

1. Create an account on [OpenSubtitles](https://www.opensubtitles.com/).
2. Retrieve your personal API key.
3. Enter it in **Preferences → Sources and subtitles → OpenSubtitles**, or via the `CINERENAME_OPENSUBTITLES_API_KEY` environment variable.

See [API Providers](/providers) for full resolution details.

## Recommended workflow

1. Rename videos first with the **Studio** (official titles = better OpenSubtitles hits).
2. Run the **Subtitles** module on the same folder.
3. Launch Plex / Jellyfin → all subtitles are already properly named and recognized.

## Integrated subtitle viewer

Each local subtitle listed in the Subtitles Studio exposes a **View** button. It opens a window that:

- Parses the `.srt` or `.vtt` file on the Rust side (UTF-8 + BOM, Latin-1 fallback)
- Strips markup (`<i>`, `<b>`, `{\an8}`) for clean display
- Displays the lines with their timestamps (`HH:MM:SS.mmm → HH:MM:SS.mmm`)
- Allows live text filtering (useful for verifying a specific line is there)
- Announces the total duration and the number of parsed lines

Handy for checking that a subtitle is not desynced or truncated before deploying it to the entire library.

## Upload a local subtitle to OpenSubtitles

If you have a subtitle that you have retranslated or resynced, you can share it directly with the community:

1. In the Subtitles Studio, click on the **Send** button next to a local subtitle
2. Fill in the **language code** (ISO 639-1: `en`, `fr`, `es`...), the **hearing impaired** flag, the **release** name and an optional comment for moderation
3. Validate — the app connects to OpenSubtitles (Bearer token login), base64 encodes the file and POSTs it to `/api/v1/upload`

::: warning OpenSubtitles account required
Uploading requires **API key + user account** (login + password) in **Preferences → Sources and subtitles → OpenSubtitles**. The default bundled API key is not enough — you need an account that has accepted the OpenSubtitles contributor terms.
:::

When the upload succeeds, CineRename displays the public URL of the subtitle page (clickable to open in the browser).

## Known limitations

- **Forced subtitles** are not automatically distinguished. You may sometimes need to manually rename to `.forced.srt` for Plex.
- **Subtitle sync is not guaranteed**. Hash matches are usually the best signal, but some releases still need a different candidate, an offset, or a drift adjustment.
- **Lesser-known anime** sometimes has few or no OpenSubtitles matches. CineRename can use anime metadata to improve title queries, but it cannot create subtitles when none exist.
- **Embedded subtitles** within the `.mkv` are not extracted; CineRename only adds external `.srt` files.

## Additional providers: Podnapisi & SubDL

Beyond OpenSubtitles, CineRename supports **Podnapisi** and **SubDL** in **Preferences → Sources and subtitles**:

- Enable one or several subtitle providers in priority order for better coverage on European releases, older films, and anime.
- Personal API keys (e.g., SubDL) are stored securely in your OS keychain.

## Embedded subtitle track detection & batch download

- **Skip videos that already have matching tracks** — using its native MKV/MP4/WebM probe, CineRename inspects embedded subtitle tracks inside video containers and flags languages that are already embedded so you don't download redundant `.srt` files.
- **Batch subtitle download** — select an entire movie folder or TV season in the Subtitles workspace to search and download matching sidecars in one pass.

## Framerate (FPS) conversion & timing offset

When a subtitle drifts gradually out of sync (for example a `25 fps` PAL subtitle paired with a `23.976 fps` Blu-ray release), use CineRename's built-in **FPS converter**:

- Convert between `23.976`, `24`, `25`, `29.97`, and `30 fps` directly in native Rust.
- Combine FPS rescaling with a constant millisecond offset (`+ms` / `-ms`) and preview adjusted cues before saving.
- You can also test quick conversions in your browser with the [free online Subtitle FPS Converter](https://cinerename.app/tools/subtitle-fps-converter).
