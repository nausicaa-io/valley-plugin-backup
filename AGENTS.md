# Backup

Backup mirrors folders to another drive, with live progress and recoverable archives.

## Decisions

- Profiles are stored in `config.json` and the small run history in `history.jsonl`, never in an owned SQLite dataset. Preserve existing values during one-time transfers outside the packaged plugin; keep dataset snapshot support for backing up other plugins.
- Profile settings have no Schedule and no Next backup. Optional archive/log locations sit above the folder pairs; at least one editable pair is always shown, with Add folder pair below the pairs.
- One Exclude field takes source-relative folder paths and file patterns; no separate Exclude folder field or Add excluded folder button. Preserve all saved rules.
- Profile actions need breathing room: Remove profile is separated from the divider and has bottom padding so it never sits against the panel edge.
- Folder pairs have one order, shared by the sidebar and Settings, and backups run in that order. Reorder by dragging a six-dot grip without a box (beside the sidebar checkbox, at the start of the Settings card head); the drop line ends in a filled accent dot on the left (8 Dec).
