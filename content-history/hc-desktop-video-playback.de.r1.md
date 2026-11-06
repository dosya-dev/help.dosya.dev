---
{
  "articleId": "hc-desktop-video-playback",
  "locale": "de",
  "revision": 1,
  "title": "Videos in der Desktop-App abspielen",
  "summary": "Streamen Sie Cloud-Videos in der Desktop-Dateiansicht, nutzen Sie die native Wiedergabesteuerung und beheben Sie Probleme, wenn Chromium den Video- oder Audiocodec nicht dekodiert.",
  "category": "desktop",
  "articleSlug": "desktop-video-playback",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/FileViewer.tsx und apps/desktop/src/renderer/lib/file-type.ts geprüft. Bestätigt: zugeordnete Endungen, Rohdaten-URL-Streaming, native Steuerung, Autoplay-Anforderung, Codec-Fehlertext und Download-Ersatz. Kein eigener Video-Wiedergabetest gefunden. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Desktop-Videowiedergabe",
    "Desktop-Medienwiedergabe",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "97052c2e92cc57ccbd322b5e50f98c19872296d28c0eff2abd2ecd3722c91b8b"
}
---
Die Desktop-Dateiansicht streamt die gewählte Cloud-Datei in Chromiums nativen Videoplayer. Beim Öffnen und Spulen werden Daten nur gelesen; dabei entsteht keine neue Version. Herunterladen schreibt hingegen eine separate lokale Kopie.

<figure class="help-screenshot"><a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp" alt="Desktop-Dateiansicht mit nativer Videowiedergabe, Zeitleiste, Lautstärke, Vollbild und Download als Ersatz." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Videos in unterstützten Containern werden über Chromiums Player gestreamt. Ein nicht unterstützter Codec führt zur Download-Option. <a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Dosya leitet MP4, MOV, AVI, MKV, WebM, WMV und FLV an die Videoansicht. Die Dateiendung bestimmt die Ansicht. Erfolgreiche Wiedergabe hängt dennoch von den Codecs der installierten Desktop-Laufzeit ab. Sie benötigen die Berechtigung, die Datei im aktiven Workspace anzusehen.

## Schritte

1. Öffnen Sie das Video unter **Dateien**. Die Ansicht fordert Autoplay an. Betriebssystem- oder Laufzeitregeln können dennoch einen Klick auf **Play** erfordern.
2. Spulen Sie über die native Zeitleiste. Ändern Sie die Lautstärke mit dem Lautsprecherregler.
3. Wählen Sie die native Vollbildsteuerung. Beenden Sie den Vollbildmodus über dieselbe Steuerung oder **Esc**.
4. Prüfen Sie, dass die Position nach Spulen und Pausieren stimmt.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Ansicht Files zur Wahl des Originalvideos und Rückkehr nach der Wiedergabe." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie bei der Rückkehr zu Files, dass die Wiedergabesteuerung das gespeicherte Video weder ersetzt noch überarbeitet hat. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Wiedergabe nutzt die autorisierte Rohdaten-URL der Datei. Dosya speichert nicht zuerst das ganze Video als sichtbare lokale Datei. Position, Lautstärke und Vollbild gehören zum vorübergehenden Zustand der Ansicht.

## Erwartetes Ergebnis

Ein unterstützter Stream reagiert auf Chromiums Wiedergabe-, Pause-, Zeitleisten-, Lautstärke- und Vollbildsteuerung. Das Schließen der Ansicht lässt das gespeicherte Cloud-Objekt unverändert.

## Fehlerbehebung

Bei **„Dieses Video lässt sich in der App nicht decodieren. Laden Sie es herunter und öffnen Sie es in einem Player wie VLC, der alle Formate decodiert.“** wählen Sie **Download** und öffnen die Kopie in einem passenden Player. AVI, WMV oder MKV mit DTS-Audio oder 10-Bit-Video können korrekt zugeordnet sein, aber beim Dekodieren scheitern.

Stockt die Wiedergabe ohne Dekodierungsmeldung, prüfen Sie den Netzwerkzugriff und öffnen Sie die Datei erneut. Die Endung allein garantiert keine Unterstützung aller enthaltenen Datenströme.

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Audio-Warteschlange verwalten](/files/audio-queue)

