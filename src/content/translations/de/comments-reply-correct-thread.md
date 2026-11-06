---
{
  "articleId": "hc-comments-reply-correct-thread",
  "locale": "de",
  "revision": 1,
  "title": "Auf den richtigen Dateikommentar antworten",
  "summary": "Antworten Sie unter der richtigen Nachricht. Prüfen Sie Datei und Diskussionskontext sowie die Regeln zu Kommentarankern, Berechtigungen und Benachrichtigungen.",
  "category": "files",
  "articleSlug": "comments-reply-correct-thread",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx, apps/api/src/pages/api/comments/index.ts und apps/api/src/lib/notifications/comments.ts geprüft. Keine Benachrichtigungen im Produktivbetrieb gesendet.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "im richtigen Dateikommentarverlauf antworten",
    "Zusammenarbeit über Dateikommentare",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae171c57e64b72bfec08c052ea5320c83791b79d16e79d0761fda6eb4aca28a9"
}
---
Eine Antwort gehört unter die Nachricht, die sie beantwortet. Prüfen Sie vor dem Schreiben den übergeordneten Kommentar und die Datei, besonders bei ähnlichen Prüfgesprächen zu mehreren Dateien.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp" alt="Übersicht in vier Schritten: richtigen Dateiverlauf öffnen, Reply wählen, gezielt antworten und Zuordnung zum richtigen übergeordneten Kommentar prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt die Auswahl des übergeordneten Kommentars und die Zuordnungsprüfung einer Dateikommentarantwort. <a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Antworten.** Sie brauchen aktuelle Workspace-Mitgliedschaft, `access_files`, Zielsichtbarkeit und Zugriff innerhalb Ihrer Ordnerbeschränkung. Der übergeordnete Kommentar muss zur selben Datei gehören. Fehlt er oder ist anders zugeordnet, lehnt die API mit `Parent comment not found` ab.

## Schritte

1. Öffnen Sie die Datei und **Kommentare**. Ordnen Sie den übergeordneten Kommentar anhand von Autor, Zeitstempel, Text sowie vorhandenem `vN`-, PDF-Seiten- oder Medienzeitbezug zu.
2. Wählen Sie bei genau dieser Nachricht **Antworten**. Prüfen Sie in der Vorschau **Antwort an {name}** über dem unteren Eingabefeld. Auf der eigenen Kommentarseite muss die separate Leiste **Antwort an** über dem einzigen unteren Eingabefeld den richtigen übergeordneten Kommentar nennen und zitieren.
3. Antworten Sie gezielt. Nach dem Entfernen äußerer Leerzeichen darf der Text nicht leer sein und höchstens 5.000 Zeichen enthalten. Sie können bis zu 20 berechtigte Personen erwähnen.
4. Wählen Sie **Senden** oder drücken Sie Enter. Shift+Enter fügt einen Zeilenumbruch ein.
5. Prüfen Sie, ob die Vorschau die Antwort unter dem richtigen Hauptkommentar einordnet oder die eigene Kommentarseite den richtigen übergeordneten Kommentar zitiert. Laden Sie neu und prüfen Sie den Bezug erneut.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Chronologische Diskussion zu Launch review.pdf mit Dateidetails zum Auswählen des richtigen übergeordneten Kommentars." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Referenzverlauf zeigt, wie Autor, Zeit, umgebende Nachrichten und Dateibereich den richtigen Antwortbezug kennzeichnen. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Kommentaranker bei Antworten.** Antworten übernehmen den Diskussionskontext des übergeordneten Kommentars. Sie können keinen eigenen Seiten-, Wiedergabe- oder Versionsanker tragen. Bei einem solchen Versuch meldet die API `Replies cannot carry an anchor`. Erstellen Sie für eine andere Seite, Zeit oder Version dort einen neuen Hauptkommentar.

**Wer benachrichtigt wird.** Berechtigte erwähnte Personen erhalten je eine Nachricht. Antwortet eine andere Person, kann auch der Dateiinhaber benachrichtigt werden. Bestehende Diskussionsteilnehmer können Nachrichten erhalten, sofern sie nicht schon als Inhaber oder Erwähnte erfasst sind. Personen ohne weiteren Dateizugriff werden nicht durch die Erwähnungsauswahl offengelegt.

**Wenn die Antwort falsch zugeordnet ist.** Löschen Sie Ihre Antwort und senden Sie sie unter dem richtigen übergeordneten Kommentar erneut. Das Löschen wirkt sofort und ist nicht rückgängig zu machen. Hat die Antwort selbst untergeordnete Antworten, wird der ganze Zweig entfernt. `Comment body is required`, `Comment too long (max 5000 characters)` und `Too many mentions (max 20)` geben direkt an, was Sie korrigieren müssen.

## Erwartetes Ergebnis

Die neue Nachricht erscheint einmal mit dem gewählten übergeordneten Kommentar: eingerückt in der Vorschau oder mit dessen Zitat auf der eigenen Kommentarseite. Sie hat keinen eigenen Kommentaranker. Nur berechtigte Empfänger können ihre Kommentarbenachrichtigungen erhalten.

## Weitere Anleitungen

- [Hauptkommentare und Antworten vergleichen](/files/comments-and-replies)
- [Dateiverlauf vor dem Antworten bestätigen](/files/comments-open-file-thread)