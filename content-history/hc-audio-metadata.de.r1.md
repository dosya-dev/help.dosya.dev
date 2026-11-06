---
{
  "articleId": "hc-audio-metadata",
  "locale": "de",
  "revision": 1,
  "title": "Audiotitel und Interpreten aus Metadaten lesen",
  "summary": "Prüfen Sie Audiotags in Web-, Desktop- und mobiler App. Erfahren Sie, wann Dateinamen als Ersatz dienen und wie Sie fehlende Metadaten sicher prüfen.",
  "category": "files",
  "articleSlug": "audio-metadata",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/audio/use-audio-tags.ts, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts, apps/mobile/src/player/metadata/extract.ts und apps/mobile/src/player/metadata/metadataStore.ts geprüft. Produktive Wiedergabe für diese Fassung nicht erprobt.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Audiometadaten",
    "Medien- und Dokumentvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "013d33fbd81c62ae7e7ac336b1ef7c46bff92fee970d590471b1c89d51256d3c"
}
---
dosya liest eingebettete Audiotags im jeweiligen Client. Das Lesen ändert die Datei nicht, schreibt keine korrigierten Tags und sendet keine Werte an den Dateidatensatz zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" alt="Audiometadaten: geöffneter Titel, eingebettete Tags, Dateiname als Ersatz und Lesegrenzen je Plattform." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vergleichen Sie eingebetteten Titel, Interpreten, Album und Coverbild mit den Ersatzangaben, die dosya bei unlesbaren Tags zeigt. <a class="workflow-map-full" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was dosya lesen kann

Web- und Desktop-App fordern nur die ersten 262.144 Bytes (256 KiB) an. Sie erkennen MP3-ID3v2.2, ID3v2.3 und ID3v2.4 sowie MP4-Metadaten in `.m4a`, `.mp4` und `.m4b`. MP3 kann Titel, Interpret, Album, Coverbild, Liedtext, Dauer, Bitrate und Abtastrate liefern. MP4 liefert Titel, Interpret, Album, Dauer und Coverbild. Eingebettete Bilder über 2 MiB werden bei beiden Familien ignoriert.

Die mobile App liest die lokal zwischengespeicherte Kopie statt einer Tagabfrage. Sie unterstützt MP4 sowie `.aac` und `.alac`, überspringt Tags aber bei Dateien über 50 MiB. Ihr Metadaten-Cache nutzt Datei-ID, Größe und Änderungszeit. Geänderte oder neu hochgeladene Versionen werden daher erneut gelesen.

Ohne eingebetteten Titel nutzen alle Clients den Dateinamen ohne Endung. Web und Desktop lassen fehlende Interpreten- oder Albumzeilen weg. Mobil kann der umgebende Ordner oder die Quelle als Interpret in der Warteschlange dienen. Die mobile Dateivorschau zeigt zwischengespeicherte Tags und Bilder erst nach dem Auslesen durch den Player.

## Schritte

1. Öffnen Sie **Dateien** und eine Audiodatei, auf die Sie Lesezugriff haben. Entsperren Sie die Datei bei vollständiger Sperre zuerst.
2. Öffnen Sie Audiovorschau oder Player. Vergleichen Sie Titel, Interpret und Album mit den Quelltags, nicht nur dem Dateinamen.
3. Prüfen Sie in Web und Desktop die Angaben unter dem Titel: Dateiendung in Großbuchstaben, Größe sowie ausgelesene MP3-Bit- und Abtastrate.
4. Spielen Sie mobil die zwischengespeicherte Datei einmal ab, wenn die Vorschau nur Dateiname oder Standardsymbol zeigt. Kehren Sie nach dem Auslesen zur Vorschau zurück.
5. Prüfen Sie bei fehlenden Feldern die Plattformgrenzen. Ein großer ID3-Block, MP4-Tags nach den ersten 256 KiB, Bilder über 2 MiB oder mobile Dateien über 50 MiB können zur vorgesehenen Anzeige des Dateinamens als Ersatz führen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Vorschaureferenz zum Öffnen von Dateiansicht und Details vor dem Vergleich angezeigter Audiometadaten." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie die Dateiansicht wie gezeigt. Vergleichen Sie dann die Tags des Audioplayers mit den bekannten Quellmetadaten dieses Titels. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Player zeigt unterstützte eingebettete Werte, soweit vorhanden und lesbar. Fehlende oder unlesbare Tags führen zu Ersatzangaben, ohne die Datei zu ändern. Ein Dekodierungsfehler ist davon getrennt. Im Web erscheint **Dieser Browser kann dieses Audioformat nicht dekodieren. Laden Sie die Datei herunter, um sie in einer anderen App abzuspielen.**, in der Desktop-App **Dieses Audioformat lässt sich nicht wiedergeben. Laden Sie die Datei herunter und öffnen Sie sie mit einer anderen App.**

## Fehlerbehebung

- **Dateiname statt Titel.** Prüfen Sie, ob die Quelle einen unterstützten Titel-Tag enthält und dieser innerhalb der Lesegrenze liegt.
- **Texttags erscheinen, das Bild fehlt.** Prüfen Sie das eingebettete Bild. Bei ID3-MP3 und MP4 darf es höchstens 2 MiB groß sein.
- **Mobil bleiben alte Metadaten.** Prüfen Sie, ob sich Größe oder Änderungszeit der hochgeladenen Datei änderten. Solche Änderungen machen den Cache ungültig.
- **Die Datei spielt nicht.** Laden Sie sie bei obiger Dekodierungsmeldung herunter und öffnen Sie sie in einer anderen App. Tagänderungen ergänzen keine Codecs.

## Weitere Anleitungen

- [Steuerung der Medienvorschau](/files/media-preview-controls)
- [Dateien in der Vorschau öffnen](/files/preview-files)
