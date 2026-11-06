---
{
  "articleId": "hc-media-check-image-dimensions",
  "locale": "de",
  "revision": 1,
  "title": "Bildabmessungen in dosya prüfen",
  "summary": "Lesen Sie Bildabmessungen in der mobilen Ansicht. Unterscheiden Sie die dekodierte Größe von Servermetadaten und HEIC-Ableitungen von den Originalpixeln.",
  "category": "files",
  "articleSlug": "media-check-image-dimensions",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-14 anhand von apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/viewerModel.ts und apps/mobile/src/viewer/imageSource.ts geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "Bildabmessungen prüfen",
    "Medienmetadaten prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "85954e39fac94848b819dddf4366e835e330475a5e1e826e74dba6de06b46938"
}
---
Die mobile dosya-Ansicht erhält die Bildabmessungen nach dem Laden vom nativen Dekodierer. Die Dateien-API speichert oder liefert für diese Anzeige weder Breite noch Höhe.

<figure class="help-screenshot"><a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp"><img src="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp" alt="Dunkle vierstufige Darstellung mit Files, Bildvorschau, angezeigten Abmessungen und Prüfung nach Aktualisieren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Das Bild zeigt die Schritte: Mediendatei öffnen, Vorschau und Details vergleichen, angezeigte Abmessungen prüfen und die Ansicht erneut öffnen. <a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Eine verlässliche Testdatei wählen**

Nutzen Sie JPEG oder PNG, um die Pixelmaße des Originals zu prüfen. Mobil kann bei HEIC eine erzeugte Miniaturansicht erscheinen. Die gemeldete HEIC-Breite und -Höhe können daher die dekodierte Ableitung statt des unveränderten Originals beschreiben. Vergleichen Sie mit der Quelldatei, bevor Sie die Werte für Druck, Gestaltung oder Forensik nutzen.

## Schritte

1. Öffnen Sie **Dateien** in der mobilen dosya-App und wählen Sie das Bild. Prüfen Sie zuerst Name und Ordner, um eine ähnlich benannte Ableitung nicht mit dem Original zu verwechseln.
2. Warten Sie, bis das Bild vollständig geladen ist. Die Ansicht passt das ganze Foto ein, statt es bildschirmfüllend zuzuschneiden.
3. Lesen Sie die Metadatenzeile unter dem Namen. Meldet der Dekodierer die natürliche Bildgröße, ergänzt dosya etwa **4032 x 3024** neben Größe, Art und Erstellungsdatum.
4. Drehen Sie bei Bedarf das Gerät oder vergrößern Sie die Vorschau. Eine andere Darstellungsgröße bedeutet keine neue Pixelzahl. Solche Ansichtsänderungen verändern die Datei nicht.
5. Laden Sie das Original für eine kritische Messung über einen erlaubten Client herunter. Vergleichen Sie seine Maße mit dem Vorschauergebnis.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Browser-Bildvorschau von Campaign overview.png mit geöffnetem Details-Bereich." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt die gemeinsame Vorschauoberfläche mit Details. Die dekodierten Bildabmessungen lesen Sie für diese Aufgabe in der mobilen dosya-Ansicht. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wenn Abmessungen fehlen**

Die dynamische Maßangabe fehlt, bis der native Bildlader für beide Werte eine Zahl ungleich null liefert. Bei Netz-, Dekodierungs-, Zugriffs- oder Formatfehlern können daher nur Servermetadaten sichtbar bleiben. Versuchen Sie es nach dem Wiederherstellen der Verbindung erneut. Prüfen Sie Ausblendung oder Sperre für das Mitglied und testen Sie ein bekanntes JPEG oder PNG.

Die abgebildete Browseransicht zeigt die gemeinsame Dateivorschau mit **Details**. Der Seitenbereich enthält Angaben zu Identität und Speicher, keine dekodierten Bildmaße. Nutzen Sie dafür die Metadatenzeile der mobilen Ansicht.

## Erwartetes Ergebnis

Nach erfolgreicher Dekodierung zeigt die mobile Ansicht Breite und Höhe des unterstützten Bilds in Pixeln. Ansehen, Drehen des Geräts und Vergrößern ändern weder gespeicherte Bytes noch die Version.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateidetails ansehen](/files/file-details)

