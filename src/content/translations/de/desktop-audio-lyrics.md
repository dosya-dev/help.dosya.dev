---
{
  "articleId": "hc-desktop-audio-lyrics",
  "locale": "de",
  "revision": 1,
  "title": "Liedtext im Desktop-Audioplayer anzeigen",
  "summary": "Lesen Sie eingebettete Liedtexte in der Desktop-Audiovorschau, folgen Sie zeitmarkierten Zeilen bei der Wiedergabe und klären Sie, warum der Tab Liedtext fehlt.",
  "category": "desktop",
  "articleSlug": "desktop-audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/LyricsPanel.tsx, apps/desktop/src/renderer/components/files/audio/useLyrics.ts, apps/desktop/src/renderer/components/files/audio/useAudioTags.ts, packages/audio-player/src/lyrics/lrc.ts, packages/audio-player/src/tags/parse.ts und apps/desktop/tests/e2e/audio-viewer.spec.ts geprüft. Bestätigt: 256-KiB-Lesezugriff am Dateianfang, Liedtext nur aus ID3, Darstellung mit/ohne Zeitmarken, Scrollen zur aktiven Zeile und fehlender Tab. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Desktop-Audio: Liedtext",
    "Desktop-Medienwiedergabe",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "db1e6958d75fcfde8bcb6ffba1e0c376d18325fedbb3b492df56e8b53fa2aebe"
}
---
Dosya zeigt Liedtext aus einem ID3-Liedtextfeld nahe dem Anfang einer Audiodatei. Es sucht keine benachbarte `.lrc`-Datei, lädt keinen Liedtext von externen Diensten und liest ihn nicht aus MP4/M4A-Metadaten.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp" alt="Audioplayer-Tab Lyrics mit eingebetteten zeitmarkierten Zeilen, die der aktuellen Wiedergabeposition folgen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der Tab Lyrics liest den Liedtext-Tag des Titels. Zeitmarkierte Einträge werden mit der Wiedergabe hervorgehoben und weitergescrollt. <a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Wählen Sie einen ID3-Titel mit Liedtext in den ersten **256 KiB**. Der Desktop-Player liest diesen Anfang einmal per Bereichsanfrage über die autorisierte Rohdaten-URL. Größere, dabei abgeschnittene Tags können unvollständige oder leere Metadaten liefern. Der MP4/M4A-Parser liefert gegebenenfalls Titel, Interpret, Album und Cover, aber keinen Liedtext. Kein gelesener Tag wird in den Cloud-Speicher zurückgeschrieben.

## Schritte

1. Öffnen Sie den Titel unter **Dateien**. Warten Sie auf die Metadaten.
2. Wählen Sie **Liedtext** neben **Als Nächstes**. Der Tab erscheint nur bei nicht leerem eingebettetem Liedtext.
3. Starten Sie die Wiedergabe. Zeitmarkierte Zeilen im LRC-Stil innerhalb des Liedtext-Tags werden zu ihrer Einsatzzeit hervorgehoben und zur Mitte des Bereichs gescrollt.
4. Lesen Sie Liedtext ohne Zeitmarken der Reihe nach. Dabei wird keine aktive Zeile nachverfolgt.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Dateikontext zur Auswahl eines Titels mit eingebetteten Liedtext-Metadaten." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie hier die Quelldatei mit Metadaten. Eine separate Liedtext-Begleitdatei wird vom Audiobereich nicht gelesen. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Hervorhebung folgt der aktuellen Zeit des Audioelements. Beim Vor- und Zurückspringen wird daher die aktive Zeile neu bestimmt. Einstellungen für reduzierte Bewegung lassen die Ansicht sofort statt fließend scrollen.

## Erwartetes Ergebnis

Eingebetteter Text erscheint ohne Änderung der Quelldatei. Synchronisierte Zeilen folgen der aktuellen Wiedergabeposition. Ohne Zeitmarken bleibt der Liedtext statisch.

## Fehlerbehebung

Fehlt **Liedtext**, fand der Zugriff auf die ersten 256 KiB keinen nutzbaren ID3-Liedtext. Ergänzen Sie ihn mit einem separaten Tag-Editor in einer ID3-kompatiblen Datei, laden Sie die überarbeitete Datei entsprechend hoch und öffnen Sie sie erneut. MP4/M4A-Liedtextfelder oder benachbarte `.lrc`-Dateien füllen diesen Bereich nicht.

Ein Dekodierungsfehler des Players ist unabhängig vom Liedtext-Parsing. Zeigt Dosya **„Dieses Audioformat lässt sich nicht wiedergeben. Laden Sie die Datei herunter und öffnen Sie sie mit einer anderen App.“**, laden Sie den Titel herunter und spielen Sie ihn mit Software ab, die den Codec unterstützt.

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Audio-Warteschlange verwalten](/files/audio-queue)

