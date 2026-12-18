---
{
  "articleId": "hc-kopia-backup",
  "locale": "en",
  "revision": 1,
  "title": "Back up with Kopia to dosya",
  "summary": "Create an encrypted Kopia repository in a dosya workspace over S3, take snapshots, verify them and restore files.",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json and the existing guides s3-connect, nas-backup, duplicati and api-key-backup. The Kopia commands follow Kopia's own S3 flags and were not run against production; whether a Backup key can complete a Kopia snapshot was not tested.",
  "related": [
    "hc-restic-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "kopia",
    "kopia s3",
    "kopia backup to dosya",
    "kopia repository create s3",
    "kopia restore",
    "kopia maintenance",
    "encrypted backup s3 compatible"
  ]
}
---
Kopia takes encrypted, deduplicated snapshots of your folders and can run from the command line or the KopiaUI app. dosya holds the repository as ordinary files in a workspace, reached through our S3 gateway. Kopia keeps the repository password and the snapshot policies, and we cannot recover a repository whose password is lost.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="Four panels show creating S3 credentials, creating the Kopia repository, taking a snapshot and restoring it to a test folder." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopia connects to s3.dosya.dev with the workspace as the bucket and a prefix that keeps each repository in its own folder. <a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- In the destination workspace, open **Integrations → S3**. Under **Connection settings**, copy the lowercase bucket name beginning with `ws-`. It reaches the same workspace as the ID beside **Bucket**.
- Give Kopia the host `s3.dosya.dev` as its endpoint. Kopia takes a bare host name, so `api.dosya.dev/s3` will not work here.
- Check that the computer's clock is accurate, since signed requests fail when it drifts.
- Do not set `--retention-mode` or `--retention-period`. Those need S3 Object Lock, which our gateway does not offer.

## Which key permission to use

Kopia deletes objects as part of routine work: its maintenance, which it also starts on its own after snapshots, removes index and data blobs that are no longer needed. A **Backup** key refuses every delete, so use **Full access**, allowed only for **S3 gateway** and pinned to the backup **Workspace**.

## Steps

1. Open **Profile → API keys → New API key**, choose **Full access**, then under **Restrictions and expiry** pick **Only the ones I pick**, **S3 gateway** and the workspace. Select **Generate key**.
2. Expand the new key, select **Enable** beside **S3 credentials**, and copy the **Access key ID** and **Secret access key** before closing the dialog.
3. Create the repository, replacing the bucket and credentials with yours:

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. Choose a repository password when asked and keep a copy away from this computer.
5. Take a snapshot with `kopia snapshot create ~/Documents`, then run `kopia snapshot verify` to read it back.
6. Find the snapshot ID with `kopia snapshot list ~/Documents`, restore it with `kopia restore <snapshot-id> ~/kopia-restore-test`, and open some of the files.

On another computer, use `kopia repository connect s3` with the same flags and the same password to reach the repository.

## Retention and storage

Kopia applies its own retention policy, set with `kopia policy set`. When maintenance removes blobs, they move to the workspace's Trash and keep counting toward storage until they are purged: after seven days for a Free plan owner, or 30 days on a paid plan. A few small Kopia files are rewritten often, and each rewrite keeps an earlier copy in that file's version history.

Leave the repository folder to Kopia. Moving, renaming or deleting its files in dosya can make snapshots unreadable. If commands fail with `SlowDown` or HTTP 429, pause and run fewer jobs at once.

## Expected result

`kopia snapshot list` shows the snapshot, `kopia snapshot verify` finishes without errors, and the restored files open. In Files, the repository appears under `kopia/laptop` in the workspace.

## Related guides

- [Back up with restic to dosya](/integrations/restic-backup)
- [Connect an S3-compatible client](/integrations/s3-connect)
- [Choose read, upload, backup or full API-key permission](/developers/api-key-scopes)
- [Understand automatic trash retention](/files/trash-retention)
