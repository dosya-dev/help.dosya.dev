---
{
  "articleId": "hc-comments-correct-own-comment",
  "locale": "de",
  "revision": 1,
  "title": "Eigenen Dateikommentar korrigieren",
  "summary": "Korrigieren Sie einen eigenen Dateikommentar, behalten Sie seinen ursprünglichen Kommentaranker bei und ändern Sie Erwähnungen sicher. Prüfen Sie das Ergebnis ohne doppelte Nachricht.",
  "category": "files",
  "articleSlug": "comments-correct-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/comments/comments-panel.tsx, apps/api/src/pages/api/comments/[id].ts und apps/api/src/lib/notifications/comments.ts geprüft. Produktivverhalten nicht getestet.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "eigenen Dateikommentar korrigieren",
    "Zusammenarbeit über Dateikommentare",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "cda1066da731cf6d4039d3a640236ab2e57c060c79e0d94668e9dd98b853c2fc"
}
---
Bearbeiten Sie eine vorhandene Nachricht für kleine inhaltliche Korrekturen. Der Kommentar bleibt an seiner Stelle. Seite, Wiedergabeposition und Dateiversionsbezug, die beim ersten Senden erfasst wurden, bleiben erhalten.

<figure class="help-screenshot"><a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp" alt="Korrektur in vier Schritten: Dateiverlauf öffnen, kleinen Fehler bearbeiten, speichern und korrigierten Kommentar nach Neuladen lesen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt Aktionen und Prüfungen zum Korrigieren eines Kommentars ohne neue Ersatznachricht. <a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wer bearbeiten darf.** Die aktuelle Weboberfläche zeigt **Bearbeiten** nur bei eigenen Kommentaren. Sie müssen weiterhin Mitglied mit Zugriff auf die Zieldatei sein. Bei fremden Nachrichten lehnt die API mit `You can only edit your own comments` ab.

## Schritte

1. Öffnen Sie die betroffene Datei und **Kommentare**. Suchen Sie Ihre Nachricht anhand von Text, Autor und Zeit. Auf der eigenen Kommentarseite tragen bearbeitete Einträge **(bearbeitet)**.
2. Wählen Sie im Kommentarmenü **Bearbeiten**. Das Eingabefeld bietet nun **Speichern** und **Abbrechen**.
3. Korrigieren Sie nur das Nötige. Nach dem Entfernen äußerer Leerzeichen muss der gespeicherte Text Inhalt haben und darf höchstens 5.000 Zeichen lang sein.
4. Prüfen Sie vorhandene `@mentions`. Bis zu 20 berechtigte Mitglieder dürfen bleiben. Eine Erwähnung wird nur akzeptiert, wenn die Person die Datei weiterhin sehen kann.
5. Wählen Sie **Speichern**. Prüfen Sie, ob sich die Nachricht selbst ändert und kein zweiter Hauptkommentar erscheint.
6. Öffnen Sie den Seiten- oder Medienanker erneut. Bearbeiten kann den ursprünglichen Bezug nicht auf eine andere PDF-Seite, Wiedergabezeit oder Version verschieben. Schreiben Sie bei geändertem Prüfkontext einen neuen Kommentar.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Diskussion zu Launch review.pdf mit chronologischen Nachrichten und Dateidetails zur Zuordnung des bearbeiteten Kommentars." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt den dateigebundenen Verlauf, in dem Autoren vor dem Bearbeiten die richtige Nachricht abgleichen können. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Benachrichtigungen.** Eine reine Textkorrektur wiederholt nicht die normalen Benachrichtigungen an Inhaber und Diskussionsteilnehmer. Neu erwähnte berechtigte Personen werden benachrichtigt, etwa wenn die Korrektur eine neue prüfende Person zuweist.

**Wenn Speichern scheitert.** `Comment body is required` bezeichnet eine leere Änderung. Bei `Comment too long (max 5000 characters)` müssen Sie den Text kürzen, bei `Too many mentions (max 20)` die Empfängerliste. Haben sich Zugriff oder Mitgliedschaft geändert, öffnen Sie den richtigen Workspace und prüfen Sie vor erneutem Speichern die Sichtbarkeit der Datei. Wählen Sie **Abbrechen**, wenn Sie die gewünschte Änderung nicht bestätigen können. Der gespeicherte Kommentar bleibt unverändert.

## Erwartetes Ergebnis

Ihre bestehende Nachricht zeigt den korrigierten Text und behält ihre Position im Verlauf und ihren ursprünglichen Kommentaranker. Nur neu hinzugefügte gültige Erwähnungen können neue Erwähnungsbenachrichtigungen auslösen.

## Weitere Anleitungen

- [Autorenschaft und Antworten bei Dateikommentaren verstehen](/files/comments-and-replies)
- [Vor dem Bearbeiten die genaue Diskussion finden](/files/comments-open-file-thread)