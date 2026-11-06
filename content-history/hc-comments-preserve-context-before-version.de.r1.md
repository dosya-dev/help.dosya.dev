---
{
  "articleId": "hc-comments-preserve-context-before-version",
  "locale": "de",
  "revision": 1,
  "title": "Prüfkontext vor dem Ersetzen einer Datei festhalten",
  "summary": "Halten Sie vor einer neuen Dateiversion den Prüfkontext fest. Bewahren Sie Seiten- und Wiedergabebezüge und unterscheiden Sie danach Kommentare zu älteren Versionen.",
  "category": "files",
  "articleSlug": "comments-preserve-context-before-version",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/file-viewer.tsx und apps/api/src/lib/comments/anchor.ts geprüft. Versionsuploads im Produktivbetrieb nicht getestet.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "Kommentarkontext vor neuer Version sichern",
    "Zusammenarbeit über Dateikommentare",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "79d67a8af01c4ebdb65d3cfcd08a99655eb70e243c738af30f9dffd719ff3f91"
}
---
Kommentare bleiben nach einem neuen Versionsupload erhalten. Ein Kommentaranker bezieht sich aber weiter auf die Version, die bei seiner Erstellung aktuell war. Halten Sie die Entscheidung vor dem Ersetzen fest, damit später lesende Personen ältere Rückmeldungen vom neuen Dateiinhalt unterscheiden können.

<figure class="help-screenshot"><a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp" alt="Übersicht in vier Schritten: Prüfung zusammenfassen, Versionsbezug festhalten, Ersatzinhalt hochladen und ältere Kommentare von der aktuellen Datei unterscheiden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt den Übergang von einer versionsgebundenen Diskussion zu einem späteren Upload. <a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was ein Kommentaranker speichert.** Ein PDF-Hauptkommentar kann eine Seitenzahl ab 1 speichern. Audio- und Videokommentare können eine Position in ganzen Millisekunden ab 0 speichern. dosya erfasst dazu die aktuelle Versionsnummer. Antworten haben keine eigenen Kommentaranker.

## Schritte

1. Öffnen Sie die aktuelle Dateiversion und wählen Sie **Kommentare**. Wählen Sie die betreffende Seite oder Wiedergabeposition, bevor Sie das Feld für neue Kommentare fokussieren. Bei Medien pausiert die Wiedergabe beim Fokussieren; dabei wird die Position erfasst.
2. Fassen Sie zusammen, was freigegeben wurde, was offen ist und was die Ersatzdatei ändern soll. Erwähnen Sie bei Bedarf eine berechtigte prüfende Person, um auf die Übergabe aufmerksam zu machen.
3. Senden Sie den Kommentar und prüfen Sie den Bezug mit der Aktion für die Seite oder Wiedergabeposition. Bleiben Sie unter 5.000 Zeichen und bei höchstens 20 Erwähnungen.
4. Laden Sie die Ersatzdatei erst als neue Version hoch, wenn der Kontext im Verlauf sichtbar ist.
5. Öffnen Sie in der neuen Version erneut **Kommentare**. Gehört ein Kommentaranker zu einer früheren Fassung, kennzeichnet dosya ihn mit `vN`. Bei Auswahl erscheint **Kommentar stammt aus vN**. Die alte Position wird nicht als Bezug zum aktuellen Inhalt ausgegeben.
6. Schreiben Sie einen neuen Kommentar zur aktuellen Version, wenn das neue Dokument oder Medium einen neuen Kommentaranker braucht. Das Bearbeiten der alten Nachricht kann deren ursprünglichen Versionsbezug nicht verschieben.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Kommentarverlauf zu Launch review.pdf neben FILE DETAILS. Hier lassen sich Prüfentscheidungen vor dem Hochladen einer Ersatzversion festhalten." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt, wo prüfende Personen beständigen Kontext hinterlassen können, während sie Dateiidentität und Eigenschaften prüfen. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was bleibt und was sich ändert.** Ein Versionsupload löscht die bestehende Diskussion nicht. Alter Kommentartext, Autor, Zeit und Versionsbezug bleiben erhalten. Seitenzahlen und Medienpositionen können im Ersatzinhalt etwas anderes zeigen. Beachten Sie daher die Kennzeichnung `vN`, statt inhaltliche Gleichheit anzunehmen.

**Wenn Kontext fehlt.** Prüfen Sie, ob Sie vor dem Upload zur richtigen Datei-ID kommentiert haben. Wurde der Kommentar zur alten Version gelöscht, lässt er sich nicht über einen Kommentarverlauf wiederherstellen. Schreiben Sie eine neue Nachricht, die frühere Version und Quelle der rekonstruierten Angaben ausdrücklich nennt.

## Erwartetes Ergebnis

Die Ersatzdatei wird zur aktuellen Dateiversion. Die bisherige Prüfung bleibt lesbar und ist sichtbar ihrem ursprünglichen Kontext `vN` zugeordnet. Neue Rückmeldungen können einen neuen Kommentaranker zur aktuellen Version erhalten.

## Weitere Anleitungen

- [Kommentaranker in Dateidiskussionen verstehen](/files/comments-and-replies)
- [Denselben Kommentarverlauf nach einer neuen Version öffnen](/files/comments-open-file-thread)