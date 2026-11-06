---
{
  "articleId": "hc-audio-artwork-metadata",
  "locale": "de",
  "revision": 1,
  "title": "Audio-Coverbild und Metadaten prüfen",
  "summary": "Prüfen Sie im Browser Titel, Interpret, Album, Coverbild, Bit- und Abtastrate. Beachten Sie die 256-KiB-Tagabfrage und formatabhängige Ersatzangaben.",
  "category": "files",
  "articleSlug": "audio-artwork-metadata",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/audio-player.tsx, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts und packages/audio-player/src/tags/mp4.ts geprüft. Produktive Medien nicht getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Audio-Coverbild und Metadaten",
    "Erweiterte Audiowiedergabe",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "736e287fa587d9c4e7797e096acf69af7af479598d8cca20b4df172de4eb2c7a"
}
---
Der Webplayer liest am Dateianfang einen Bereich von 256 KiB und verarbeitet erkannte eingebettete Tags lokal im Browser. Er schreibt sie nicht an dosya zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" alt="Audiometadaten prüfen: Webplayer öffnen, Titel, Interpret, Album und Bild vergleichen, 256-KiB-Lesegrenze und Ersatzangaben prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Audiometadaten prüfen: Webplayer öffnen, Titel, Interpret, Album und Bild vergleichen, 256-KiB-Lesegrenze und Ersatzangaben prüfen. <a class="workflow-map-full" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Unterstützte Tagquellen

MP3 unterstützt ID3v2.2, v2.3 und v2.4 für Titel, Interpret, Album, Coverbild, Liedtext, Bit- und Abtastrate. MP4/M4A liefert Titel, Interpret, Album, Dauer und Bild, hier aber weder Liedtext noch Bit- oder Abtastrate. Im Web müssen Tags samt Bildern innerhalb der ersten 256 KiB liegen. Erhält der gemeinsame Parser mehr Daten, lehnt er einzelne JPEG-/PNG-Bilddaten über 2 MiB trotzdem ab.

## Schritte

1. Öffnen Sie die Audiodatei im Browser und warten Sie die Metadaten-Bereichsabfrage ab.
2. Vergleichen Sie den großen Titel mit dem dosya-Dateinamen. Ohne eingebetteten Titel wird der Dateiname ohne Endung genutzt.
3. Prüfen Sie Interpret und Album. Fehlende Angaben entfallen. dosya ergänzt keine Ersatzangaben wie **Unknown artist** oder **Unknown album**.
4. Prüfen Sie den Bildbereich. Ein gültiges eingebettetes Coverbild erscheint dort. Sonst zeigt eine Kachel Audiosymbol und Endung.
5. Lesen Sie die Angaben darunter. Endung und Größe sind immer vorhanden. Bit- und Abtastrate erscheinen nur, wenn der Parser sie gelesen hat.


### Warum korrekte Metadaten fehlen können

Im Web werden nur Bytes `0–262143` angefordert. Große Bilder am Anfang können diesen Bereich füllen. Spätere ID3-Frames oder MP4-`moov`-Atome bleiben ungelesen. Die separate 2-MiB-Bildgrenze erweitert die 256-KiB-Webabfrage nicht. Nicht unterstützte Container nutzen ohne Fehlermeldung Ersatzangaben. Es erscheint kein Tagfehler, da die Wiedergabe weiterhin möglich sein kann.

Bearbeiten Sie Tags in einer lokalen Kopie mit einem vertrauenswürdigen Editor. Laden Sie die korrigierte Datei oder Version hoch. Dies ändert Cloud-Inhalte und kann alle betreffen, die die aktuelle Version verwenden. Prüfen Sie Titel und Bild nach der Verarbeitung der neuen Bytes erneut.

## Erwartetes Ergebnis

Der Player zeigt unterstützte Felder aus dem gelesenen Anfangsbereich und nutzt sonst Ersatzangaben für Dateiname und Bild. Das Lesen erstellt kein Cloud-Objekt und ändert die Audiodatei nie.

## Weitere Anleitungen

- [Mediendateien in der Vorschau öffnen](/files/media-preview-controls)
- [Fehlende Audiometadaten prüfen](/files/audio-troubleshoot-missing-metadata)
