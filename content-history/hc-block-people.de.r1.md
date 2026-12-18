---
{
  "articleId": "hc-block-people",
  "locale": "de",
  "revision": 1,
  "title": "Jemanden blockieren oder die Blockierung aufheben",
  "summary": "Kommentare, geteilte Links und Workspace-Einladungen einer Person in dosya nicht mehr sehen und das später unter Blockierte Personen rückgängig machen.",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/api/migrations/0542_user_blocks.sql, apps/api/src/lib/blocks.ts, apps/api/src/pages/api/me/blocks.ts, apps/api/src/pages/api/me/blocks/[id].ts, apps/api/src/lib/notifications/notify-event.ts, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/shares/with-me.ts, apps/api/src/pages/api/comments/index.ts, apps/mobile/src/moderation/useBlockPerson.tsx, apps/mobile/app/{blocked-people,comments,notifications}.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx, apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx, apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx sowie den en.json-Katalogen von Handy- und Desktop-App quellengeprüft. Die Web-App hat weder eine Aktion Blockieren noch eine Seite Blockierte Personen. Nicht in der Produktion getestet.",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "jemanden blockieren",
    "Person blockieren",
    "Blockierung aufheben",
    "blockierte Personen",
    "Absender blockieren",
    "Einladungen stoppen",
    "Kommentare einer Person ausblenden",
    "Workspace-Einladung blockieren"
  ],
  "sourceRevision": 1,
  "sourceHash": "6b5a3bddce45a52ee5a9c8a9b5a381ab249d4da97f93eeed20d973fba5c2dc92"
}
---
Eine Blockierung verhindert, dass eine Person Sie in dosya erreicht. Sie sehen ihre Kommentare, die Links, die sie mit Ihnen teilt, und ihre Workspace-Einladungen nicht mehr. Sie erhalten auch keine Benachrichtigungen oder E-Mails mehr, die durch ihr Handeln ausgelöst werden. Die Person erfährt davon nichts. Blockieren und Aufheben geht in der dosya-Handy-App und in der Desktop-App.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="Vier Schritte: die Option Blockieren an einem Kommentar, der Dialog Sind Sie sicher?, die Liste Blockierte Personen und die Schaltfläche Blockierung aufheben." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine Blockierung wirkt nur in eine Richtung und still. In der Liste Blockierte Personen machen Sie sie rückgängig. <a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wo Sie Blockieren finden

- **An einem Kommentar:** Tippen Sie in der Handy-App neben dem Kommentar einer anderen Person auf **Weitere Aktionen** und wählen Sie **Blockieren** mit dem Namen der Person. In der Desktop-App nutzen Sie das Blockieren-Symbol neben dem Kommentar im Detailbereich der Datei.
- **An einem geteilten Link:** Wählen Sie auf dem Handy im Menü des Links unter **Für mich freigegeben** die Option **Absender blockieren**. In der Desktop-App nutzen Sie das Symbol im Tab **Mit mir geteilt** der Seite **Freigaben**.
- **An einer Workspace-Einladung:** Wählen Sie in Ihren Benachrichtigungen an der Einladung **Diese Person blockieren**.

## Was eine Blockierung ändert

- Die Kommentare der Person verschwinden für Sie aus den Kommentarverläufen von Dateien, zusammen mit allen Antworten darunter.
- Links, die sie mit Ihnen geteilt hat, verschwinden aus Ihrer Liste der mit Ihnen geteilten Links.
- Workspace-Einladungen der Person erreichen Sie nicht mehr. Für die Person gilt die Einladung weiterhin als gesendet.
- Benachrichtigungen und E-Mails, die durch ihre Aktionen ausgelöst werden, etwa Uploads oder Freigaben, werden Ihnen nicht gesendet.

Eine Blockierung entfernt niemanden aus einem Workspace, dem Sie beide angehören. Die Dateien der Person bleiben in Dateien sichtbar. Soll sie entfernt werden, wenden Sie sich an den Inhaber oder einen Admin des Workspaces. Um etwas Schädliches zu kennzeichnen, [melden Sie es](/account/report-content) zusätzlich.

## Schritte

1. Öffnen Sie den Kommentar, den geteilten Link oder die Einladung der Person, die Sie blockieren möchten.
2. Wählen Sie **Blockieren** mit dem Namen der Person, **Absender blockieren** oder **Diese Person blockieren**.
3. Lesen Sie den Dialog **Sind Sie sicher?**. Er erklärt, dass Sie die Kommentare, Freigaben und Einladungen der Person nicht mehr sehen. Wählen Sie dann **Blockieren**.
4. Zum Rückgängigmachen auf dem Handy öffnen Sie **Einstellungen** und wählen **Blockierte Personen** unter **App-Einstellungen**. In der Desktop-App wählen Sie Ihren Namen unten in der Seitenleiste und öffnen den Tab **Blockierte Personen**.
5. Wählen Sie neben der Person **Blockierung aufheben** und bestätigen Sie im Dialog mit **Blockierung aufheben**.
6. Prüfen Sie, dass die Meldung **Blockierung aufgehoben** erscheint und die Person nicht mehr in der Liste steht.

## Erwartetes Ergebnis

Nach einer Blockierung zeigt die App **Blockiert**, und die Kommentare oder Links der Person verschwinden vom aktuellen Bildschirm. Nach dem Aufheben erscheinen ihre Kommentare, Freigaben und Einladungen wieder. Ist niemand blockiert, zeigt die Liste auf dem Handy **Niemand ist blockiert** und in der Desktop-App **Sie haben niemanden blockiert.**

## Weitere Anleitungen

- [Eine Datei, einen Kommentar oder einen geteilten Link melden](/account/report-content)
- [Personen in einen Workspace einladen](/workspaces/invite-team)
- [Kommentarverlauf einer Datei öffnen](/files/comments-open-file-thread)
