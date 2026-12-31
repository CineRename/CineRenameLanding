---
description: "Library Audit in CineRename: check online for missing TV episodes across your library, spot naming issues, and clean leftover junk or empty folders in one click."
---

# Library Audit

The **Library Audit** module inspects an entire media library root to detect missing episodes, naming anomalies, leftover download junk, and empty folders without altering any file until you confirm.

## Online missing-episode checks

Point CineRename at your TV library folder and enable **Online missing-episode check**:

1. CineRename groups local episodes by series and season using your chosen episode order (**Aired**, **DVD**, **Absolute**, or **Alternate**).
2. It compares your on-disk inventory against TheTVDB / TVmaze episode lists.
3. Missing or unaired gaps are highlighted per season so you can see exactly which episodes are absent from disk.

::: tip Privacy
Only the parsed series title / provider ID and chosen episode order are queried online. Your local directory paths and video files never leave your machine.
:::

## One-click safe cleanup

Library Audit also identifies safe cleanup candidates:

- **Allowlisted junk files** — leftover release artifacts (such as `.url`, `.txt`, `.nfo` scene notes when enabled, `sample` clips) matched strictly against a safe allowlist.
- **Empty folders** — stale season or release directories left behind after moves or duplicate cleanup.
- **Naming & subtitle issues** — unmatched files, missing sidecar language tags, or inconsistent folder nesting.

Every cleanup action displays the exact list of files/directories first and supports moving items to the **OS Trash** when applicable.

## Related modules

- [Duplicates](/duplicates) — detect exact partial SHA-256 and multi-quality duplicates
- [Studio](/studio) — rename, edit NFOs inline, and organize folders
- [Automation Pipeline](/auto-mode) — automatic post-rename junk & empty-folder cleanup
