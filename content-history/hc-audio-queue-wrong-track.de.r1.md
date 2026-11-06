---
{
  "articleId": "hc-audio-queue-wrong-track",
  "locale": "de",
  "revision": 1,
  "title": "Falschen Titel in der Audio-Warteschlange korrigieren",
  "summary": "Prüfen Sie geladene Titel, aktive Zeile mit den Balken und direkte Auswahl. Beachten Sie den Unterschied zwischen Vorheriger Titel und dem Tastaturkurzbefehl.",
  "category": "files",
  "articleSlug": "audio-queue-wrong-track",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/web/src/components/audio/use-audio-keys.ts und deren gezielten Tests geprüft. Produktive Warteschlangenwiedergabe nicht erneut getestet.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "Falscher Audio-Titel in Warteschlange",
    "Fehlerbehebung bei Audiowiedergabe",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "193b4c3656751a5e21c7e03a48ab0d2333878f05c5b35e5cd79ac49f49421181"
}
---
Im Web enthält **Als Nächstes** nur Audiodateien aus der bereits geladenen Dateiansicht. Es werden weder unbekannte Seiten geladen noch andere Ordner zur Ergänzung durchsucht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" alt="Audio-Warteschlange prüfen: aktive Zeile mit drei Balken finden, gewünschten geladenen Titel wählen, Titelsprünge und angezeigte Identität prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Audio-Warteschlange prüfen: aktive Zeile mit drei Balken finden, gewünschten geladenen Titel wählen, Titelsprünge und angezeigte Identität prüfen. <a class="workflow-map-full" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Vor dem Start

- Kehren Sie zum Ordner zurück. Prüfen Sie die aktive Liste und öffnen Sie die gewünschte Datei erneut.
- Die Web-Warteschlange enthält nur Audiodateien, die der Viewer erhält. Andere Workspace-Dateien werden nicht automatisch ergänzt.
- Warteschlangenaktionen steuern nur die Wiedergabe. Sie verschieben oder duplizieren keine Cloud-Dateien.

## Schritte

1. Öffnen Sie **Als Nächstes**. Die aktuelle Zeile zeigt statt ihrer Nummer drei Balken. Sie bewegen sich während der Wiedergabe und stehen bei Pause still.
2. Vergleichen Sie Dateiname ohne Endung und Größe mit dem großen Titel. Eingebettete Tags können einen anderen Titel als den Cloud-Dateinamen zeigen.
3. Wählen Sie die gewünschte Zeile direkt. Der Viewer öffnet diese Datei und setzt die frühere A-B-Schleife zurück.
4. Testen Sie **Nächster Titel**. Auch das natürliche Ende schaltet weiter. Die letzte Zeile hat keinen Folgetitel.
5. Testen Sie **Vorheriger Titel**. Nach mehr als 3 Sekunden beginnt der aktuelle Titel bei null. Bis einschließlich 3 Sekunden wird die vorherige Zeile gewählt.
6. Umschalt + Pfeil links fordert stets die vorherige Zeile an. Es verwendet nicht die 3-Sekunden-Neustartregel der Taste.


### Wenn die gewünschte Zeile fehlt

Schließen Sie den Viewer, laden Sie den richtigen Ordner bzw. die Listenseite und öffnen Sie den Titel neu. In der Browserliste lassen sich keine einzelnen Zeilen hinzufügen, entfernen oder durch Ziehen umordnen. **Zufallswiedergabe** und **Warteschlange wiederholen** lösen derzeit beim Klicken keine Aktion aus und korrigieren die Reihenfolge nicht.

Bei einem Dekodierungsfehler erscheint **Dieser Browser kann dieses Audioformat nicht dekodieren. Laden Sie die Datei herunter, um sie in einer anderen App abzuspielen.** Der Titel kann gewählt bleiben, obwohl kein Ton kommt. Identifizieren Sie ihn anhand von Dateiname und Fehlerzustand, nicht nur am Klang.

## Erwartetes Ergebnis

Die Zeile mit den Balken, der Haupttitel und hörbarer Inhalt gehören zur selben Datei. Weitere Titelsprünge folgen der sichtbaren Reihenfolge. Cloud-Objekte werden nicht geändert.

## Weitere Anleitungen

- [Audio-Warteschlange verwalten](/files/audio-queue)
- [Audio per Tastatur steuern](/files/audio-keyboard-controls)
