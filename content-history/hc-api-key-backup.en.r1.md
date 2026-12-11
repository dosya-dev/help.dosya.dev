---
{
  "articleId": "hc-api-key-backup",
  "locale": "en",
  "revision": 1,
  "title": "Create a backup API key",
  "summary": "Create a Backup key for unattended backups: it reads, uploads and adds new versions, and is refused for deleting, renaming, moving or sharing.",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Reviewed locally on 2026-12-11 against apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts, apps/api/src/lib/s3/operations/backup-scope.unit.test.ts and apps/api/migrations/0553_api_key_backup_scope.sql. Production status: the Backup permission is live; the examples were not run against the live service for this revision.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "backup API key",
    "api key backup permission",
    "append-only key",
    "unattended backup",
    "Dosya help",
    "cloud storage API"
  ]
}
---
A **Backup** key is meant for a job that runs without anyone watching: a nightly `dosya sync`, a NAS task, or your own script. It can read, upload and add new versions of files, so the job can send changed files and then check its own work. It cannot delete, trash, rename, move, copy or share anything, so a broken or stolen job credential cannot wipe or leak what is already stored.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="Four workflow panels show choosing Backup in the key form, limiting the key to the backup workspace, running one upload and one listing, and confirming a delete is refused." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The diagram covers choosing Backup, limiting the key, proving the job can upload and read, and proving it cannot delete. <a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## When to choose Backup

The card in the key form reads **Read, upload and add new versions. Cannot delete, rename, move or share.** Compare it with the neighbouring choices:

- **Upload only** adds new files but cannot list anything, and it refuses an upload that would replace a live file. A job using it cannot skip files that are already there or check its result.
- **Backup** can list and download, upload new files, re-upload a changed file as a new version, and create folders. The `dosya sync` routes and `dosya upload --skip-existing` work with it.
- **Full access** can also delete, rename, move and share. Keep it for people and tools that manage files, not for a scheduled copy job.

## Steps

1. Open **Profile → API keys**, select **New API key**, and name the key after the job and the machine it runs on, for example `nas-nightly-backup`.
2. Under **What can it do?**, choose **Backup**. The form starts on **Full access**, so check that Backup is the selected card.
3. Open **Restrictions and expiry**. Pin the workspace the backup writes to, allow only the protocols the job uses, and add an IP allowlist when the machine has a fixed address.
4. Select **Generate key**, copy the secret while it is displayed, and store it where the job reads it, such as `dosya auth login` on that machine or the job's secret store.
5. Run one real upload with the key, then list the destination folder with the same key and confirm the new file appears with the expected size.
6. Try one harmless removal, such as `DELETE /api/files/<test-file-id>` on a test file, and require the refusal `This credential's scope is 'backup' and cannot perform DELETE …`. Then delete the test file with your own account.

## What the key can and cannot do

Over REST, a Backup key may call every read route, every `/api/upload/*` route, `POST /api/folders`, and the sync routes `/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` and `/api/sync/chunks/*`. Over WebDAV and S3 it may read and write objects; a write to an existing path becomes a new version. SFTP follows the REST rules.

It is refused for delete and trash, emptying the trash, restoring an old version over the current one, rename, move and copy (including WebDAV MOVE and COPY and S3 CopyObject), locking or hiding files, share links, members, roles, invites, workspace settings, billing and API key management. A route that dosya adds later is treated as Full access until it is classified, so a new feature never quietly widens a Backup key.

## Version history

Every re-upload of a changed file keeps the previous bytes in the file's version history. Each workspace keeps a limited number of versions per file, so a job that re-uploads one file many times eventually pushes its oldest version out. A Backup key cannot restore a version; restore it with your own account from the file's history.

## Expected result

The job uploads and lists with the new key, the deliberate delete is refused with the scope message, and nothing in the workspace can be removed or shared through this credential.

## Troubleshooting

**`This credential's scope is 'backup' and cannot perform …`.** The job tried something a backup does not need, such as removing files it deleted locally. Use a sync mode that never deletes on dosya, such as `push-safe`, or keep that step for a person with a Full access key.

**A same-name upload created a new version instead of a new file.** That is the Backup behaviour. Use an Upload only key when every upload must create a separate file.

## Related guides

- [Create and manage an API key](/developers/api-key)
- [Choose key scopes](/developers/api-key-scopes)
- [Back up a folder with the dosya CLI](/developers/cli-backup-folder)
