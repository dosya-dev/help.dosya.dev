---
{
  "articleId": "hc-preview-image-load-failure",
  "locale": "de",
  "revision": 1,
  "title": "Nicht ladende Bildvorschau prüfen",
  "summary": "Prüfen Sie die Vorschau für ein Bild, wenn Miniatur, Original oder HEIC-Dekodierung scheitern. Bewahren Sie die heruntergeladene Quelle auf und testen Sie sie, ohne sie zu bearbeiten.",
  "category": "files",
  "articleSlug": "preview-image-load-failure",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/file-preview-image.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/thumb.ts im Quellcode geprüft. Produktivverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "Bildvorschau lädt nicht",
    "Fehlerbehebung bei Dateivorschauen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb96dda868c2907bf50946c0e03fe4384b0e419c695eb97cd96e790957029c93"
}
---
Die Web-Bildansicht versucht mehrere Wege. Bei normalen Bildern lädt die Ansicht zuerst eine Serverminiatur und dann das Rohoriginal. Bei HEIC wird zuerst eine WebP-Miniatur angefordert; das Bild kann auch im Browser dekodiert werden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" alt="Bildvorschau prüfen: Datei und Version bestätigen, Bild einmal neu öffnen, Download in vertrauenswürdiger Bild-App testen und genaue Fehlerdaten melden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bildvorschau prüfen: Datei und Version bestätigen, Bild einmal neu öffnen, Download in vertrauenswürdiger Bild-App testen und genaue Fehlerdaten melden. <a class="workflow-map-full" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Scheitern alle Wege, ersetzt ein Dateitypsymbol das Bild. Es gibt weder eine eigene Wiederholen-Taste noch eine genaue Bildfehlermeldung. Eine andere Datei oder Version setzt den Fehlerzustand zurück.

## Schritte

1. Prüfen Sie Bildname, Version und Größe in Details.
2. Warten Sie die Ersatzwege ab. HEIC oder große Originale können länger brauchen als Miniaturen.
3. Prüfen Sie Sitzung und Netzwerk. Schließen und öffnen Sie dieselbe Bildversion einmal.
4. Erscheint wieder das Dateisymbol, wählen Sie oben **Herunterladen**, um Originalbytes zu erhalten.
5. Öffnen Sie den Download in einer vertrauenswürdigen Bild-App. Prüfen Sie die volle Auflösung.
6. Melden Sie Name, Version, Format, Größe und ob sich das Original öffnen lässt. Überschreiben Sie bei der Diagnose nicht die Quelle.

Ein funktionierender Download bei fehlender Vorschau deutet auf ein Problem mit Miniaturen oder der Browserdekodierung hin. Scheitert auch er oder seine Dekodierung, kommen Zugriff, unvollständige Bytes, falsche Endung oder Quelldefekte infrage. Das 128-MB-Worker-Speicherbudget kann bei sehr großen HEIC-Dateien die Dekodierung im Browser erforderlich machen. Dies ist ein erwarteter Ersatzweg, kein Datenverlust.

## Erwartetes Ergebnis

Die Vorschau erscheint über eine Miniatur, die Rohdaten oder die HEIC-Dekodierung. Andernfalls bleibt der Download unverändert, und Version sowie Format grenzen den Fehler zur Prüfung ein.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Nicht unterstützte Vorschau behandeln](/files/preview-unsupported-download)
