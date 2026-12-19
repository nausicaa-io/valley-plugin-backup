<p align="center">
  <img src="gallery/icon.svg" width="80" height="80" alt="">
</p>

<h1 align="center">Backup</h1>

<p align="center">
  Mirror your realm and other folders to a backup drive, keep every changed or deleted file in an archive, and follow each run in the Backup panel.
</p>

<p align="center">
  <a href="https://github.com/nausicaa-io"><img src="https://img.shields.io/badge/Valley-plugin-4163e4" alt="Valley plugin"></a>
  <a href="manifest.json"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fnausicaa-io%2Fvalley-plugin-backup%2Fmain%2Fmanifest.json&query=%24.version&label=version&color=4163e4" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/nausicaa-io/valley-plugin-backup?color=4163e4" alt="License"></a>
</p>

<p align="center">
  <a href="https://github.com/nausicaa-io"><img src="https://github.com/nausicaa-io.png?size=56" width="28" height="28" alt="" align="center"></a>&nbsp;
  A plugin for <a href="https://github.com/valley-app">Valley</a> by <a href="https://github.com/nausicaa-io">nausicaa</a>
</p>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/panel.png">
  <img src="gallery/light/panel.png" alt="The Backup panel after a run: Done, 1988 copied and 8 archived in 1 sec, the next nightly backup at 02:00, and five folder pairs mirrored to the Studio Backup drive, each with its archived count">
</picture>

## Mirror folders to a drive

Each profile lists folder pairs: a **Source** and a **Destination** for each. **Backup now** copies what is new or changed, then reports how many files it copied and archived and how long the run took. Tick a pair to include it in a run; the **Archive** and **Log** rows above the list say where old versions and run logs go.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/log.png">
  <img src="gallery/light/log.png" alt="The Live log at the end of the run: the files copied from the Studio folder, its OK line with copied and archived counts, and the session summary">
</picture>

The **Live log** follows the run line by line and ends with a summary of copied, archived and failed items. You can stop a run with **Stop now**, then **Resume** it with the folders that did not finish or **Cancel** it to start over; files already copied stay.

## See every run

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/history.png">
  <img src="gallery/light/history.png" alt="Recent backups: nightly scheduled runs with their duration and counts, a manual Offsite copy, a stopped run and a failed run">
</picture>

**Recent backups** lists each run with its profile, duration and counts, and marks scheduled, stopped and failed runs. A profile with a schedule shows **Next backup** with the time of its next run in the panel.

## A profile for each drive

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/profiles.png">
  <img src="gallery/light/profiles.png" alt="The profile menu of the panel: Studio backup, Offsite copy and Manage profiles">
</picture>

Switch profiles from the picker at the top of the panel, for example a nightly drive and an offsite copy you run by hand. **Manage profiles…** opens the profile list in Settings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/settings.png">
  <img src="gallery/light/settings.png" alt="The profile editor in Settings: profile name, archive folder, log folder, master log file, archive clean-up and the first folder pair">
</picture>

In Settings each profile has a name, an optional archive folder, a log folder and a master log file, the archive clean-up switch, and its folder pairs with **Exclude** rules such as `Drafts/` or `*.tmp`.

## Your files

- **What it reads.** The **Source** folder of each ticked pair, which can be inside or outside the realm. Access to each folder outside the realm is granted to the plugin explicitly.
- **What it writes.** New and changed files go to the pair's **Destination**. Files that changed or were deleted are moved under a timestamp to `.backup-archive` in that destination, or to the profile's **Archive folder**; with **Keep deleted files** off, they are removed permanently. With **Write log** on, each run writes `<timestamp>.log` to the **Log folder** and appends one line to the **Master log file**.
- **What it keeps in the realm.** Profiles are stored in `.valley/plugins/data/backup/config.json` and the run history in `history.jsonl` in the same folder. Both stay when the plugin is removed.
- **What it refuses.** A destination inside its source or the other way round, two pairs with one destination, system folders, home folders and whole drives. A pair changes nothing when a folder cannot be read, when there is not enough free space, or when its source is empty while its backup is not.
- **Nothing leaves your computer.** Backup copies between local folders and drives and makes no network requests.

