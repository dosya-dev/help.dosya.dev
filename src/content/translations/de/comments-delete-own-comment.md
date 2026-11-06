---
{
  "articleId": "hc-comments-delete-own-comment",
  "locale": "de",
  "revision": 1,
  "title": "Eigenen Dateikommentar löschen",
  "summary": "Löschen Sie einen eigenen Kommentar, prüfen Sie die Autorenaktion und die Auswirkungen auf Antworten. Vergewissern Sie sich, dass Datei und übrige Diskussion erhalten bleiben.",
  "category": "files",
  "articleSlug": "comments-delete-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx und apps/api/src/pages/api/comments/[id].ts geprüft. Kein Löschen im Produktivbetrieb ausgeführt.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "eigenen Dateikommentar löschen",
    "Dateikommentare und Antworten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "576d30a4423d122d36d6d78d96b4d71376e8f237379c1ab183c023655b1a6edd"
}
---
Sie können einen eigenen Kommentar entfernen, solange er im Workspace noch zugänglich ist. Die Aktion betrifft den Diskussionseintrag, nicht die zugrunde liegende Datei.

<figure class="help-screenshot"><a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp" alt="Übersicht in vier Schritten: Comments, Autorenaktionen, Delete und Prüfung, dass die Datei nach dem Löschen des Kommentars bleibt." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt die Prüfung der Autorenschaft sowie die getrennten Auswirkungen auf Kommentar und Datei. <a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Löschen.** Melden Sie sich mit dem Konto an, das die Nachricht verfasst hat. Bei fremden Kommentaren blendet die Oberfläche **Löschen** aus. Aktuelle Mitgliedschaft, `access_files`, Ordnerbeschränkung und das Entsperren eines vollständig gesperrten übergeordneten Ordners bestimmen weiterhin den Zugriff auf den Verlauf.

## Schritte

1. Öffnen Sie die Dateivorschau und wählen Sie **Kommentare**. Alternativ öffnen Sie über **Kommentare** im Dateikontextmenü die eigene Kommentarseite.
2. Suchen Sie Ihre Nachricht anhand von Autor und Zeitstempel. Lesen Sie vorhandene Antworten vor dem Fortfahren: Löschen Sie einen Hauptkommentar, werden sie mitgelöscht.
3. Wählen Sie im Nachrichtenmenü einmal **Löschen**. Die veröffentlichte Web-App verlangt keine Bestätigung.
4. Prüfen Sie, ob der Eintrag verschwindet. Öffnen Sie die Dateivorschau erneut und prüfen Sie, ob die Datei geladen wird und unabhängige Nachrichten bleiben.
5. Laden Sie die Seite einmal neu. Kehrt der gelöschte Text zurück, wurde die Anfrage nicht abgeschlossen. Löschen Sie nicht wiederholt benachbarte Einträge.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Comments-Seite für Launch review.pdf mit datierter Diskussion, Dateieigenschaften, View file und Download." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Bild zeigt den dateigebundenen Verlauf, in dem angemeldete Autoren ihren Kommentar von benachbarten Nachrichten unterscheiden können. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Fehler und Wiederherstellung.** Bei erfolgloser Anfrage zeigt die Vorschau **Löschen nicht möglich**, die eigene Kommentarseite **Löschen nicht möglich. — Ihr Kommentar ließ sich nicht löschen.** Trotz eigener Autorenschaft können verlorene Mitgliedschaft oder Dateisichtbarkeit die Aktion verhindern. Erfolgreiches Löschen ist nicht rückgängig zu machen. Erneutes Senden erzeugt einen anderen Kommentar mit neuem Zeitstempel und stellt gelöschte Antworten nicht wieder her.

**Administrative Befugnisse.** Die Lösch-API akzeptiert Inhaber und Admins auch für fremde Kommentare. Die aktuelle Weboberfläche bietet diese Aktion bei fremden Nachrichten aber nicht an. Diese Anleitung behandelt die sichtbare Autorenaktion.

## Erwartetes Ergebnis

Ihr gewählter Kommentar fehlt nach dem Neuladen. War er ein Hauptkommentar, fehlen auch die untergeordneten Antworten. Datei, Versionen, Freigaben und unabhängige Kommentarzweige bleiben verfügbar.

## Weitere Anleitungen

- [Löschbare Dateikommentare erkennen](/files/comments-and-replies)
- [Datei selbst in der Vorschau prüfen](/files/preview-files)