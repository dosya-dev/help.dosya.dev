---
{
  "articleId": "hc-album-share",
  "locale": "en",
  "revision": 1,
  "title": "Share an album with your team or by link",
  "summary": "Give workspace members viewer, contributor or editor access to an album, or send a public album link with a password, expiry and comments.",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* and apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. The public album page that visitors see and the comment email timing were not exercised on production.",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "share album",
    "album link",
    "share photos with family",
    "album permissions",
    "contributor",
    "album comments",
    "revoke album link"
  ]
}
---
An album can be shared two ways. Members of your workspace can get a role on it and find it under **Shared with me**. People outside the workspace can open it from a link, when links are switched on for the workspace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="Four panels show opening Share on an album, choosing members and roles, creating a link and checking who has access." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Members see the album inside dosya; a link lets people outside the workspace view it. <a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Roles for members

- **Viewer:** sees the album and its photos.
- **Contributor:** can also add photos and upload into the album.
- **Editor:** can also rename it, change its kind, remove photos, write captions and share it.

Only the owner can delete the album. Workspace owners and admins do not see another member's private album, so sharing is the only way to show it to them.

## Steps

1. Open the album and select **Share**. You need to be its owner or an editor.
2. Turn on **Everyone in this workspace** to share with all members, or tick the members you want.
3. Give each person a role: **Viewer**, **Contributor** or **Editor**.
4. Save, then check the album card. It now reads "Shared" with the number of people.
5. Ask one person to open **Albums** and select **Shared with me**.
6. Confirm they see the album with the role you meant, for example that a viewer has no **Add photos** button.

An album can be shared with up to 100 entries. If your role cannot see the member list, the dialog says so, and you can still share with everyone in the workspace.

## Share by link

Where the workspace allows album links, owners and editors who may create share links see **Share link…** in the album's **⋯** menu. The dialog **Share this album by link** lets you choose:

- **Allow downloads** or **View only**
- a **Password** and an **Expires** time, from 1 hour to 90 days, or never
- a **Download limit**
- **Remove photo metadata**, which is on by default and strips camera and location details from downloads
- **Show places**, which needs metadata removal off
- **Comments** and **Hearts** from visitors, and **Tell me about new comments**

Each link has **Copy link**, **QR code** and **Revoke link**. Revoking turns the link off for good. An album can hold 20 links at once. **Link activity** lists comments; **Block visitor** hides one visitor's comments from everyone else without telling them. Comment emails come at most once an hour per album.

If the album's folder is in Deleted items, its links pause until the folder is restored.

## Expected result

The people you chose see the album with the right controls, and the link opens only with the password and until the expiry you set.

## Related guides

- [Create and manage albums](/files/album-create)
- [Revoke a share link](/sharing/revoke-link)