## Getting started

1. Open **Settings**, then **Backup** under the plugins.
2. Choose **+ Add profile**, enter a **Profile name**, and fill in **Source** and **Destination** of the first folder pair with **Browse…**. Add more folders with **+ Add folder pair**.
3. Open **Backup** in the left sidebar, pick the profile at the top, and choose **Backup now**. Check the result and the **Live log** before you rely on the backup.

A schedule (hourly, daily or weekly, at a set time) is part of the profile, but Settings has no field for it yet: it is set through the **Update backup profile** command. A scheduled profile runs while Valley is open; a run missed while the app was closed starts at the next launch.

## Settings

Settings → **Backup**, one page per profile.

| Setting | What it does | Default |
| --- | --- | --- |
| **Profile name** | Name shown in the panel picker and in the history. | — |
| **Archive folder** | Where changed and deleted files go. Empty keeps them in each destination's `.backup-archive` folder. | Empty |
| **Log folder** | Folder for one log file per run. | Empty |
| **Master log file** | File that gets a one-line summary after each run. | Empty |
| **Clean up old archives** | After each backup, keeps every archive for 7 days, then one per day for 30 days and one per week for 8 weeks. | On |
| **Source**, **Destination** | The two folders of a folder pair. | — |
| **Exclude** | Folders relative to Source (`nested/`) or patterns (`*.tmp`), one per Enter; × removes a rule. | None |

In the panel, the **Archive** row (**Keep deleted files**) and the **Log** row (**Write log**) switch archiving and logging for the selected profile.

## Commands

| Command | Shortcut | What it does |
| --- | --- | --- |
| **Backup now** | — | Runs the selected profile. |

The plugin also registers commands for automation, not for the command palette: **Backup progress**, **Stop backup**, **List backup profiles**, **Read backup profile**, **Create backup profile**, **Update backup profile**, **Delete backup profile**, **Check backup profile**, **Read backup history**, **Remove backup history entry**, **Preview backup retention**, **Apply backup retention**, **Preview backup restore** and **Restore backup mapping**. Restoring a folder pair from its backup works through these restore commands and the matching Workflow steps, each with a preview first; the panel has no restore button.

## Troubleshooting

- **Folder not found. Skipped.** The source or destination of that pair does not exist, for example because the drive is not connected. Connect the drive or fix the path in Settings; the pair stays ticked for later runs.
- **None of the selected folders were found.** No ticked pair had both folders available. Check the paths in Settings.
- **Waiting: …** A scheduled profile is due but its drive is not connected. The run starts once the drive is back, and the notification **Backup waiting for drive** is shown once per scheduled run.
- **Select at least one folder to back up.** Tick at least one folder pair in the panel.

---

## About this repository

Backup is an external Valley plugin (manifest API 5, version in `manifest.json`). It owns its copy, restore, retention, history and translation logic. Its sandboxed background engine uses generic SDK storage grants and dataset snapshots; Valley contains no Backup or mirror engine. Source and destination access require explicit grants, and resources are revoked when the plugin stops. Existing profiles, logs and ordinary files keep their paths.

### Behaviour reference

- Profiles hold folder pairs, an optional archive folder, log folder and master log file, the retention switch and an optional schedule (off, hourly, daily or weekly). Settings edits everything except the schedule, which is set through the profile commands.
- A scheduled profile runs while Valley is open. A run missed while the app was closed runs at the next launch, and one waiting for an unplugged drive (a destination under `/Volumes`, `/mnt` or `/media` whose drive is not mounted) starts once the drive is connected.
- Progress is shown by items and bytes. **Stop now** stops a run; **Resume** continues with the folders that did not finish and **Cancel** forgets the stopped run. Files already copied or archived stay.
- Changed and deleted files are kept under a timestamp in the destination's `.backup-archive` folder, or in the profile's archive folder. Restoring a folder pair from its backup works through the **Preview backup restore** and **Restore backup mapping** commands (and the matching Workflow steps), with a preview first; the panel has no restore button.
- **Clean up old archives** keeps every archive for 7 days, then one per day for 30 days and one per week for 8 weeks.
- The run history records copied, archived and failed items, including scheduled, stopped and interrupted runs.
- Profile settings stay in `config.json` and run history in `history.jsonl` under `.valley/plugins/data/backup/` when the plugin is reinstalled or removed.

