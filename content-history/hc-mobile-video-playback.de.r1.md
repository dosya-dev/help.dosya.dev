---
{
  "articleId": "hc-mobile-video-playback",
  "locale": "de",
  "revision": 1,
  "title": "Video in der mobilen Vorschau abspielen",
  "summary": "Spielen Sie Videos mit nativen Bedienelementen ab und springen Sie zu Positionen. Beachten Sie die einstündige Stream-URL, den 15-Sekunden-Ladezustand und Codec-Grenzen.",
  "category": "files",
  "articleSlug": "mobile-video-playback",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/videoSupport.ts, apps/mobile/src/viewer/useFilePreview.ts geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobile Videowiedergabe",
    "mobile Medienvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "91b9c7fddcb1e96efdc7127a4528551dd3c49bc344a632a413e4ac9a5bab59d2"
}
---
Mobile Videos mit unterstützten Containern nutzen die nativen Telefon-Steuerelemente. Für bekannte iOS-inkompatible Container gibt es eine integrierte libVLC-Ansicht, sofern das Modul vorhanden ist. Stream-URLs werden für eine Stunde angefordert, damit lange Wiedergabe die frühere Fünf-Minuten-Grenze überschreiten kann.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" alt="Mobiles Video: erstes Bild abwarten, bei libVLC zu Positionen springen, nicht dekodierbare Formate bei erlaubtem Speichern sichern und Bild sowie Ton prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobiles Video: Warten Sie auf das erste Bild, springen Sie bei libVLC zu Positionen, speichern Sie nicht dekodierbare Formate bei Berechtigung und prüfen Sie Bild sowie Ton. <a class="workflow-map-full" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die native Ansicht unterstützt Vollbild und Bild-in-Bild. Unter iOS werden MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB und TS nicht an AVPlayer geleitet. Android versucht zuerst den eigenen Player. Quellen nur zum Ansehen können libVLC nicht nutzen, weil dort der Authentifizierungsheader nicht angehängt werden kann.

## Schritte

1. Öffnen Sie das Video unter **Dateien** und warten Sie auf ein Bild. Beurteilen Sie es nicht anhand der anfangs schwarzen Fläche.
2. Nutzen Sie die angebotenen nativen Steuerelemente für Wiedergabe, Pause, Positionswechsel, Vollbild oder Bild-in-Bild.
3. Nutzen Sie in libVLC die Wiedergabeschaltfläche. Sobald die Dauer erkannt wurde, tippen Sie auf die Positionsleiste.
4. Erscheint nach 15 Sekunden ohne erstes Bild **Wird noch geladen**, wählen Sie bei stabiler Verbindung **Erneut versuchen**.
5. Kann das Telefon das Format nicht dekodieren, wählen Sie **Aufs Handy speichern** und nutzen Sie einen kompatiblen Player. Bei Dateien nur zum Ansehen kann Speichern fehlen.
6. Prüfen Sie die Wiedergabe über die gewählte Position hinaus und den Ton, bevor Sie die Datei auf diesem Gerät für nutzbar halten.

Die 15-Sekunden-Meldung beweist keinen Dateischaden. Sie kann auf eine schlechte Verbindung oder einen Decoder ohne Bildausgabe hinweisen. libVLC-Fehler melden **Dieses Video ließ sich nicht abspielen.** und bieten bei Berechtigung **Erneut versuchen** oder **Speichern**. Speichern erzeugt eine Gerätekopie und ändert das Cloud-Original nicht.

## Erwartetes Ergebnis

Bei unterstützten Dateien gibt der Player Bild und Ton wieder, springt zur gewählten Position und nutzt native Anzeigemodi. Bei nicht unterstützter oder stockender Wiedergabe führt Erneut versuchen oder Speichern weiter, statt eine endlos schwarze Fläche zu zeigen.

## Weitere Anleitungen

- [Medienvorschauen nutzen](/files/media-preview-controls)
- [Mobil herunterladen](/files/mobile-download-file)
