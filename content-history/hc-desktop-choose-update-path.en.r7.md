---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "en",
  "revision": 7,
  "title": "Choose the correct desktop update path",
  "summary": "Match the installed Dosya desktop channel to its direct, Microsoft Store, Mac App Store, Snap, or Linux AppImage update procedure without mixing sources.",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "Verified locally against apps/desktop/src/main/distribution.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts and apps/desktop/src/main/menu-template.ts. The Profile → About direct-update controls, separate About dosya store actions, Snap behavior, installer quit gate and platform-specific update paths were inspected. Store pages, live update feeds and production installers were not opened.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "desktop choose update path",
    "Desktop app lifecycle details",
    "Dosya help",
    "desktop cloud storage"
  ]
}
---
Dosya chooses its update path from the installed distribution. Read **Channel** in **About dosya** first: direct builds can use Dosya’s updater, Microsoft Store and Mac App Store builds use their owning stores, and Snap updates use the Snap installation environment.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="Four panels show reading Version and Channel in About dosya, checking a Direct download build, replacing a Linux AppImage, and opening the required app store." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Read the installed channel first, then use its matching direct, AppImage, or store-managed update path. <a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

**Before you start**

- Open **About dosya** and read **Channel**. Its value is **Direct download**, **Microsoft Store**, **Mac App Store**, or **Snap Store**.
- Save unsaved work before any direct Windows or macOS installation restart. No workspace role or paid plan is required to inspect or update the desktop client.

## Steps

1. Open **About dosya** from the application menu and record **Version** and **Channel**. These identify the packaged distribution, not your workspace or account.
2. For **Direct download**, open **Profile → About** and select **Check for updates**. Wait while it checks and downloads the update.
3. On Windows or macOS direct builds, save any editor work, then select **Install & Restart** and follow the unsaved-work confirmation. The app closes and reopens when installation finishes.
4. On a direct Linux AppImage, select **Show downloaded file** when the update is ready. Replace the old AppImage manually, retain executable permission, and launch the replacement.
5. For **Microsoft Store** or **Mac App Store**, use **About dosya** and choose **Open Microsoft Store** or **Open Mac App Store**. The store manages its build; Profile → About hides the direct updater controls.
6. For **Snap Store**, run `snap refresh dosya` in the Snap installation environment. Snap has no in-app update action.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya desktop overview used after updating to confirm that the expected account and workspace reopen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>After the channel-specific update finishes, reopen Dosya and confirm the client returns to a usable workspace. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Open full-size screenshot</a>.</figcaption></figure>

## Expected result

The **Channel** in **About dosya** identifies the installed distribution. Direct Windows and macOS builds reopen on the updated version, Linux runs the replacement AppImage, and each store reports its own update result.

If the expected control is absent, check both **About dosya** and **Profile → About**. Microsoft Store and Mac App Store builds show store buttons in About dosya while Profile hides the direct updater. Snap has no in-app update action.

## Related guides

- [Install and sign in to the desktop app](/desktop/install-and-sign-in)
- [Check for desktop updates](/desktop/desktop-check-updates)
