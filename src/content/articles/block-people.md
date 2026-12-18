---
{
  "articleId": "hc-block-people",
  "locale": "en",
  "revision": 1,
  "title": "Block or unblock someone",
  "summary": "Stop seeing a person's comments, shared links and workspace invites in dosya, and undo it later from Blocked people.",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/api/migrations/0542_user_blocks.sql, apps/api/src/lib/blocks.ts, apps/api/src/pages/api/me/blocks.ts, apps/api/src/pages/api/me/blocks/[id].ts, apps/api/src/lib/notifications/notify-event.ts, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/shares/with-me.ts, apps/api/src/pages/api/comments/index.ts, apps/mobile/src/moderation/useBlockPerson.tsx, apps/mobile/app/{blocked-people,comments,notifications}.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx, apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx, apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx and the mobile and desktop en.json catalogs. The web app has no Block action or Blocked people page. Not tested on production.",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "block someone",
    "block a person",
    "unblock",
    "blocked people",
    "block sender",
    "stop invites",
    "hide comments from someone",
    "block workspace invite"
  ]
}
---
Blocking stops one person from reaching you in dosya. You stop seeing their comments, the links they share with you and their workspace invites, and you get no notifications or emails caused by what they do. They are not told. You can block and unblock in the dosya phone app and the desktop app.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="Four panels show the Block option on a comment, the Are you sure dialog, the Blocked people list and the Unblock button." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A block is one-way and silent, and the Blocked people list is where you undo it. <a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Where to find Block

- **On a comment:** in the phone app, tap **More actions** beside someone else's comment and choose **Block** followed by their name. In the desktop app, use the block icon next to their comment in the file's detail panel.
- **On a shared link:** choose **Block sender** from the link's menu in **Shared with me** (phone) or with the icon on the **With me** tab of the **Shared** page (desktop).
- **On a workspace invite:** select **Block this person** on the invitation in your notifications.

## What a block changes

- Their comments disappear from file threads for you, together with any replies under them.
- Links they shared with you leave your shared-with-me list.
- Their workspace invites stop reaching you. They still see the invite as sent.
- Notifications and emails triggered by their actions, such as uploads or shares, are not sent to you.

A block does not remove anyone from a workspace you both belong to, and their files stay visible in Files. To have them removed, ask the workspace owner or an admin. To flag something harmful, [report it](/account/report-content) as well.

## Steps

1. Open the comment, shared link or invite from the person you want to block.
2. Choose **Block** followed by their name, **Block sender** or **Block this person**.
3. Read the **Are you sure?** dialog, which explains that you won't see their comments, shares or invites, then select **Block**.
4. To undo it on your phone, open **Settings** and select **Blocked people** under **Preferences**. On the desktop app, select your name at the bottom of the sidebar and open the **Blocked people** tab.
5. Select **Unblock** next to the person, then confirm with **Unblock** in the dialog.
6. Check that the message **Unblocked** appears and the person has left the list.

## Expected result

After a block, the app shows **Blocked** and the person's comments or links leave the screen you were on. After an unblock, their comments, shares and invites show up again. When nobody is blocked, the list says **Nobody is blocked** on the phone or **You haven't blocked anyone.** on the desktop app.

## Related guides

- [Report a file, comment or shared link](/account/report-content)
- [Inviting people to a workspace](/workspaces/invite-team)
- [Open the comment thread for a file](/files/comments-open-file-thread)
