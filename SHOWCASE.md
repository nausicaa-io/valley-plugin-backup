# Backup

## Mirrored backups with a full archive

Mirror your realm and other folders to a backup drive, keep every changed or deleted file in an archive, and follow each run in the Backup panel.

![The Backup panel after a run: Done, 1988 copied and 8 archived in 1 sec, the next nightly backup at 02:00, and five folder pairs mirrored to the Studio Backup drive, each with its archived count](gallery/dark/panel.png)

## Mirror folders to a drive

Each profile lists folder pairs: a **Source** and a **Destination** for each. **Backup now** copies what is new or changed, then reports how many files it copied and archived and how long the run took. Tick a pair to include it in a run; the **Archive** and **Log** rows above the list say where old versions and run logs go.

![The Live log at the end of the run: the files copied from the Studio folder, its OK line with copied and archived counts, and the session summary](gallery/dark/log.png)

The **Live log** follows the run line by line and ends with a summary of copied, archived and failed items. You can stop a run with **Stop now**, then **Resume** it with the folders that did not finish or **Cancel** it to start over; files already copied stay.

## See every run

![Recent backups: nightly scheduled runs with their duration and counts, a manual Offsite copy, a stopped run and a failed run](gallery/dark/history.png)

**Recent backups** lists each run with its profile, duration and counts, and marks scheduled, stopped and failed runs. A profile with a schedule shows **Next backup** with the time of its next run in the panel.

## A profile for each drive

![The profile menu of the panel: Studio backup, Offsite copy and Manage profiles](gallery/dark/profiles.png)

Switch profiles from the picker at the top of the panel, for example a nightly drive and an offsite copy you run by hand. **Manage profiles…** opens the profile list in Settings.

![The profile editor in Settings: profile name, archive folder, log folder, master log file, archive clean-up and the first folder pair](gallery/dark/settings.png)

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

[repository]: https://github.com/nausicaa-io/valley-plugin-backup
