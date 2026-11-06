---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "en",
  "revision": 8,
  "title": "Install an update from an app store",
  "summary": "Update Microsoft Store, Mac App Store, or Snap installations through their owning store, then verify the installed Dosya version and sync state.",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Verified locally against apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts, apps/desktop/src/main/distribution.ts and apps/desktop/src/main/updater.ts. Store controls, channel detection and update handlers were inspected. Production stores were not opened and no production action was performed.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "desktop store updates",
    "desktop app lifecycle",
    "Dosya help",
    "cloud storage"
  ]
}
---
Microsoft Store, Mac App Store, and Snap installations are store-managed. Dosya disables its direct-download updater in these builds so two update systems cannot race to replace the same installation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Store-managed desktop update workflow for Microsoft Store, Mac App Store, and Snap installations." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use the store action shown in About dosya, then return to verify the installed version. <a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Open **About dosya** and read **Channel** and **Version** to confirm which build is installed. Microsoft Store and Mac App Store builds show an action to open their store’s update page; Snap has no in-app store action.
- Save open work and allow active transfers to finish before applying a store update.
- Store delivery has no Dosya plan or workspace-role requirement. Your operating-system store account, administrator policy, and package-manager permissions decide whether installation is allowed.
- Do not download a direct installer over the store copy. Store builds hide the direct-download updater controls in **Profile > About**.

## Steps

1. In **About dosya**, note the displayed **Version** and **Channel**.
2. For Microsoft Store, choose **Open Microsoft Store**. Dosya opens the store update page; request updates there and install the Dosya entry.
3. For Mac App Store, choose **Open Mac App Store**. Dosya opens the App Store update page; install the available Dosya version with the Apple ID that owns the app.
4. For Snap Store, there is no open-store button. Snapd refreshes installed snaps on its own schedule. To request it immediately, run **snap refresh dosya** in a terminal with the permissions required by that machine.
5. Wait for the store or snap command to complete, then fully quit and reopen Dosya if the platform did not restart it.
6. Reopen **About dosya** and compare the displayed **Version** with the value recorded before the update.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Reopened Dosya desktop workspace used to confirm a store-delivered version and resumed file activity." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Verify the new version inside Dosya and make sure the expected workspace and transfers are healthy. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Open full-size screenshot</a>.</figcaption></figure>

## What the store owns

A store build reports **store-managed** internally. Its self-update check, install, and reveal-file handlers are no-ops, and the updater does not contact Dosya’s executable feed. Microsoft Store and Mac App Store builds can open their native update pages; Snap relies on snapd and exposes no clickable page.

The store controls download size, rollout timing, approval prompts, rollback availability, and whether an organization blocks the release. Dosya can display the installed version but cannot force a delayed store rollout to arrive.

## Troubleshooting

- If the installed version is unavailable after the store operation, fully restart Dosya and check **About dosya** again before assuming installation failed.
- If Microsoft Store or Mac App Store opens without a Dosya update, refresh its update list and confirm the same store account installed the app. A staged release may not yet be offered to that device.
- If **snap refresh dosya** reports insufficient permission, run it through the machine’s approved administrator workflow. Do not replace the snap with an AppImage unless you intend to change distribution channels.
- If the page displays direct-download controls, this installation was detected as **direct**. Use the direct update guide instead of a store workflow.
- When the version changes but sync remains stopped, reopen the relevant workspace and diagnose sync separately; store installation does not alter cloud files.

## Expected result

The owning store replaces the application package and About dosya shows the installed version. Existing cloud data remains in the account. Update rollback follows the store’s rules. Preserve unsynced local work before any package replacement.

## Related guides

- [Install the desktop app](/desktop/install-and-sign-in)
- [Diagnose desktop sync](/desktop/sync-issues)
