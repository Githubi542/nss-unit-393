# Data preservation and migration rules

1. Keep `STORE='nss393-unit-v1'` unchanged.
2. Keep the legacy migration source order and one-time migration marker unchanged unless a separately reviewed migration is implemented.
3. Never call `localStorage.clear()` or delete the app's IndexedDB databases as a repair shortcut.
4. Export a JSON backup before major releases, imports, restores or website-to-APK migration.
5. The main NSS data and reminder data are separate local collections; include both in export/import and verify round-trip behavior.
6. A preview hostname has separate browser storage. An empty preview is not evidence that production data has disappeared.
7. Android updates must retain application ID `in.nssunit393.app` and the same release signing certificate. Never uninstall to update; uninstalling deletes app-private data.
8. Never store actual volunteer records, photographs, backups, tokens, `.env` files or keystores in Git.

## Restore procedure

- Export a fresh backup from the existing production app.
- Open the new release on a test profile or preview origin.
- Restore a copy of the backup and compare volunteer slots, attendance, tasks, diary, records, calendar notes, batches/action plans and reminders.
- Only promote after the round-trip and fixed-slot profile tests pass.


## Existing local-backup capability

- NSS Discovery progress is stored separately at `nss393-discovery-progress-v1`.
- Editable directory structure is stored separately at `nss393-directory-v1`; directory photos are stored in IndexedDB database `nss393-discovery-media-v1`, store `photos`.
- Notification preferences use `nss393-notification-settings-v1`.
- Folder auto-backup preference uses `nss393-folder-autobackup-v1`.
- None of these keys replace or clear the primary `nss393-unit-v1` workspace or the existing reminder key.
- The optional periodic backup only writes to a previously selected folder when the browser still grants access. It is not a cloud upload. A future cloud backup must use authenticated per-unit accounts, encryption in transit and at rest, explicit opt-in, access controls, retention/deletion, and a tested restore path before volunteer information is uploaded.
