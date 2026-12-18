---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "en",
  "revision": 1,
  "title": "Use dosya in the Android file picker",
  "summary": "Pick dosya.dev in the Android system file picker to open, save and edit workspace files from other apps, including how App lock affects it.",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml and java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt, apps/mobile/src/filesProvider/{link,appLock}.ts and apps/mobile/src/auth/authStore.ts. Not tested on a physical Android phone: the picker's own menus differ between Android versions and phone makers, and whether a given app offers rename, move or delete depends on that app.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya Android file picker",
    "open dosya file from another app Android",
    "save to dosya Android",
    "dosya.dev in Files Android",
    "Storage Access Framework dosya",
    "Unlock the dosya.dev app to continue",
    "was not saved to dosya.dev"
  ]
}
---
On Android, the dosya app adds **dosya.dev** to the system file picker, the screen other apps show when you open or save a document. From there an app can read a file from your workspaces, save a new one into them, or save changes back. You do not need to turn it on: it appears once the dosya app is installed, and it works while you are signed in.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="Four panels show opening a file picker from another app, choosing dosya.dev, browsing a workspace and checking the saved file in dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Other apps reach your workspaces through the picker, one document at a time. <a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## What the picker shows

Under **dosya.dev** you see each workspace you belong to as a folder. Vault workspaces are not listed, since only the dosya app can decrypt them. When you are signed out, the entry reads "Open the dosya.dev app to sign in".

- Folders under a folder lock are hidden. A file with its own lock is listed but cannot be opened or edited from another app.
- You cannot create, rename or remove workspaces here. Open a workspace before saving.

## Reading, saving and editing

- **Open:** the file downloads to the dosya app's cache the first time, and opens from that copy until the file changes. Signing out clears the cache.
- **Save new:** saving into a workspace folder uploads the file. If the name is taken, dosya adds a number, for example "Notes 2.txt".
- **Edit:** changes upload after the other app closes the file. If someone else saved a newer version in the meantime, your edit is kept as a separate conflicted copy next to it.
- **Failed uploads:** if an edit cannot be uploaded, you get a notification titled "name was not saved to dosya.dev". On Android 13 and later, this needs notification permission for dosya. Save the file again once you are back online.
- **Rename, move and delete:** file managers that offer these can use them. Moves stay inside one workspace, and a delete moves the item to Deleted items in dosya.

## Steps

1. Sign in to the dosya app on your Android phone.
2. In another app, choose to open, attach or save a file so the system picker appears.
3. Open the picker's side menu and select **dosya.dev**.
4. Choose a workspace, then go to the folder you want.
5. Select a file to open it, or save your document into this folder.
6. In the dosya app, open the same folder and check the file is there.

## With App lock on

If **App lock** is set in dosya, the picker respects it. While dosya is locked, the dosya.dev entry stays in the menu with the line "Unlock the dosya.dev app to continue", and nothing can be listed, opened, saved, renamed, moved or deleted. An upload that was already handed over finishes. Unlock the dosya app, then go back to the picker.

## Expected result

The picker lists **dosya.dev** with your workspaces, the other app opens or saves the file you chose, and the dosya app shows the same file in that folder.

## Related guides

- [Use dosya in the iPhone Files app](/files/mobile-files-app-iphone)
- [Set a mobile app PIN and enable biometric unlock](/account/mobile-biometric-lock)
- [Restoring deleted files and folders](/files/restore-deleted)
- [Sign out and clear mobile account data](/account/mobile-signout)
