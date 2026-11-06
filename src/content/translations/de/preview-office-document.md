---
{
  "articleId": "hc-preview-office-document",
  "locale": "de",
  "revision": 1,
  "title": "Office-Dokument in dosya ansehen",
  "summary": "Öffnen Sie unterstützte Office-Dateien als PDF-Vorschau im Web. Nutzen Sie bei erlaubter Bearbeitung den Editor. Beachten Sie Quell- und Ausgabegrenzen.",
  "category": "files",
  "articleSlug": "preview-office-document",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/office-preview.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/formats.ts im Quellcode geprüft. Produktivverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "Office-Dokumentvorschau",
    "Dokument- und Datenvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "4ac983cd0765d0bcd0c8604b813ab5dc0fc5471bfb144bb0c9d378b81e426c0e"
}
---
Die Web-Dateiansicht wandelt unterstützte Office-Dokumente bei Bedarf in PDF um. DOCX, XLSX und PPTX sind in ONLYOFFICE bearbeitbar. DOC, XLS, PPT, ODT, ODS, ODP und RTF nutzen ebenfalls die schreibgeschützte PDF-Vorschau. CSV öffnet zuerst die Tabellenansicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" alt="Office-Webvorschau: unterstützte Datei öffnen, Loading oder Preparing preview abwarten, PDF lesen und bei Bedarf Open in editor oder Download wählen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Office-Webvorschau: unterstützte Datei öffnen, Loading oder Preparing preview abwarten, PDF lesen und bei Bedarf Open in editor oder Download wählen. <a class="workflow-map-full" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Quelldateien sind auf 50 MB begrenzt. Die Webansicht bettet keine PDF über 20 MB ein. Die Vorschau gehört zur gewählten Version. Die aktuelle PDF-Fassung wird zwischengespeichert. Ältere Versionen werden vorübergehend umgewandelt.

## Schritte

1. Öffnen Sie die Office-Datei unter **Dateien**. Prüfen Sie Name und Version.
2. Warten Sie bei **Vorschau wird geladen…** und während einer laufenden Umwandlung bei **Vorschau wird vorbereitet…**.
3. Prüfen Sie anhand einer Überschrift, eines Tabellenwerts oder eines Folientitels die richtige Version.
4. Nutzen Sie die PDF-Leiste zum Blättern. Die Vorschau bearbeitet die Quelle nicht.
5. Wählen Sie **Im Editor öffnen**, soweit Typ und Berechtigungen das Bearbeiten erlauben. Speichern erzeugt eine neue Version.
6. Kehrt die Ansicht zur Dateikarte zurück, wählen Sie **Herunterladen** und öffnen Sie die Datei in einer kompatiblen Office-App.

Bei 503 wiederholt die Webvorschau die Anfrage zweimal. Sie wartet gemäß **Retry-After**, andernfalls 3 Sekunden. Abruffehler, andere erfolglose Antworten, Quellen über 50 MB oder PDF über 20 MB führen zur Dateikarte. Für Quellen mit reinem Lesezugriff oder einer Sperre entsteht keine dauerhaft gespeicherte Ableitung.

## Erwartetes Ergebnis

Ein unterstütztes, zugängliches Dokument erscheint als lesbare PDF der gewählten Version. Die Bearbeitung erfolgt separat. Der Downloadweg zum Original bleibt bei Größen-, Zugriffs- und Umwandlungsfehlern erhalten.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Archiv prüfen](/files/archive-preview)
