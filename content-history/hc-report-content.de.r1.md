---
{
  "articleId": "hc-report-content",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei, einen Kommentar oder einen geteilten Link melden",
  "summary": "In der dosya-Handy- oder Desktop-App etwas melden, das eine andere Person Ihnen gezeigt hat, einen Grund wählen und beschreiben, was nicht stimmt.",
  "category": "account",
  "articleSlug": "report-content",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/mobile/app/report.tsx, apps/mobile/src/moderation/{api,openReport}.ts, apps/mobile/src/files/{FileActionsSheet,FolderActionsSheet}.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/app/comments.tsx, apps/mobile/app/shares/index.tsx, apps/desktop/src/renderer/lib/safety-api.ts, apps/desktop/src/renderer/components/safety/ReportDialog.tsx, apps/desktop/src/renderer/components/files/{FileContextMenu,FileDetailPanel}.tsx, apps/desktop/src/renderer/pages/{FileBrowserPage,SharedLinksPage}.tsx, apps/api/src/pages/api/reports.ts sowie den en.json-Katalogen von Handy- und Desktop-App quellengeprüft. Die Web-App hat keine Aktion zum Melden von Inhalten (ihre Schaltfläche Report this auf Fehlerseiten sendet einen Fehlerbericht). Nicht in der Produktion getestet. Bearbeitungszeiten und Antworten sind im Code nicht festgelegt.",
  "related": [
    "hc-block-people",
    "hc-share-recipient-report-problem",
    "hc-report-security-issue",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "Datei melden",
    "Missbrauch melden",
    "Kommentar melden",
    "geteilten Link melden",
    "Inhalt melden",
    "Belästigung melden",
    "Spam melden",
    "unangemessene Inhalte"
  ],
  "sourceRevision": 1,
  "sourceHash": "7c001920aee1a99f59ae4c9588e149237e1ff5518c7f43260924e340c2a019b5"
}
---
Lädt jemand in einem Workspace eine schädliche Datei hoch, schreibt einen beleidigenden Kommentar oder schickt Ihnen einen unerwünschten Link, können Sie das in der dosya-Handy-App oder der Desktop-App melden. Die Meldung geht mit dem gewählten Grund an unser Team. Melden blendet das Element nicht aus. Blockieren Sie die Person zusätzlich, wenn Sie nichts mehr von ihr hören möchten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-content-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/report-content-help-workflow-2026-12-18.webp" alt="Vier Schritte: das Menü an der Datei einer anderen Person öffnen, einen Grund wählen, Details ergänzen und die Dankesmeldung nach dem Senden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine Meldung erreicht unser Team, doch Datei, Kommentar oder Link bleiben, wo sie sind, bis wir handeln. <a class="workflow-map-full" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was Sie melden können

- **Handy-App:** eine Datei oder einen Ordner, die jemand anderes hinzugefügt hat (über das Aktionsmenü oder das Menü der geöffneten Datei), den Kommentar einer anderen Person (über die Schaltfläche **Weitere Aktionen** daneben) und einen Link unter **Für mich freigegeben** auf dem Bildschirm **Freigaben**.
- **Desktop-App:** eine Datei (Rechtsklick in Dateien), den Kommentar einer anderen Person im Detailbereich der Datei (das Flaggensymbol) und einen Link im Tab **Mit mir geteilt** der Seite **Freigaben**.

Sie melden das Element, nicht das Konto. Die Meldung hält fest, wer es erstellt hat, sodass unser Team die Person dahinter sieht. Die Browser-App unter app.dosya.dev hat diese Aktion noch nicht. Haben Sie einen öffentlichen Freigabelink erhalten, nutzen Sie stattdessen **Missbrauch melden** unten auf der Freigabeseite.

## Gründe, die Sie wählen können

Die Handy-App bietet: Illegale Inhalte, Sexueller Kindesmissbrauch, Malware oder Virus, Phishing oder Betrug, Belästigung oder Mobbing, Hassrede, Sexuelle Inhalte, Private Informationen, Urheberrechtsverletzung, Spam und Etwas anderes.

Die Desktop-App formuliert einige davon anders, etwa **Darstellungen von sexuellem Kindesmissbrauch**, **Belästigung oder Drohungen**, **Hass oder Gewalt**, **Verletzung der Privatsphäre** und **Urheberrechtsverletzung**. Sie entsprechen denselben Auswahlmöglichkeiten.

## Schritte

1. Suchen Sie an den oben genannten Stellen die Datei, den Ordner, den Kommentar oder den geteilten Link, den Sie melden möchten.
2. Wählen Sie **Melden**. Der Bildschirm nennt das Element und erklärt, dass unser Team jede Meldung prüft.
3. Wählen Sie unter **Warum melden Sie diesen Inhalt?** den einen Grund, der am besten passt.
4. Ergänzen Sie unter **Details (optional)**, was uns bei der Prüfung hilft, etwa wo Sie es gesehen haben oder warum es schädlich ist. Sie können bis zu 5.000 Zeichen schreiben.
5. Wählen Sie **Meldung senden**.
6. Achten Sie auf die Meldung **Danke für Ihre Meldung. Unser Team prüft sie.** Erscheint stattdessen ein Fehler, versuchen Sie es etwas später erneut.

## Wie es weitergeht

Ihre Meldung landet in derselben Warteschlange wie Meldungen über das öffentliche Missbrauchsformular, zusammen mit Ihrem Namen und der E-Mail-Adresse Ihres Kontos. Die gemeldete Person erfährt nicht, dass Sie sie gemeldet haben. Die App zeigt keinen Status für Ihre Meldung an, doch wir können Ihnen an die E-Mail-Adresse Ihres Kontos antworten, wenn wir mehr wissen müssen. Sie können bis zu 20 Meldungen pro Stunde senden.

Für eine Sicherheitslücke in dosya selbst folgen Sie stattdessen [Eine Sicherheitslücke sicher melden](/troubleshooting/report-security-issue).

## Erwartetes Ergebnis

Sie sehen die Dankesmeldung und kehren dorthin zurück, wo Sie waren. Das Element bleibt sichtbar, bis unser Team handelt. Um Kommentare, Freigaben und Einladungen dieser Person sofort nicht mehr zu sehen, [blockieren Sie sie](/account/block-people).

## Weitere Anleitungen

- [Jemanden blockieren oder die Blockierung aufheben](/account/block-people)
- [Zugriffsfehler bei einem Freigabelink melden](/sharing/share-recipient-report-problem)
- [Kommentarverlauf einer Datei öffnen](/files/comments-open-file-thread)
