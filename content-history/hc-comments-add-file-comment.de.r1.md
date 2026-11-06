---
{
  "articleId": "hc-comments-add-file-comment",
  "locale": "de",
  "revision": 1,
  "title": "Kommentar zu einer dosya-Datei hinzufügen",
  "summary": "Ergänzen Sie einen Dateikommentar mit Seiten- oder Wiedergabebezug, Erwähnungen und klarem Prüfkontext. Prüfen Sie danach Autor, Zeitstempel und Benachrichtigungen an Empfänger.",
  "category": "files",
  "articleSlug": "comments-add-file-comment",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx und apps/api/src/pages/api/comments/index.ts geprüft. Diese quellcodegestützte Anleitung ist kein Funktionstest im Produktivbetrieb.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "Dateikommentar hinzufügen",
    "Dateikommentare und Antworten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "520ac4ee0721d3e944da22e97d4c74c1c2be0e61ec02b4098be1c5c2682864d0"
}
---
Kommentare halten Prüfentscheidungen bei der betreffenden Datei fest. In der Webvorschau kann ein Kommentar auch die PDF-Seite oder Medienposition erfassen, die beim Fokussieren des Eingabefelds aktiv war.

<figure class="help-screenshot"><a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp" alt="Dateikommentar in vier Schritten: Comments öffnen, kurzen Testtext schreiben, Autor und Zeitstempel prüfen und Verlauf neu laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt, wie Sie einen Dateikommentar veröffentlichen und danach prüfen, ob er im Verlauf erhalten bleibt. <a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start.** Melden Sie sich im Workspace der Datei an. Sie brauchen Mitgliedschaft, Dateizugriff und die Berechtigung `access_files`. Ein vollständig gesperrter Ordner muss zuerst entsperrt werden. Die eigene Downloadsperre der Datei blockiert ihre Diskussion nicht.

## Schritte

1. Öffnen Sie **Dateien**, wählen Sie die Datei und öffnen Sie ihre Vorschau. Wählen Sie im Detailbereich **Kommentare**. Die Zahl am Tab nennt die bereits zu dieser Datei gespeicherten Nachrichten.
2. Zeigen Sie bei PDFs die betreffende Seite, bevor Sie das Eingabefeld fokussieren. Wählen Sie bei Audio oder Video zuerst die betreffende Position. dosya erfasst eine PDF-Seite ab 1 oder eine Medienposition in ganzen Millisekunden ab 0.
3. Schreiben Sie unter **Kommentar schreiben… Mit @ eine Person erwähnen** die Entscheidung, die gewünschte Änderung und genügend Positionsangaben für spätere Rückfragen. Äußere Leerzeichen werden entfernt. Der Text darf nicht leer sein. Zulässig sind höchstens 5.000 Zeichen. Nach 4.500 erscheint ein Zähler.
4. Geben Sie `@` ein, um ein Teammitglied mit Zugriff auf diese Datei auszuwählen. Die Suche startet 150 ms nach der Eingabe, berücksichtigt höchstens 50 berechtigte Mitglieder und zeigt bis zu 10 Vorschläge. Pro Kommentar sind höchstens 20 Erwähnungen zulässig.
5. Wählen Sie **Senden** oder drücken Sie Enter. Shift+Enter fügt eine neue Zeile ein. Während eine Eingabemethode Zeichen zusammensetzt, sendet Enter nicht.
6. Prüfen Sie Name und Zeitstempel des neuen Eintrags. Haben Sie eine Seite oder Wiedergabeposition angehängt, kehren Sie über den Kommentaranker zum selben Kontext zurück.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="dosya-Kommentarseite für Launch review.pdf mit datierten Nachrichten, Dateidetails in der Seitenleiste und Nachrichtenfeld." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Referenzbild zeigt die Diskussion zu Launch review.pdf neben Dateieigenschaften, View file, Download und Eingabefeld. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Benachrichtigungen an andere.** Jedes berechtigte erwähnte Mitglied erhält eine Kommentarbenachrichtigung. Sind Sie nicht der Dateiinhaber, wird auch dieser benachrichtigt. Weitere Diskussionsteilnehmer können eine Nachricht erhalten, sofern sie nicht bereits als Inhaber oder Erwähnte berücksichtigt wurden. Für Ordnerkommentare gelten andere Benachrichtigungen. Sie gehören nicht zu diesem Dateiablauf.

**Wenn das Senden scheitert.** `Comment body is required` bedeutet, dass nach Entfernen äußerer Leerzeichen kein Text übrig blieb. Kürzen Sie bei `Comment too long (max 5000 characters)` den Text. Entfernen Sie bei `Too many mentions (max 20)` Erwähnungen. Sonst meldet die Vorschau **Kommentar ließ sich nicht senden**, die eigene Kommentarseite **Der Kommentar ließ sich nicht senden. — Ihr Kommentar ließ sich nicht veröffentlichen.** Laden Sie den Verlauf vor erneutem Senden neu, um Duplikate bei verzögertem Erfolg zu vermeiden.

## Erwartetes Ergebnis

Der Kommentar erscheint einmal mit Ihrer Identität und einem Zeitstempel, die ältesten Nachrichten zuerst. Optionale Seite, Wiedergabeposition und Versionszuordnung bleiben mit der Nachricht verknüpft. Nicht zugängliche Erwähnungskandidaten werden ausgelassen, ohne sie offenzulegen.

## Weitere Anleitungen

- [Vollständige Anleitung zu Dateikommentaren prüfen](/files/comments-and-replies)
- [Datei in der Vorschau öffnen](/files/preview-files)