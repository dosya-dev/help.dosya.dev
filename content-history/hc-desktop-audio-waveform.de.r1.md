---
{
  "articleId": "hc-desktop-audio-waveform",
  "locale": "de",
  "revision": 1,
  "title": "Mit der Desktop-Audiowellenform spulen",
  "summary": "Spulen Sie präzise in der Desktop-Audiovorschau und nutzen Sie Tastatursprünge. Bei großen oder nicht unterstützten Titeln erscheint als Ersatz ein einfacher Positionsregler.",
  "category": "desktop",
  "articleSlug": "desktop-audio-waveform",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/Waveform.tsx, apps/desktop/src/renderer/components/files/audio/usePeaks.ts, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, packages/audio-player/src/peaks/extract.ts und apps/desktop/tests/e2e/audio-viewer.spec.ts geprüft. Bestätigt: 80-MiB-Analysegrenze, Tastatursprünge um fünf und fünfzehn Sekunden, Wellenform-Cache, Ersatzregler und Dekodierungsfehler. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Desktop-Audiowellenform",
    "Desktop-Medienwiedergabe",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "1206ac3e97dcc1062c6026f8a1f99c3739998b1ad3013b84c6d2c4f668c45a4b"
}
---
Die Desktop-Audiovorschau zeichnet für analysierbare Titel eine interaktive Wellenform zum Spulen. Dies dient der Wiedergabe: Spulen ändert nur die aktuelle Playerposition, niemals Audiodatei oder Cloud-Metadaten.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp" alt="Audiovorschau mit interaktiver Wellenform, verstrichener Zeit und Bedingungen für den Ersatzregler Seek." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Spulen Sie präzise mit den gezeichneten Balken. Dateien über 80 MiB oder gescheiterte Analysen nutzen stattdessen den zugänglichen Regler Seek. <a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie eine zugängliche Audiodatei im aktiven Workspace. Dosya leitet MP3, WAV, OGG/OGA, Opus, FLAC, AAC, M4A, MKA und WMA an diesen Player weiter. Wiedergabe erfordert dennoch den passenden Chromium-Codec. Die Wellenformanalyse ist auf **80 MiB** begrenzt.

## Schritte

1. Öffnen Sie eine Audiodatei unter **Dateien**. Warten Sie auf ihre Dauer.
2. Bewegen Sie den Zeiger über die Wellenform, um die Zeit abzulesen. Klicken oder ziehen Sie zum gewünschten Punkt. Der ausgefüllte Abschnitt zeigt abgespieltes Audio. Der senkrechte Positionszeiger markiert die aktuelle Position.
3. Fokussieren Sie die Wellenform. **Left Arrow** und **Right Arrow** springen fünf Sekunden. Bei normaler Wiedergabe springen **J** und **L** 15 Sekunden, **Leertaste** oder **K** wechseln zwischen Wiedergabe und Pause. In Formularfeldern werden Kurzbefehle ignoriert.
4. Vergleichen Sie die verstrichene Zeit links an der Wellenform mit der Gesamtdauer rechts.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Ansicht Files zum Öffnen der genauen Audiodatei vor dem Test des Spulens." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie hier den gewünschten Cloud-Titel, bevor Sie Positionszeiger und Zeitangaben vergleichen. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Berechnete Wellenformwerte werden nach Datei-ID und Version im Cache gespeichert. Bei Titeln über 80 MiB, gescheitertem Analyse-Download oder nicht dekodierbarem Analysedatenstrom erscheint ein normaler Regler namens **Spulen**. Allein der Wechsel zu diesem Ersatzregler stoppt die Audiowiedergabe nicht.

## Erwartetes Ergebnis

Der Positionszeiger springt zur gewählten Zeit. Die Wiedergabe läuft dort weiter. Es entstehen weder Datei noch Version oder Aktivitätsereignis, da Spulen nur den lokalen Playerzustand ändert.

## Fehlerbehebung

Bei **„Dieses Audioformat lässt sich nicht wiedergeben. Laden Sie die Datei herunter und öffnen Sie sie mit einer anderen App.“** laden Sie die Datei herunter und öffnen sie in einem passenden Player. Häufig betrifft dies WMA oder Dateien mit nicht unterstütztem Codec trotz anderer Dateiendung.

Bleibt ein einfacher Positionsregler, prüfen Sie, dass die Datei höchstens 80 MiB groß ist. Versuchen Sie es mit stabiler Verbindung erneut. Der Regler erlaubt Spulen auch ohne verfügbare Wellenformerzeugung.

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Audio-Warteschlange verwalten](/files/audio-queue)

