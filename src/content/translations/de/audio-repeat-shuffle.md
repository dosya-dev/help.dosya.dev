---
{
  "articleId": "hc-audio-repeat-shuffle",
  "locale": "de",
  "revision": 1,
  "title": "Wiederholung und Zufallswiedergabe wählen",
  "summary": "Im Web sind Zufallswiedergabe und Warteschlange wiederholen derzeit ohne Wirkung. Nutzen Sie Reihenfolge und A-B-Schleife und prüfen Sie deren Grenzen.",
  "category": "files",
  "articleSlug": "audio-repeat-shuffle",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/audio-modes.ts, apps/web/src/components/audio/queue-panel.tsx und zugehörigen Unittests geprüft. Produktive Wiedergabesteuerung nicht erneut getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Audio-Wiederholung und Zufallswiedergabe",
    "Erweiterte Audiowiedergabe",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "10b3d621e45010ddb0c7450d3916ae526374440a5161e73ada5755a8a16e1394"
}
---
Der Browser zeigt **Zufallswiedergabe** und **Warteschlange wiederholen**. Die Tasten lösen beim Klicken derzeit keine Aktion aus und ändern die Wiedergabe nicht. Die Web-Warteschlange behält ihre Reihenfolge.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" alt="Audio-Modi prüfen: wirkungslose Webtasten Shuffle queue und Repeat queue, die Listenreihenfolge oder A-B nutzen und unveränderte Zeilenfolge prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Audio-Modi prüfen: wirkungslose Webtasten Shuffle queue und Repeat queue, die Listenreihenfolge oder A-B nutzen und unveränderte Zeilenfolge prüfen. <a class="workflow-map-full" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Was derzeit funktioniert

**Als Nächstes** erlaubt direkte Zeilenwahl. **Vorheriger Titel** und **Nächster Titel** springen durch die Liste. Das Titelende wechselt zum nächsten Titel. Nach dem letzten folgt nicht der erste. Die A-B-Schleife innerhalb einer Datei ist von der Warteschlangenwiederholung getrennt.

## Schritte

1. Öffnen Sie eine Audiodatei, während mindestens zwei weitere Audiodateien geladen sind, und wählen Sie **Als Nächstes**.
2. Notieren Sie die Reihenfolge. Wählen Sie eine mittlere Zeile und prüfen Sie deren drei aktive Balken.
3. Wählen Sie **Zufallswiedergabe**. Weder Reihenfolge noch Aktiv- oder Moduszustand ändern sich. Das Symbol bestätigt keine Zufallswiedergabe.
4. Wählen Sie **Warteschlange wiederholen**. Auch dies aktiviert im Web keine Titel- oder Listenwiederholung.
5. Nutzen Sie zum Wiederholen eines Abschnitts **A-B**: einmal für den Anfang, nochmals für das Ende und ein drittes Mal zum Löschen der Grenzen. Der Abschnitt ist mindestens 2 Sekunden lang. Sein Ende wird bei Bedarf auf mindestens zwei Sekunden nach A gesetzt.
6. Nutzen Sie sonst direkte Zeilenwahl oder Titelsprünge. Die Titel folgen weiterhin der Listenreihenfolge.


### Einzelheiten zu den Modi

Ein Titelwechsel löscht alte A-B-Grenzen, da Positionen nicht sicher übertragbar sind. Ein gesetzter Sleep-Timer ist separat und kann bestehen bleiben. Die Wiedergabegeschwindigkeit wechselt nacheinander zwischen 0,5×, 0,75×, 1×, 1,25×, 1,5×, 1,75× und 2×. Die Reihenfolge bleibt dabei unverändert.

Warteschlangenaktionen ändern keine hochgeladenen Objekte. Nach dem Test ist keine Cloud-Wiederherstellung nötig. Scheint Ihre Browsersitzung Titel zufällig abzuspielen oder zu wiederholen, vergleichen Sie aktive Zeile und Liste und laden Sie vor einer Meldung neu. Im aktuellen Quellcode ändern diese Symbole im Web keinen Zustand.

## Erwartetes Ergebnis

Webaudio folgt der sichtbaren Reihenfolge. Wirkungslose Misch- und Wiederholungssymbole ändern sie nicht. A-B wiederholt nur den gewählten Abschnitt des aktuellen Titels.

## Weitere Anleitungen

- [Audio-Warteschlange verwalten](/files/audio-queue)
- [Falschen Warteschlangentitel korrigieren](/files/audio-queue-wrong-track)
