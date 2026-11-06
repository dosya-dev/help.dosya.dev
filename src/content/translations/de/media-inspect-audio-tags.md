---
{
  "articleId": "hc-media-inspect-audio-tags",
  "locale": "de",
  "revision": 1,
  "title": "Titel- und Künstlermetadaten von Audiodateien prüfen",
  "summary": "Prüfen Sie mobil Titel, Künstler, Album, Dauer, Bitrate und Abtastrate. Beachten Sie die unterstützten Parserformate, die 50 MiB-Grenze und die Ersatzwerte.",
  "category": "files",
  "articleSlug": "media-inspect-audio-tags",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-14 anhand von apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts und apps/mobile/src/player/InfoSheet.tsx geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "Audio-Tags prüfen",
    "Medienmetadaten prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "1e7da2ee0b2a0215164bc4814351f1219b18187a9d1f85b2a28b88e9a849f3b3"
}
---
dosya liest Audio-Tags auf dem Gerät aus den lokal im Cache gespeicherten Daten. Starten Sie vor der Prüfung die Wiedergabe: Allgemeine Dateidetails allein starten den Audioparser nicht.

<figure class="help-screenshot"><a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp"><img src="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp" alt="Dunkle vierstufige Darstellung mit Audiodatei, Vorschaudetails, Tag-Prüfung und Aktualisieren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Bildfolge zeigt: Audiodatei öffnen, Vorschaudetails prüfen, Titel und Künstler kontrollieren und das Ergebnis erneut öffnen. <a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Unterstützte Metadatenauswertung**

Der mobile Parser erkennt MP3 mit ID3-Tags und MP4-Dateien wie M4A, M4B, MP4, AAC und ALAC. Bei falscher Endung hilft die Byte-Erkennung. Dateien bis 50 MiB gespeicherter Größe liest er vollständig ein. Größere Titel gelten ohne ausgelesene Tags als ausgewertet, damit keine große Base64-Kopie in den Arbeitsspeicher geladen wird.

## Schritte

1. Spielen Sie die gewünschte entsperrte Audiodatei mobil ab und warten Sie, bis die Wiedergabe startet. Die Metadatenauswertung nutzt die lokale Cache-Kopie und sendet keine Tags an einen separaten Serverparser.
2. Öffnen Sie **Titelinfo anzeigen**. Die Informationsansicht zeigt immer **Größe**, **Typ** und **Geändert**.
3. Vergleichen Sie die Angaben zu **Künstler**, **Album** und **Dauer**, soweit vorhanden, mit dem Original. Die MP3-Auswertung kann **Bitrate** in kbps und **Abtastrate** in kHz ergänzen.
4. Vergleichen Sie die Überschrift im Player. Fehlt ein eingebetteter Titel, nutzt dosya den Dateinamen ohne Endung. Fehlt der Künstler, nutzt die Warteschlange den Namen des Quellordners.
5. Spielen Sie nach dem Ersetzen die aktuelle Version erneut. Cache-Metadaten gelten nur bei gleicher Datei-ID, Größe in Bytes, Änderungszeit und Parserversion.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Browser-Vorschau von Campaign overview.png mit sichtbarem File Details-Bereich." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Bild zeigt nur die Browser-Vorschauoberfläche. Eingebettete Audio-Tags prüfen Sie mobil über **Titelinfo anzeigen**. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Fehlende oder unvollständige Tags**

Bei nicht unterstützten Containern, fehlerhaften Tags oder Dateien über 50 MiB erscheinen möglicherweise nur Dateieigenschaften. Die Wiedergabe kann dennoch die Dauer liefern, auch wenn der Parser das Format nicht unterstützt. ID3-MP3 liefert mehr technische Werte; die MP4-Auswertung garantiert weder Bitrate noch Abtastrate.

Der Browser-Screenshot zeigt die gemeinsame Vorschau mit Details. Die mobile Informationsansicht öffnen Sie über **Titelinfo anzeigen**. Erwarten Sie im Browserbereich keine eingebetteten Audiofelder.

## Erwartetes Ergebnis

Die mobile Informationsansicht zeigt alle unterstützten Tags aus den Audiodaten im Cache. Fehlende Werte ersetzt sie durch Datei- oder Ordnernamen, ohne die gespeicherte Audiodatei zu ändern.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateidetails ansehen](/files/file-details)

