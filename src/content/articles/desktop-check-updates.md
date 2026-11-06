---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "en",
  "revision": 8,
  "title": "Check for desktop app updates",
  "summary": "Check a direct-download desktop build for updates, follow each download state, and install safely across Windows, macOS, and Linux without losing work.",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "Verified locally against apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts and apps/desktop/src/main/update-install.test.ts. Current controls and status labels, the unsaved-editor quit gate, Linux manual AppImage reveal, startup/four-hour checks and crash-loop protection were inspected. Production update feeds and installers were not invoked; no production action was performed.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "desktop check updates",
    "desktop app lifecycle",
    "Dosya help",
    "cloud storage"
  ]
}
---
A direct-download Dosya build checks Dosya’s update feed automatically and on request. Start a manual check in **Profile → About**. Store builds hide the direct updater controls and are updated through their store.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="Direct-download desktop update workflow from Check for updates through download, restart, and version verification." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Follow the live update state and install only after active transfers reach a safe point. <a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Open **Profile → About**. Confirm the app name and current **Version {version}** before checking for an update.
- Save editor work and let uploads, downloads, and sync changes settle before restarting. Updating is available to all signed-in plans and does not require a workspace role.
- This procedure applies to direct-download builds on Windows, macOS, and Linux. Store builds hide the in-app update controls; see the channel guide for Microsoft Store, Mac App Store, or Snap.
- Keep network access to **api.dosya.dev**. The packaged app schedules a feed check 5 seconds after every startup. Outside crash-loop protection, it also checks every 4 hours while running.

## Steps

1. In **Profile → About**, select **Check for updates**. The status changes to **Checking…**.
2. If an update is available, the status shows **Downloading {percent}%**. Wait for the download to finish.
3. On Windows or macOS, confirm that you have saved any editor work, then select **Install & Restart** and follow the unsaved-work confirmation. When installation starts, **Installing version {version}, dosya will reopen in a moment** appears; the app then closes, installs, and relaunches.
4. On Linux AppImage, select **Show downloaded file**. The status explains that the downloaded version must be installed manually. Replace the active AppImage, preserve its executable permission, and launch the replacement.
5. After reopening, return to **Profile → About** and confirm **Version {version}** shows the intended release. Check that sync pairs returned to their expected state.
6. If the status says **You’re on the latest version**, no restart is needed. If it shows **Update failed: {message}**, note the message before retrying.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Dosya desktop workspace used after relaunch to verify the installed version and resumed sync context." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>After installation, reopen the same workspace and verify both app version and sync health. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Open full-size screenshot</a>.</figcaption></figure>

## Statuses, timing, and safeguards

In **Profile → About**, the update control can show **Check for updates**, **Checking…**, **Downloading {percent}%**, or **Install & Restart**. The status area reports **Version {version} is ready to install**, **You’re on the latest version**, or **Update failed: {message}**. Linux shows **Show downloaded file** and explains that installation is manual. This page does not provide a release-history list.

Before the Windows or macOS restart, the app checks for unsaved editor work. The prompt offers **Keep editing** or **Quit anyway**; choose **Keep editing** and save your work before retrying. If a window still blocks installation, a 15-second watchdog can force-close it. Linux exposes the downloaded AppImage for manual replacement instead of using this restart installer path.

Crash-loop protection examines recent launches. If three prior launch records are still within a 30-second window, the next startup disables automatic download and install and suppresses only the recurring four-hour check; the one check scheduled five seconds after startup still runs. Running stably for 60 seconds clears the record. Manual diagnosis is safer than repeatedly relaunching a failing version.

## Troubleshooting

- **Update failed: {message}** includes the updater’s error text. Confirm network access to the update feed, record the message, and retry once.
- If **Install & Restart** does not appear, wait for the ready status. Store builds hide the direct-update controls.
- On Linux, choose **Show downloaded file**, replace the active AppImage, preserve executable permission, and launch the new file before deleting the previous one.
- For release information, use the **Release notes** link to open dosya.dev/changelog.

## Expected result

A direct build either reports **You’re on the latest version** or downloads the update for the installed platform. Windows and macOS install and reopen on the new version; Linux exposes the AppImage for manual replacement. **Profile → About** provides the final version check.

## Related guides

- [Install the desktop app](/desktop/install-and-sign-in)
- [Diagnose desktop sync](/desktop/sync-issues)
