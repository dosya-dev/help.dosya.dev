---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "en",
  "revision": 1,
  "title": "Back up a folder with the dosya CLI",
  "summary": "Set up an upload-only sync pair, run it on a schedule, read its exit code and JSON result, and prove the backup with dosya verify.",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Reviewed locally on 2026-12-11 against apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/sync/engine.ts, apps/cli/src/compare.ts and apps/cli/tests/unit/backup-ready-2026-12-11.test.ts for CLI 1.2.0. Production commands were not executed.",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "dosya cli backup",
    "scheduled backup",
    "push-safe sync",
    "dosya verify",
    "cron backup cloud storage",
    "Dosya help"
  ]
}
---
The dosya CLI can keep an off-site copy of a folder on a schedule. The setup below uses a sync pair in **push-safe** mode, which uploads new and changed files and never deletes anything on dosya, then checks the copy with `dosya verify`. It needs CLI 1.2.0 or later; run `dosya --version` to check.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="Four workflow panels show adding a push-safe sync pair, scheduling dosya sync run, reading exit codes 0, 6 and 1, and proving the copy with dosya verify." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The diagram covers adding a push-safe pair, scheduling the run, reading its exit code and proving the copy with <code>dosya verify</code>. <a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Sign the CLI in on the machine that holds the folder with a [Backup API key](/developers/api-key-backup). It can upload and check files but cannot delete or share them.
- Pick the destination folder in dosya, for example `ws_example:Backups/Archive`. The pair copies the local folder's contents into it.
- Decide how often the job runs. A nightly run suits most folders; the first run takes longest because every file is new.

## Steps

1. Add the pair with `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe`, then note the pair ID that `dosya sync list` shows.
2. Run `dosya sync run --dry-run` to see the plan, then `dosya sync run` once by hand and wait for it to finish the first upload.
3. Schedule `dosya sync run --json` with cron, launchd or Task Scheduler, using the absolute path of the `dosya` binary and saving stdout to a log file.
4. Have the job act on the exit code: 0 means everything was uploaded, 6 means part of the run failed and should be retried, and 1 means nothing could be done.
5. Run `dosya verify --pair <pair-id>` after the first full run, and then weekly, to compare every local file with the copy on dosya by SHA-256.
6. Treat a verify exit of 6 as an incomplete backup: rerun `dosya sync run`, then verify again until it exits 0.

## Schedule examples

On Linux or macOS with cron, a nightly run at 02:30 looks like this:

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

On macOS, launchd can run the same command from a LaunchAgent with `StartCalendarInterval`. On Windows, Task Scheduler can start `dosya.exe sync run --json` and record the task's last result, which is the exit code.

## What push-safe does

A push-safe pair uploads files that are new locally and uploads a changed file as a new version of the copy on dosya. It never deletes, renames or moves anything on dosya, so a file you delete or rename locally stays in the backup under its old name. A file deleted on dosya by someone else is uploaded again on the next run, as long as its folder still exists there; if the whole folder was removed, the run reports those files instead of re-creating the folder. If you also want local deletions mirrored, that is the **push** mode, and it needs a key that can delete.

Use `--exclude '<glob>'` when adding the pair, or a `.dosyaignore` file in the folder, for caches and temporary files. Add `--one-file-system` when the folder is a whole disk, so mounted drives and system folders are skipped.

## Reading the result

With `--json`, the run prints one object per pair. Its `status` is `ok`, `partial` or `failed`, `failures` lists each problem with the server's reason, and `files` lists every planned action with its path and `done` or `failed`. To list the files that did not make it:

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify` reports files as identical, same size only (dosya has not hashed that file yet), different, missing on dosya, or only on dosya. Files only on dosya are normal for push-safe, because local deletions are kept. Add `--strict` when the job must also fail on size-only matches and extra files.

## Expected result

The scheduled run exits 0, its JSON shows `"status": "ok"`, and `dosya verify --pair <pair-id>` exits 0 with every local file reported as identical.

## Troubleshooting

**The run exits 6 every night.** Read `failures` in the JSON. A file that changes while it is being read, or one the workspace's upload rules refuse, fails each time until the cause is fixed.

**`dosya verify` lists many files as same size only.** Some uploads, such as large multipart files, are hashed in the background after they arrive. Run verify again later; the count goes down as hashing finishes.

**The scheduled run cannot find its credential.** The job runs as a different user or with a different home folder. Sign in as that user, or pass the key through the `DOSYA_API_KEY` environment variable from the scheduler's secret store.

**A file was overwritten by mistake.** Open the file in dosya and restore the earlier version from its version history with your own account.

## Related guides

- [Create a backup API key](/developers/api-key-backup)
- [Handle Dosya CLI exit codes](/developers/cli-handle-exit-codes)
- [Verify a scheduled CLI job](/developers/cli-verify-scheduled-job)
- [Upload a directory with the Dosya CLI](/developers/cli-upload-directory)
