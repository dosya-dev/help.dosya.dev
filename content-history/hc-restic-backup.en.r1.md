---
{
  "articleId": "hc-restic-backup",
  "locale": "en",
  "revision": 1,
  "title": "Back up with restic to dosya",
  "summary": "Create an encrypted restic repository in a dosya workspace over S3, run backups, check the repository and restore files.",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json and the existing guides s3-connect, nas-backup, duplicati and api-key-backup. The restic commands follow restic's own S3 options and were not run against production; whether a Backup key can complete a restic backup was not tested.",
  "related": [
    "hc-kopia-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "restic",
    "restic s3",
    "restic backup to dosya",
    "restic repository",
    "restic init s3 endpoint",
    "restic restore",
    "encrypted backup s3 compatible"
  ]
}
---
restic is a command-line backup program that encrypts your data before it leaves the computer. dosya stores the repository as ordinary files in a workspace, reached through our S3 gateway. restic keeps the password, the snapshots and the retention rules, so keep that password safe: we cannot open the repository without it.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="Four panels show creating S3 credentials, setting restic environment variables, running a backup and restoring a test folder." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>restic talks to s3.dosya.dev, with the workspace as the bucket and a folder of your choice as the repository. <a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- In dosya, open **Integrations → S3** in the destination workspace. Under **Connection settings**, copy the lowercase bucket name that starts with `ws-`. It opens the same workspace as the ID shown beside **Bucket**.
- Use the endpoint `s3.dosya.dev`, not `api.dosya.dev/s3`. restic reads the first part of the path as the bucket, so the `/s3` form would be taken as a bucket named `s3`.
- Make sure the computer's clock is correct. A clock that is off by several minutes makes every signed request fail.

## Which key permission to use

restic deletes files during normal work. It removes its own lock files after every command, and `forget --prune` deletes data that no snapshot needs. A **Backup** key cannot delete anything, so choose **Full access** and limit it instead: allow only **S3 gateway** and pin the destination **Workspace**.

## Steps

1. Open **Profile → API keys → New API key**, choose **Full access**, and under **Restrictions and expiry** select **Only the ones I pick**, **S3 gateway** and your workspace. Select **Generate key**.
2. Expand the key's row, select **Enable** beside **S3 credentials**, and save the **Access key ID** and **Secret access key**. The secret is shown only once.
3. In a terminal, set the connection details. Replace the bucket and folder with your own:

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. Create the repository with `restic -o s3.bucket-lookup=path init`. Choose a password when asked and store it outside this computer.
5. Back up a folder with `restic -o s3.bucket-lookup=path backup ~/Documents`, then run `restic -o s3.bucket-lookup=path check` to confirm the repository is readable.
6. Restore into an empty folder with `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test` and open a few of the restored files.

## Retention and storage

To thin out old snapshots, run for example `restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune`. Files restic deletes go to the workspace's Trash and still count toward storage until they are removed for good, after seven days on a Free plan or 30 days on a paid plan. Leave room for this.

Let restic manage the repository. Renaming, moving or deleting files inside the repository folder in dosya can break it. If a run fails with `SlowDown` or a 429 status, wait and try again with fewer parallel jobs.

## Expected result

`restic snapshots` lists your backup, `restic check` reports no errors, and the restored files open normally. The repository folder appears under `restic/laptop` in the workspace in Files.

## Related guides

- [Back up with Kopia to dosya](/integrations/kopia-backup)
- [Connect an S3-compatible client](/integrations/s3-connect)
- [Choose read, upload, backup or full API-key permission](/developers/api-key-scopes)
- [Understand automatic trash retention](/files/trash-retention)
