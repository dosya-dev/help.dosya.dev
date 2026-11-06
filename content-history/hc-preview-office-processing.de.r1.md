---
{
  "articleId": "hc-preview-office-processing",
  "locale": "de",
  "revision": 1,
  "title": "Verarbeitung einer Office-Vorschau abwarten",
  "summary": "Prüfen Sie die Office-Verarbeitung. Warten Sie im Web zwei Wiederholungen oder mobil zwanzig Abfragen ab. Laden Sie das Original bei ausbleibender Umwandlung herunter.",
  "category": "files",
  "articleSlug": "preview-office-processing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/office-preview.tsx, apps/mobile/src/viewer/officePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts im Quellcode geprüft. Produktivverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "Office-Vorschau wird verarbeitet",
    "Fehlerbehebung bei Dateivorschauen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "cb99cf9863553b3f2d8c9bbbbb4749a161c2165e47069041fffe31044bf7b177"
}
---
**Vorschau wird vorbereitet…** heißt, dass eine andere Umwandlung die Sperre für diese Dateiversion hält. Der Server antwortet währenddessen mit 503 und **Retry-After: 3**. Dies fordert kein erneutes Hochladen an.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" alt="Office-Verarbeitung: Version bei begrenzten Wiederholungen offen lassen, nach Ende der Umwandlungssperre neu öffnen, sonst herunterladen und genauen Ersatzweg melden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Office-Verarbeitung: Version bei begrenzten Wiederholungen offen lassen, nach Ende der Umwandlungssperre neu öffnen, sonst herunterladen und genauen Ersatzweg melden. <a class="workflow-map-full" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Im Web folgen auf den ersten Versuch zwei Wiederholungen. Mobil wird alle 3 Sekunden bis zu 20-mal abgefragt, passend zur 60-Sekunden-Umwandlungssperre. Wiederholtes Ersetzen erzeugt währenddessen eine neue Version mit anderem Umwandlungsschlüssel.

## Schritte

1. Lassen Sie die gewünschte Version bei **Vorschau wird vorbereitet…** offen.
2. Laden Sie zum Neustart nicht bloß eine gleichnamige Datei hoch. Das erzeugt eine weitere Version.
3. Warten Sie im Web den ersten Versuch und zwei Wiederholungen ab, mobil die 3-Sekunden-Abfragen.
4. Prüfen Sie bei der fertigen PDF die Version und den bekannten Inhalt.
5. Öffnen Sie nach dem Ende der Sperre einmal neu, wenn die Dateikarte zurückkehrt oder mobil die Vorschau zu lange dauert.
6. Nutzen Sie bei gleichem Ergebnis **Herunterladen**. Melden Sie Version, Größe, Format und genaue Meldung.

Quelldateien über 50 MB liefern ohne Umwandlung `too_large`. Nicht unterstützte Eingaben liefern 415, Dienstfehler 502. Die Ansicht zeigt einen Ersatzweg statt endloser Abfragen. Nur erfolgreiche Umwandlungen der aktuellen Version werden zwischengespeichert. Fehler ersetzen kein Office-Original.

## Erwartetes Ergebnis

Die Verarbeitung liefert entweder eine PDF derselben Version oder endet nach begrenzten Versuchen mit einem herunterladbaren Original. Zum Aufheben einer vorübergehenden Umwandlungssperre wird keine Ersatzversion erstellt.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Nicht unterstützte Vorschau behandeln](/files/preview-unsupported-download)
