---
{
  "articleId": "hc-remote-import",
  "locale": "en",
  "revision": 1,
  "title": "Import from another cloud",
  "summary": "Copy files from another cloud into a dosya workspace, check who can use remote import, and choose between server copying and local rclone.",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Source-reviewed locally on 2026-11-08 against apps/web/src/pages/integrations/remote-rclone.tsx, apps/web/src/components/rclone-import/remote-import-panel.tsx, apps/web/src/components/rclone-import/remote-import-wizard.tsx, apps/api/src/pages/api/rclone/jobs/index.ts, apps/api/src/lib/rclone-import/entitlement.ts and apps/rclone-worker/src/args.ts. Checked controls, labels and applicable restrictions in source. No real cloud account, live import or physical device was tested.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "remote cloud import",
    "server copy",
    "import from another cloud"
  ]
}
---
**Import from another cloud** copies files from a supported service into a folder in your dosya workspace. The copy runs on dosya's servers. After the import starts, you can close the page and turn off your computer. Files appear as they arrive.

## Choose the right workflow

Use [Import from another cloud](https://app.dosya.dev/integrations/remote-rclone) when your files are already on another cloud service or a reachable file server. You do not install a transfer app to run the copy. Some services require a [one-time token authorization](/integrations/remote-import-tokens) with rclone on your computer before you start.

Use [rclone on your computer](/integrations/rclone) when you want to run your own copy, download or scheduled job. Those guides require your computer to run rclone and stay available for the transfer. They describe a separate workflow from this server import.

Remote import copies files. It is not a scheduled backup or a continuing two-way sync, and it does not remove the source files.

## Who can use it

Remote import is included in paid plans, with a small trial allowance. The destination workspace owner's plan controls access, even when another member starts the import. Your role must allow adding files and S3 access. Ask a workspace admin if either permission is refused.

If the page says importing is not available for your account yet, it cannot start an import. If it asks for an upgrade or a payment update, resolve that before starting. See [plans and allowances](/integrations/remote-import-plans).

## Steps: choose and start an import

1. Check the [supported services](/integrations/remote-import-services) and prepare the source credentials.
2. Follow [Start a cloud import](/integrations/remote-import-start) to test the connection and choose the source and destination folders.
3. Use [Monitor or cancel an import](/integrations/remote-import-monitor) to check the result. If files fail, follow [Fix a failed cloud import](/integrations/remote-import-troubleshoot).

## Expected result

A started import appears in Imports and continues copying on dosya's servers. Check its final status and destination before considering the source copied.

## Related guides

- [Start a cloud import](/integrations/remote-import-start)
- [Choose a supported cloud import service](/integrations/remote-import-services)
- [Check cloud import plans and allowances](/integrations/remote-import-plans)
