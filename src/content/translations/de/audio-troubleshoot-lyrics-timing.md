---
{
  "articleId": "hc-audio-troubleshoot-lyrics-timing",
  "locale": "de",
  "revision": 1,
  "title": "Nicht zur Wiedergabe passenden Liedtext korrigieren",
  "summary": "Prüfen Sie Zeitstempelsyntax, sortierte Zeitmarken, Wiedergabezeit und Ersatzanzeige ohne Zeitmarken, wenn der Browser Liedtext falsch hervorhebt.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-lyrics-timing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von packages/audio-player/src/lyrics/lrc.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx und deren Unittests geprüft. Produktive Liedtextzeiten nicht erneut getestet.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "Liedtext-Zeitangaben prüfen",
    "Fehlerbehebung bei Audiowiedergabe",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "15c38616a6d99924550b3c85e62b6fa8d9855da65232150ad67ab32125a2ec6f"
}
---
Der Webplayer hebt die Zeile mit der letzten erkannten Zeitmarke hervor, deren Zeitpunkt bei der Wiedergabe erreicht oder bereits überschritten ist. Sie wird zur Mitte gescrollt oder bei reduzierter Bewegung ohne sanften Übergang angesprungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" alt="Liedtextzeiten korrigieren: Wiedergabe und Zeitmarken vergleichen, Syntax prüfen, separaten korrigierten Test hochladen und Zeitgrenzen überspringen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Liedtextzeiten korrigieren: Wiedergabe und Zeitmarken vergleichen, Syntax prüfen, separaten korrigierten Test hochladen und Zeitgrenzen überspringen. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Unterstützte Zeitsyntax

Eine Zeile mit Zeitmarke beginnt mit `[mm:ss]`, `[mm:ss.xx]` oder `[mm:ss:xx]`. Minuten haben ein bis drei, Sekunden genau zwei Stellen. Jeder Zeitstempel einer Zeile erzeugt eine eigene Zeitmarke. Alle werden zeitlich sortiert. Sobald eine gültige Zeitmarke vorliegt, entfallen Zeilen ohne gültigen führenden Zeitstempel und Metadatenköpfe.

## Schritte

1. Öffnen Sie die MP3 im Browser und wählen Sie **Liedtext**. Starten Sie bei einer klar erkennbaren Zeile.
2. Vergleichen Sie Zeit und aktive Zeile. Springen Sie zu Positionen kurz vor und kurz nach der Zeitmarke, um falsche Zeitangaben von verzögerter Audiokodierung zu unterscheiden.
3. Prüfen Sie den eingebetteten Liedtext einer lokalen Kopie auf fehlende Klammern, einstellige Sekunden, unzulässige Stundenfelder, Dezimalkommas oder Zeitstempel nach dem Text.
4. Prüfen Sie einen unterstützten ID3-`USLT`/`ULT`-Frame oder eine passende `TXXX`/`TXX`-Beschreibung innerhalb der ersten 256 KiB.
5. Korrigieren Sie Zeiten lokal und laden Sie eine separate Testdatei hoch. Öffnen Sie sie und testen Sie mehrere Zeitgrenzen vor dem Ersetzen des Originals.


### Einfacher Text und Zeitversatz

Die Ersatzanzeige als einfacher Text gilt für sämtliche Zeilen oder gar nicht. Ohne erkannte Zeitmarke erscheinen alle nicht leeren Rohzeilen bei Zeit null ohne Hervorhebung, auch fehlerhafte und kopfartige Zeilen. Schon bei einer gültigen Marke erscheinen nur gültige Zeitzeilen. Der Parser sortiert unsortierte Marken. Er erkennt keinen globalen Versatz und gleicht Stille vor der Musik nicht aus.

Korrigieren Sie bei durchgehend zu frühen oder späten Zeilen die Quellzeitstempel. dosya hat keinen Liedtext-Editor. Das Hochladen korrigierter Medien ändert Cloud-Bytes und können aktuelle Freigaben betreffen. Bewahren Sie das Original bis zur Bestätigung durch den Test auf.

## Erwartetes Ergebnis

Bei Text mit Zeitmarken wird jede gültige Marke beim Überschreiten ihrer Zeit aktiv. Andere Zeilen fehlen. Ohne erkannte Marken bleiben alle nicht leeren Zeilen ohne Synchronisierung lesbar. Testen und Spulen ändern die Audiodatei nicht.

## Weitere Anleitungen

- [Synchronisierten Audio-Liedtext anzeigen](/files/audio-lyrics)
- [Fehlenden Liedtext prüfen](/files/audio-lyrics-troubleshoot)
