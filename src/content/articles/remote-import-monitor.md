---
{
  "articleId": "hc-remote-import-monitor",
  "locale": "en",
  "revision": 1,
  "title": "Monitor or cancel a cloud import",
  "summary": "Follow the sidebar progress ring and Imports table, inspect files that arrived with errors, and stop a queued or running remote cloud copy.",
  "category": "integrations",
  "articleSlug": "remote-import-monitor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Source-reviewed locally on 2026-11-08 against apps/web/src/components/layout/rclone-import-indicator.tsx, apps/web/src/components/rclone-import/import-jobs-table.tsx, apps/web/src/components/rclone-import/form-model.ts, apps/api/src/pages/api/rclone/jobs/[id]/cancel.ts, apps/api/src/lib/rclone-import/jobs.ts and apps/rclone-worker/src/runner.ts. Checked controls, labels and applicable restrictions in source. No real cloud account, live import or physical device was tested.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "cloud import progress",
    "cancel remote import",
    "done with errors"
  ]
}
---
A remote import continues on dosya's servers after you close its page. The terminal output described in the [local rclone guides](/integrations/rclone) does not monitor this job.

## Steps: follow progress

1. Look for the progress ring beside **Integrations** in the sidebar while an import is active. Hover over it to see the active imports. Before a total is known, it can show a spinner instead of a percentage.
2. Open **Integrations → Import from another cloud** in the same workspace and scroll to **Imports**. The table lists your imports with their source, status, progress and start time.
3. Check the file count and transferred size as well as the status. A percentage alone does not confirm that every file arrived.

| Status | What to check |
| --- | --- |
| Waiting | The copy is queued and has not started transferring. |
| Copying | Files are arriving. The progress bar may be indeterminate until the total is known. |
| Done | Open the destination and check the copied files. |
| Done with errors | Some files failed. Check the failed count and use **Details** if it is shown. |
| Failed | Read the reason and **Details** before starting another import. Files copied before the failure may still be present. |
| Cancelled | The job has stopped. Inspect the destination for files that arrived before cancellation. |

For **Done** or **Done with errors**, **Open folder** appears when files were copied. Use it to check the destination. For other statuses, open the chosen destination from **Files**.

## Cancel a copy

Select **Cancel** on the queued or copying row. A running job can show **Cancelling…** while it stops. Wait for the final status before treating the operation as stopped.

Cancellation does not undo completed copies or remove files that have already arrived. It also does not delete the source files. Check the destination before deciding whether to remove anything yourself.

## Handle a partial result

Keep the successfully copied files while checking the error. Confirm the source path, credentials and available allowance, then follow [Fix a failed cloud import](/integrations/remote-import-troubleshoot). Do not assume **Done with errors** means the whole source has been imported.

## Expected result

The Imports row reaches a final status and reports what was copied. A cancelled job stops further copying, while files already completed remain in the destination.

## Related guides

- [Start a cloud import](/integrations/remote-import-start)
- [Fix a failed cloud import](/integrations/remote-import-troubleshoot)
- [Run rclone on your computer](/integrations/rclone)
