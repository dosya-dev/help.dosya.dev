---
{
  "articleId": "hc-comments-start-clear-review-thread",
  "locale": "de",
  "revision": 1,
  "title": "Klare Dateiprüfung im Kommentarverlauf beginnen",
  "summary": "Beginnen Sie eine Dateiprüfung mit präziser Anfrage, Seiten- oder Zeitbezug und berechtigten Erwähnungen. Prüfen Sie, ob Antworten im selben Verlauf bleiben.",
  "category": "files",
  "articleSlug": "comments-start-clear-review-thread",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/comments/mention-composer.tsx, apps/web/src/components/comments/comments-panel.tsx und apps/api/src/pages/api/comments/mentionable.ts geprüft. Zustellung im Produktivbetrieb nicht getestet.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "klaren Dateiprüfverlauf beginnen",
    "Zusammenarbeit über Dateikommentare",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "45f6a301e57680d3feb208ab65b48b74247de0b002000170baca8270b7209366"
}
---
Beginnen Sie eine Prüfung mit einem umsetzbaren Hauptkommentar. Eine präzise Anfrage gibt Antworten einen festen Bezug und hält die Entscheidung bei der Datei, statt sie auf einzelne Nachrichten zu verteilen.

<figure class="help-screenshot"><a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp" alt="Übersicht in vier Schritten: richtige Datei auswählen, Abschnitt oder Zeitstempel nennen, gewünschte Änderung beschreiben und Antwortmöglichkeit für Prüfende prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt, welche Angaben ein klarer erster Prüfkommentar enthalten sollte. <a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Kontext vorbereiten.** Öffnen Sie die richtige Datei und ihre aktuelle Version. Zeigen Sie bei PDFs die Zielseite und wählen Sie bei Audio oder Video die betreffende Position. Fügen Sie weder in Kommentare noch in Screenshots Passwörter, Notfallcodes, Zahlungsdaten oder andere Geheimnisse ein.

## Schritte

1. Wählen Sie in der Vorschau **Kommentare** und prüfen Sie Dateiname und Workspace. Nutzen Sie das allgemeine Eingabefeld statt **Antworten**, um einen neuen Hauptkommentar zu beginnen.
2. Nennen Sie Bezug, beobachteten Fehler, gewünschte Änderung und Abnahmekriterium. Beispiel: „Seite 4, Preistabelle: Jahressumme an der Monatsspalte ausrichten. Nach dem Ersetzen des PDF-Exports antworten.“
3. Ergänzen Sie `@mentions` nur für Personen, die handeln sollen. Die Suche beginnt nach 150 ms Pause, prüft bis zu 50 berechtigte Workspace-Mitglieder und zeigt höchstens 10 Treffer. Die Suchanfrage ist auf 64 Zeichen begrenzt.
4. Begrenzen Sie den vollständigen Text auf höchstens 5.000 Zeichen und 20 Erwähnungen. Wählen Sie einmal **Senden**.
5. Prüfen Sie Ihre eigene Identität, den Zeitstempel und den optionalen Seiten- oder Wiedergabeanker. Bitten Sie Prüfende, **Antworten** unter dieser Nachricht zu nutzen, damit die Diskussion zusammenbleibt.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Comments-Seite zur Datei Launch review.pdf mit chronologischer Diskussion und FILE DETAILS in der Seitenleiste." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt den gemeinsamen Dateikontext, datierte Nachrichten und das Eingabefeld für einen gezielten Prüfverlauf. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Sichtbarkeit und Zustellung.** Nur Mitglieder mit Zielsichtbarkeit werden als Erwähnte akzeptiert. Nicht zugängliche Kandidaten werden still ausgelassen. Erwähnte Personen, der Dateiinhaber, sofern er nicht selbst Autor ist, und berechtigte Diskussionsteilnehmer können Benachrichtigungen erhalten. Überlappende Rollen führen nicht zu doppelter Zustellung.

**Wenn die Diskussion nicht beginnen kann.** Leerer Text führt zu `Comment body is required`, zu langer Text zu `Comment too long (max 5000 characters)`, zu viele Empfänger zu `Too many mentions (max 20)`. Verbergung oder Ordnerbeschränkung des Ziels, fehlendes `access_files` oder gesperrte übergeordnete Ordner können den Zugriff schon vor dem Schreiben verhindern. Beheben Sie das Zugriffsproblem, statt auf eine fremde Datei auszuweichen.

## Erwartetes Ergebnis

Ein Hauptkommentar benennt Datei, Prüfstelle, gewünschtes Ergebnis und zuständige Personen. Antworten können darunter bleiben. Der ursprüngliche Versionsbezug der Nachricht bleibt auch nach späteren Versionen erhalten.

## Weitere Anleitungen

- [Vollständige Dateiprüfdiskussion strukturieren](/files/comments-and-replies)
- [Vor Einladen der Prüfenden den richtigen Verlauf öffnen](/files/comments-open-file-thread)