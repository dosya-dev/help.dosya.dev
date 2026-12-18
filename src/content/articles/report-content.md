---
{
  "articleId": "hc-report-content",
  "locale": "en",
  "revision": 1,
  "title": "Report a file, comment or shared link",
  "summary": "Flag something another person put in front of you in the dosya phone or desktop app, pick a reason and tell us what is wrong.",
  "category": "account",
  "articleSlug": "report-content",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/mobile/app/report.tsx, apps/mobile/src/moderation/{api,openReport}.ts, apps/mobile/src/files/{FileActionsSheet,FolderActionsSheet}.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/app/comments.tsx, apps/mobile/app/shares/index.tsx, apps/desktop/src/renderer/lib/safety-api.ts, apps/desktop/src/renderer/components/safety/ReportDialog.tsx, apps/desktop/src/renderer/components/files/{FileContextMenu,FileDetailPanel}.tsx, apps/desktop/src/renderer/pages/{FileBrowserPage,SharedLinksPage}.tsx, apps/api/src/pages/api/reports.ts and the mobile and desktop en.json catalogs. The web app has no in-app Report action for content (its Report this button on error pages sends a bug report). Not tested on production; review times and replies are not defined in code.",
  "related": [
    "hc-block-people",
    "hc-share-recipient-report-problem",
    "hc-report-security-issue",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "report a file",
    "report abuse",
    "report comment",
    "report shared link",
    "flag content",
    "report harassment",
    "report spam",
    "inappropriate content"
  ]
}
---
If someone in a workspace uploads a harmful file, writes an abusive comment or sends you an unwanted link, you can report it from the dosya phone app or the desktop app. The report goes to our team with the reason you pick. Reporting does not hide the item, so block the person as well if you no longer want to hear from them.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-content-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/report-content-help-workflow-2026-12-18.webp" alt="Four panels show opening the menu on another person's file, choosing a reason, adding details and the thank-you message after sending." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A report reaches our team, but the file, comment or link stays where it is until we act. <a class="workflow-map-full" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## What you can report

- **Phone app:** a file or folder someone else added (open its actions menu, or open the file and use its menu), another person's comment (the **More actions** button beside it), and a link in **Shared with me** on the **Shares** screen.
- **Desktop app:** a file (right-click it in Files), another person's comment in the file's detail panel (the flag icon), and a link on the **With me** tab of the **Shared** page.

You report the item, not the account. The report records who made it, so our team can see the person behind it. The browser app at app.dosya.dev does not have this action yet. If you received a public share link, use **Report abuse** at the bottom of the share page instead.

## Reasons you can pick

The phone app lists: Illegal content, Child sexual abuse, Malware or virus, Phishing or scam, Harassment or bullying, Hate speech, Sexual content, Private information, Copyright violation, Spam and Something else.

The desktop app words some of them differently, for example **Child sexual abuse material**, **Harassment or threats**, **Hate or violence**, **Privacy violation** and **Copyright infringement**. They map to the same choices.

## Steps

1. Find the file, folder, comment or shared link you want to flag, using the places listed above.
2. Select **Report**. The screen names the item and says our team reviews every report.
3. Under **Why are you reporting this?**, pick the one reason that fits best.
4. In **Details (optional)**, add what helps us review it, such as where you saw it or why it is harmful. You can write up to 5,000 characters.
5. Select **Submit report**.
6. Check for the message **Thanks for reporting. Our team will review it.** If you see an error instead, try again a little later.

## What happens next

Your report joins the same queue as reports sent from the public abuse form, along with your name and account email. The person you reported is not told that you reported them. The app does not show a status for your report, but we can reply to your account email if we need more detail. You can send up to 20 reports an hour.

For a security weakness in dosya itself, follow [Report a security vulnerability safely](/troubleshooting/report-security-issue) instead.

## Expected result

You see the thank-you message and return to where you were. The item stays visible until our team acts on it. To stop seeing that person's comments, shares and invites right away, [block them](/account/block-people).

## Related guides

- [Block or unblock someone](/account/block-people)
- [Report a sharing-link access problem](/sharing/share-recipient-report-problem)
- [Open the comment thread for a file](/files/comments-open-file-thread)
