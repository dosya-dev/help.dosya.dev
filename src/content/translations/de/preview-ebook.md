---
{
  "articleId": "hc-preview-ebook",
  "locale": "de",
  "revision": 1,
  "title": "EPUB oder E-Book in dosya ansehen",
  "summary": "Lesen Sie unterstützte E-Books im Web. Nutzen Sie Inhalt, Suche, Lesezeichen, Darstellung und lokalen Fortschritt. Prüfen Sie Fehler beim Öffnen.",
  "category": "files",
  "articleSlug": "preview-ebook",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/book-viewer.tsx, apps/web/src/lib/reader/readingState.ts, apps/web/src/lib/helpers.ts im Quellcode geprüft. Produktivverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "E-Book-Vorschau",
    "Dokument- und Datenvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "b302d1a0618681152a1c8a6835a034f7c4b3f7ad2685ec66d36d9d71d6ef492f"
}
---
Der Webreader öffnet EPUB, MOBI, AZW3, FB2 und CBZ mithilfe einer eingebundenen Buch-Engine. Er bietet Funktionen zum Blättern, Inhalt, Suche, Lesezeichen sowie Einstellungen zu Darstellung und Textgröße.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" alt="E-Book-Vorschau: Buch öffnen, Abschnitt und Prozentposition prüfen, lokales Lesezeichen setzen und Fortsetzen im selben Browser nahe der gespeicherten Stelle prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>E-Book-Vorschau: Buch öffnen, Abschnitt und Prozentposition prüfen, lokales Lesezeichen setzen und Fortsetzen im selben Browser nahe der gespeicherten Stelle prüfen. <a class="workflow-map-full" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Positionszeile zeigt Abschnitt und Prozentwert. Bei Seitenwechseln wird die Position verzögert und gebündelt gespeichert. Fortschritt und Lesezeichen bleiben für diese Datei in diesem Browser. Sie werden weder mit anderen Browsern noch mit der mobilen App synchronisiert.

## Schritte

1. Öffnen Sie ein unterstütztes E-Book in der Web-Dateiansicht und warten Sie, bis die erste lesbare Stelle erscheint.
2. Öffnen Sie mit **Inhalt**, **Vorherige Seite** oder **Nächste Seite** einen bekannten Abschnitt.
3. Prüfen Sie Abschnittstitel und Prozentwert der Positionszeile.
4. Nutzen Sie bei Bedarf **Im Buch suchen**, Darstellung oder eine kleinere oder größere Schrift.
5. Wählen Sie **Lesezeichen setzen** und prüfen Sie die gespeicherte lokale Markierung unter **Lesezeichen**.
6. Öffnen Sie dasselbe Buch im selben Browser neu. Die Anzeige sollte nahe der gespeicherten Stelle fortgesetzt werden.

Je Suchlauf bleiben höchstens 200 Treffer erhalten. Scheitert der Rohdateiabruf, erscheint **Buch ließ sich nicht herunterladen (_status_).** Bei einem Lesefehler kann **Dieses Buch ließ sich nicht öffnen.** erscheinen. Laden Sie das Original zum Test in einem anderen Reader herunter. Das Löschen des Browserspeichers entfernt auch lokale Lesezeichen und Fortschritt.

## Erwartetes Ergebnis

Das Buch zeigt die Navigation und den prozentualen Lesefortschritt. Derselbe Browser setzt an der gespeicherten Stelle fort. Download- oder Parserfehler erzeugen eine Meldung statt eines leeren Readers.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Archiv prüfen](/files/archive-preview)
