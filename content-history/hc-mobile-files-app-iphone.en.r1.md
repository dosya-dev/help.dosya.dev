---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "en",
  "revision": 1,
  "title": "Use dosya in the iPhone Files app",
  "summary": "Find dosya.dev under Locations in the Files app, open and save workspace files there, and see what changes while App lock is on.",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift, apps/mobile/src/filesProvider/{link,appLock}.ts, apps/mobile/app/_layout.tsx, apps/mobile/src/auth/authStore.ts and apps/mobile/app.config.ts. Not tested on a physical iPhone: the wording of the iOS Files menus (Browse, Edit, Remove Download) comes from iOS, not from dosya code, and how quickly changes from other devices appear depends on when iOS asks for updates.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya iPhone Files app",
    "Files app location dosya.dev",
    "open dosya files in other apps",
    "save to dosya from iPhone",
    "File Provider dosya",
    "dosya.dev missing in Files",
    "dosya.dev is locked Files app"
  ]
}
---
On an iPhone with iOS 16 or later, the dosya app adds a location called **dosya.dev** to Apple's Files app. Through it, other apps can open your workspace files, and you can save, rename, move and delete them without opening dosya first. There is nothing to switch on in dosya: signing in adds the location, and signing out removes it.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="Four panels show signing in to dosya, finding dosya.dev under Locations in Files, opening a workspace and checking a saved file in the dosya app." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Files reads and writes the same workspaces you see in the dosya app, except Vault. <a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## What you see

Inside **dosya.dev**, each workspace you belong to is a top-level folder. Vault workspaces never appear, because their files are encrypted on your device and Files cannot unlock them. If two workspaces share a name, one gets a short tag in brackets so Files can tell them apart.

- Folders under a folder lock are left out. A file with its own lock is listed, but opening it says it is locked and asks you to use the dosya.dev app.
- Workspaces themselves cannot be renamed, moved or deleted from Files, and you cannot add items next to them. Pick a workspace first.

## What you can do

- **Open:** a file downloads when you tap it. iOS keeps that copy on the phone until you remove the download or sign out.
- **Save and edit:** files you save into a workspace folder upload to dosya. Edits made in another app go up as a new version. If someone changed the file after you opened it, your edit is saved beside it as "name (conflicted copy)" instead of replacing their work.
- **Name clashes:** a new file with a taken name is saved as, for example, "Report 2.pdf".
- **Move:** moves work within one workspace. Moving between workspaces is refused, so copy the item instead.
- **Delete:** deleting in Files moves the item to Deleted items in dosya, where you can restore it.
- Folder names cannot contain / or \\. App bundles and aliases are refused; compress them to a .zip first.

## Steps

1. Sign in to the dosya app on your iPhone and keep it open for a moment so it can set up the location.
2. Open the Files app and tap **Browse**. Look for **dosya.dev** under Locations.
3. If it is missing, tap the more button at the top of Browse, choose **Edit**, turn on **dosya.dev**, then tap **Done**.
4. Tap **dosya.dev**, then the workspace you want, and go to a folder.
5. Tap a file to open it, or save a file from another app into this folder.
6. Open the same folder in the dosya app and check the file is there with the size you expect.

## With App lock on

If you use **App lock** in dosya, Files follows it. Once the lock applies, the location shows "dosya.dev is locked. Open the dosya.dev app and unlock it." and nothing is listed, opened or uploaded. A delete made while locked is turned down and the item comes back. An upload that started before the lock finishes. Unlock dosya and return to Files to carry on.

## Expected result

**dosya.dev** shows your workspaces under Locations, files open in the apps you choose, and anything you save there appears in the same folder in the dosya app.

## Related guides

- [Use dosya in the Android file picker](/files/mobile-android-file-picker)
- [Set a mobile app PIN and enable biometric unlock](/account/mobile-biometric-lock)
- [Keep files and folders offline on your phone](/files/mobile-offline-files)
- [Restoring deleted files and folders](/files/restore-deleted)
- [Sign out and clear mobile account data](/account/mobile-signout)
