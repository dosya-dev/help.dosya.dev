---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "en",
  "revision": 6,
  "title": "Cancel a cloud import before it transfers",
  "summary": "Exit the provider picker before a job exists, understand what Cancel clears, and verify that no cloud discovery or file transfer has started.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Source-reviewed locally on 2026-10-14 against apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/stores/cloud-imports.ts, apps/api/src/pages/api/cloud/imports/index.ts. Production behavior for “Cancel a cloud import before it transfers” was not exercised; this revision is awaiting publication. Narrow submission-boundary correction checked 2026-10-22 against apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/stores/cloud-imports.ts and apps/api/src/pages/api/cloud/imports/index.ts: the server inserts the job before returning success, and the browser raises the start toast only after the create promise resolves. Missing feedback is not proof of no job after submission. Provider-specific import-button labels were also verified in the three provider integration pages. The full-article lastReviewed date is unchanged.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "cloud import cancel before transfer",
    "Cloud-import provider controls",
    "Dosya help",
    "cloud storage integration"
  ]
}
---
Use this procedure only while the selection is still unsent in the **Import from …** picker. Before you submit **Import**, the checked rows live only in browser state. The server can create a job before the browser receives **Import started**, so an absent toast alone does not prove that no job exists.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="Four-step workflow map for Cancel a cloud import before it transfers: Confirm no Import started toast exists, keep the create request unsent. Choose Cancel in the picker, do not press Import while it closes. Reopen the provider picker, verify Home and 0 selected. If Import started appeared, use active-job cancellation instead." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The map starts with “Confirm no Import started toast exists, keep the create request unsent.” and ends with “If Import started appeared, use active-job cancellation instead.” <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. Before acting, confirm you have not submitted **Import** for this selection and no start request is in flight. An enabled button or absent start toast alone is not proof that an earlier request created no job.
2. In the cloud-import picker, record any remote names you may want later because closing it discards the breadcrumb and checked rows.
3. Choose the footer’s **Cancel** button or close the dialog, and do not press **Import** while it is closing.
4. Reopen the import picker with the same provider page’s provider-specific import button and confirm the breadcrumb begins at **Home** with `0 selected`.
5. Check the provider page and the Integrations sidebar; neither should show a discovering or running cloud-import indicator from this abandoned selection.
6. If you submitted **Import**, saw **Import started**, or are unsure whether a request was accepted, refresh the provider page and inspect active jobs and the destination before another attempt. Use the active-job cancellation guide for an existing active job; closing the picker does not cancel it.

For an unsent selection, closing the picker makes no API call to `/api/cloud/imports`, so it creates no folders, files, job receipt, or storage charge. The reset is irreversible only for the unsent selection state: you must browse and check the remote items again. The footer **Cancel** is distinct from the progress card’s **Cancel**, which stops a server-side job.

## Expected result

Reopening the picker shows **Home**, no checked boxes, and `0 selected`; no new progress card or cloud-import completion toast appears. Provider account access remains connected because cancelling the draft does not disconnect OAuth.

## Related guides

- [Connect a cloud account](/integrations/connect-cloud-account)
- [Browse provider files](/integrations/cloud-import-browse-provider)
