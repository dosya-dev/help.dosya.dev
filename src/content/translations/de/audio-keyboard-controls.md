---
{
  "articleId": "hc-audio-keyboard-controls",
  "locale": "de",
  "revision": 1,
  "title": "Audiowiedergabe per Tastatur steuern",
  "summary": "Steuern Sie Browseraudio mit Leertaste, K, J, L, M und Pfeiltasten. Prüfen Sie Sprungweiten, Titelwechsel und Ausnahmen bei Eingabefeldern.",
  "category": "files",
  "articleSlug": "audio-keyboard-controls",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/audio/use-audio-keys.ts, apps/web/src/components/audio/audio-player.tsx und apps/web/src/components/audio/audio-player.test.tsx geprüft. Produktives Tastaturverhalten nicht erneut getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Audio per Tastatur steuern",
    "Erweiterte Audiowiedergabe",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "196dd68c30b2038e337251464d09381ebec05d69407811513e59fdcaa5e3a5c6"
}
---
Die Browser-Audioansicht aktiviert Tastaturkurzbefehle, solange der Player offen ist. Eingaben in Textfeldern, Auswahllisten und bearbeitbaren Elementen werden ignoriert. Das Tippen in diesen Feldern ändert die Wiedergabe nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" alt="Audio per Tastatur: Wiedergabe erlauben, Fokus außerhalb bearbeitbarer Felder setzen, Spul- und Stummtasten testen und je Taste eine Reaktion prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Audio per Tastatur: Wiedergabe erlauben, Fokus außerhalb bearbeitbarer Felder setzen, Spul- und Stummtasten testen und je Taste eine Reaktion prüfen. <a class="workflow-map-full" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Tastaturkurzbefehle

- Leertaste oder K wechselt zwischen Wiedergabe und Pause.
- J springt 15 Sekunden zurück, L 15 Sekunden vor.
- Pfeil links und rechts springen je 5 Sekunden.
- Umschalt + Pfeil links wählt den vorherigen, Umschalt + Pfeil rechts den nächsten Titel.
- M schaltet den Ton aus oder ein.

## Schritte

1. Öffnen Sie eine spielbare Audiodatei im Web und wählen Sie einmal **Abspielen**, um die Wiedergabe im Browser zu erlauben.
2. Setzen Sie den Fokus außerhalb von Textfeld, Auswahlliste und bearbeitbarem Kommentarfeld.
3. Drücken Sie Leertaste oder K. Prüfen Sie Symbol und verstrichene Zeit zusammen.
4. Testen Sie mit J und L Sprünge um 15 Sekunden. Das Ziel bleibt zwischen 0 und der bekannten Dauer.
5. Testen Sie mit den Pfeiltasten ohne Zusatztaste Sprünge um 5 Sekunden. dosya verhindert dabei die Navigation der äußeren Dateiansicht.
6. Nutzen Sie bei weiteren Titeln in **Als Nächstes** Umschalt + Pfeil links/rechts. Der Tastaturkurzbefehl mit Pfeil links fordert stets die vorherige Zeile an. Anders als **Vorheriger Titel** startet er nach mehr als 3 Sekunden nicht zuerst den aktuellen Titel neu.
7. Drücken Sie M und prüfen Sie am Lautstärkesymbol den Tonzustand.


### Wenn ein Kurzbefehl nichts bewirkt

Mit Meta, Strg oder Alt kombinierte Tasten werden ignoriert, ebenso Eingaben in Eingabe-, Text-, Auswahl- oder bearbeitbaren Feldern. Klicken Sie auf den Playerhintergrund und versuchen Sie es erneut. Vorheriger und nächster Titel halten an Listengrenzen an.

Bei **Dieser Browser kann dieses Audioformat nicht dekodieren. Laden Sie die Datei herunter, um sie in einer anderen App abzuspielen.** können Kurzbefehle die Quelle nicht dekodierbar machen. Herunterladen erstellt eine lokale Kopie und repariert die Cloud-Datei nicht.

## Erwartetes Ergebnis

Zeit, Wiedergabe, Tonzustand oder aktive Zeile ändern sich je unterstütztem Kurzbefehl genau einmal. Datei und Reihenfolge bleiben unverändert.

## Weitere Anleitungen

- [Audio-Warteschlange verwalten](/files/audio-queue)
- [Mit der Wellenform spulen](/files/audio-waveform-seek)
