---
{
  "articleId": "hc-music-player",
  "locale": "de",
  "revision": 1,
  "title": "Den Musik-Player und „Wiedergabe läuft“ nutzen",
  "summary": "Die Wiedergabe über die Player-Leiste in Musik steuern, „Wiedergabe läuft“ für Warteschlange und Liedtext öffnen, Tastaturkurzbefehle nutzen und die Unterschiede zwischen Desktop und Handy kennen.",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts und apps/api/src/pages/api/upload/[sessionId]/complete.ts quellengeprüft. Sperrbildschirm und Mediensteuerung des Systems wurden nur im Code geprüft. Der Player auf dem Handy wurde nicht auf Liedtexte geprüft.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "Wiedergabe läuft",
    "Musik-Player",
    "Als Nächstes",
    "Musik-Warteschlange",
    "Liedtext",
    "Song wiederholen",
    "Zufallswiedergabe",
    "Tastaturkurzbefehle Musik",
    "Mini-Player"
  ],
  "sourceRevision": 1,
  "sourceHash": "1d445b4fe74e384c06acf7838b94915ba6a3a0c0023d77545be7ecb859337dce"
}
---
Wenn in Musik ein Song läuft, liegt am unteren Rand jeder Musikseite eine Player-Leiste. Die Wiedergabe läuft weiter, während Sie in andere Bereiche von dosya wechseln. Die Zeile Musik in der Seitenleiste zeigt dann einen Equalizer, damit Sie zurückfinden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="Vier Schritte: die Player-Leiste, „Wiedergabe läuft“ öffnen, zu Als Nächstes und Liedtext wechseln und die Wiederholung nutzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Player-Leiste bleibt am unteren Rand jeder Musikseite. „Wiedergabe läuft“ ergänzt Warteschlange und Liedtext. <a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Die Player-Leiste

Die Leiste enthält **Zufällig**, **Vorheriger Titel**, **Abspielen** oder **Pause**, **Nächster Titel** und **Wiederholen**, eine Fortschrittsleiste, ein Herz für Favoriten, **Liedtext**, **Queue** und die Lautstärke. Wiederholen wechselt von „Alle wiederholen“ zu „Song wiederholen“ und dann zu aus. Vorheriger Titel startet den Song neu, wenn bereits mehr als drei Sekunden gespielt wurden.

Wählen Sie das Cover, um **Wiedergabe läuft** zu öffnen.

## Schritte

1. Starten Sie in Musik einen Song, ein Album oder eine Playlist.
2. Wählen Sie das Cover in der Player-Leiste, um **Wiedergabe läuft** zu öffnen.
3. Öffnen Sie den Tab **Als Nächstes**, um die Warteschlange zu sehen.
4. Öffnen Sie den Tab **Liedtext**, um mitzulesen.
5. Springen Sie mit den Schaltflächen für 15 Sekunden zurück und vor oder über die Wellenform.
6. Wählen Sie **Zurück** und prüfen Sie, dass der Song in der Player-Leiste weiterläuft.

## Liedtext

Liedtexte stammen aus den Tags der Song-Datei selbst. Zeitgesteuerte Liedtexte scrollen mit dem Song mit, einfache erscheinen als Text. Eine separate .lrc-Datei neben dem Song wird nicht verwendet. Sehen Sie **Kein Liedtext in dieser Datei**, enthält die Datei keinen. Siehe [Synchronisierten oder eingebetteten Liedtext anzeigen](/files/audio-lyrics).

## Tastaturkurzbefehle

Diese funktionieren auf Musikseiten, solange kein Dialog geöffnet ist.

| Taste | Aktion |
|---|---|
| Leertaste oder K | Abspielen oder pausieren |
| Pfeil links oder rechts | 5 Sekunden zurück oder vor |
| J oder L | 15 Sekunden zurück oder vor |
| Umschalt + Pfeil links oder rechts | Vorheriger oder nächster Song |
| M | Stummschalten |

## In den Apps

- **Desktop-App:** Die Player-Leiste erscheint auf jeder Seite, nicht nur in Musik, und **Mini-Player öffnen** öffnet ein kleines eigenes Fenster. Eine Seite „Wiedergabe läuft“ und eine Liedtextansicht gibt es dort nicht. Zufallswiedergabe finden Sie auf den Listenseiten.
- **Handy-App:** Ein Vollbild-Player bietet Zufallswiedergabe und Wiederholen. Mit CarPlay läuft Musik auch im Auto.

Einen Song, den der Browser nicht abspielen kann, überspringt der Player. Ein Wechsel des Workspaces beendet die Wiedergabe und leert die Warteschlange, denn Musik gehört zu genau einem Workspace.

## Erwartetes Ergebnis

Die Wiedergabe läuft weiter, während Sie navigieren, die Warteschlange unter **Als Nächstes** entspricht dem, was Sie gestartet haben, und die Kurzbefehle reagieren auf Musikseiten.

## Weitere Anleitungen

- [Ihre Musik in dosya hören](/files/music-listen)
- [Audiowiedergabe per Tastatur steuern](/files/audio-keyboard-controls)
