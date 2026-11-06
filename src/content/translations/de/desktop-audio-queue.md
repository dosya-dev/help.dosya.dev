---
{
  "articleId": "hc-desktop-audio-queue",
  "locale": "de",
  "revision": 1,
  "title": "Die Audio-Warteschlange in der Desktop-App nutzen",
  "summary": "Spielen Sie Audiodateien in der bestehenden Ordnerreihenfolge ab, wählen Sie andere Titel und beachten Sie Vor-/Zurück-Navigation und automatischen Wechsel an den Warteschlangengrenzen.",
  "category": "desktop",
  "articleSlug": "desktop-audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/QueuePanel.tsx, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, apps/desktop/src/renderer/lib/file-type.ts und apps/desktop/tests/e2e/audio-viewer.spec.ts geprüft. Bestätigt: Filterung der Nachbardateien, feste Reihenfolge, Navigationsgrenzen, Drei-Sekunden-Neustartregel und automatischer Titelwechsel. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Desktop-Audio-Warteschlange",
    "Desktop-Medienwiedergabe",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6088a10e7fe95e4be7e1c44f024c70784c059b6b51718eca43a4daec4031fc15"
}
---
Die Desktop-Warteschlange entsteht automatisch aus benachbarten Audiodateien, die bereits in der Dateiansicht geladen sind. Sie behält deren Reihenfolge. Der Bereich bietet weder Umordnen noch Hinzufügen.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp" alt="Audioplayer-Bereich Up next mit Nachbartiteln in fester Dateiansichtsreihenfolge und hervorgehobener aktiver Zeile." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Up next entsteht aus benachbarten Audiodateien, die bereits in der Dateiansicht vorhanden sind. Die Reihenfolge lässt sich nicht manuell ändern. <a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie eine Audiodatei aus einem Ordner mit mindestens einer weiteren erkannten Audiodatei. **Als Nächstes** erscheint nur bei mehr als einem Titel. Der Zugriff entspricht dem Dateizugriff. Es gibt keine eigene Warteschlangen-Tarif- oder Rolleneinstellung.

## Schritte

1. Öffnen Sie den ersten Titel und wählen Sie **Als Nächstes**. Die Kennzeichnung zeigt die Zahl der Audiodateien in der Nachbardateiliste der Ansicht.
2. Prüfen Sie die hervorgehobene Zeile. Jede Zeile zeigt Nummer, Titelname und Dateigröße. Die aktive Zeile hat eine Wiedergabeanzeige.
3. Wählen Sie eine andere Zeile, um genau diese Cloud-Datei in der Ansicht zu öffnen. Sie wird weder kopiert noch verschoben.
4. Nutzen Sie **Nächster Titel**, sofern der aktuelle Titel nicht der letzte ist. Wählen Sie **Vorheriger Titel** in den ersten drei Sekunden für den vorigen Titel. Nach drei Sekunden startet diese Schaltfläche den aktuellen Titel bei 00:00 neu.
5. Lassen Sie einen Titel zum Test des automatischen Wechsels enden. Danach öffnet sich der folgende Titel, sofern vorhanden. Am letzten Titel stoppt die Wiedergabe.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Mediathek, deren geladene benachbarte Audiodateien die Reihenfolge unter Up next bestimmen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Warteschlange übernimmt den Kontext dieser Dateiansicht. Prüfen Sie vor dem Reihenfolgetest Ordner und sichtbare Nachbardateien. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Tastaturaktionen unterscheiden sich etwas: **Shift+Right Arrow** öffnet den nächsten Titel, **Shift+Left Arrow** immer den vorigen, unabhängig von der Wiedergabezeit. Beim Tippen in Eingabe-, Auswahl- oder bearbeitbare Felder ignoriert der Player diese Tasten.

## Erwartetes Ergebnis

Eine gewählte Warteschlangenzeile öffnet genau diese Audiodatei. Am Titelende folgt der nächste Titel; jeder wird einmal gespielt. Dabei werden gespeicherte Elemente weder umbenannt noch umgeordnet oder anderweitig geändert.

## Fehlerbehebung

Fehlt **Als Nächstes**, öffnen Sie einen Titel erneut aus dem Ordner, wenn mehrere unterstützte benachbarte Audiodateien vorhanden sind. Eine gefilterte oder unvollständige Dateiliste kann eine Warteschlange mit nur einem Titel ergeben.

Reagiert die Titelnavigation nicht, prüfen Sie die jeweilige Warteschlangengrenze. Scheitert die Wiedergabe selbst, zeigt der Player **„Dieses Audioformat lässt sich nicht wiedergeben. Laden Sie die Datei herunter und öffnen Sie sie mit einer anderen App.“**

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Audio-Warteschlange verwalten](/files/audio-queue)