### Panel and folder rules

Rename each folder pair with its name field. Add folder paths relative to Source and file patterns in **Exclude**, one rule at a time with Enter (for example `cache/` or `*.tmp`), and remove a rule with ×.

The Backup panel shows every folder pair of the selected profile, each with a checkbox that includes it in runs and folder buttons that show its source and destination in the file manager; the **Archive** and **Log** option rows sit above them. Before a manual run, every ticked folder's source and destination must exist; a pair with a missing folder is skipped for that run with **Folder not found. Skipped.**, and its saved tick stays. Scheduled runs keep waiting for a missing drive. The **Archive** row (**Keep deleted files**) moves changed and deleted destination files to the archive; turned off, they are removed permanently. The **Log** row (**Write log**) writes the run log and master log; turned off, neither is written.

A destination cannot sit inside its source, or the other way round, two pairs cannot share a destination, and system folders, home folders and whole drives are refused. Archive and log folders placed inside a source or destination are excluded from the mirror automatically. A run changes nothing in a folder pair when any folder cannot be read, when there is not enough free space, or when the source is empty while its backup is not.

## Installation

Backup is installed from its GitHub repository. In Valley, open Settings → **Plugins** → **GitHub**, choose **Add plugin**, paste `https://github.com/nausicaa-io/valley-plugin-backup` into **Repository URL** and choose **Check repository**. Pick a branch under **Branch** (normally `main`) and choose **Install**. The repository includes the compiled plugin, so installation needs neither Git nor npm. Updates and branch changes are applied only when you choose them on the plugin's detail page; **Remove installation** keeps your profiles and history. Once Backup is listed in the Valley Community marketplace, it can also be installed from Settings → **Plugins** → **Community** with **Search community**.

Requires Valley desktop 0.1.0 or later and plugin API v5.

## Development

Use Node 24.19.0 and npm 11.17.0. Run `npm ci` and `npm run check` in this directory. The package owns its dependencies, tests, localization, and vendored SDK/tool/testkit archives; no Valley app checkout is required. `npm run check` validates imports, types, tests, and builds `runtime/index.js`. Commit rebuilt runtime files with source changes.

The package owns `locales/en.json`, `de.json`, `es.json`, `fr.json`, and `zh-CN.json`. Identity translations use `manifest.name` and `manifest.description`, including while disabled; fallback stays within the package's English catalog. Authors and their URLs are paired arrays.

The gallery pictures in `gallery/` are captured from a demo realm with invented content; `tests/showcase/shots.json` lists the steps. The displayed folder paths in them are rewritten to neutral examples (`/Volumes/Studio Backup`, `/Users/studio/…`).

## Workflow integration

The backend explicitly registers its supported blocks through `registerWorkflowContribution`. Workflow calls the owning operations with their original authentication, cancellation, grants, revisions, and receipts. The catalogue publishes Draft-07 parameter and port contracts; credential administration and approval bypasses are excluded. Workflow availability is configured separately in Workflow → Plugins. Existing account, connection, and profile settings remain owned by this plugin.

Workflow output collections are explicit: `profile.list` → `$.profiles`, `profile.check` → `$.issues`. Selectors are relative to each execution item's `json`. Profile checking deliberately exposes its complete findings array. Run receipts, prune results and restore plans contain optional or competing issues, dropped paths, errors, creates, updates, deletes and skipped paths, so they have no collection selector.

## When the backend runs

The Backup backend starts on first use and stops after ten idle minutes. A saved schedule keeps one host wake time for the next due run instead of a check every minute; settings changes and system resume wake it too.

## License

MIT — see [LICENSE](LICENSE).
