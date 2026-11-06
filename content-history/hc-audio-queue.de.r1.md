---
{
  "articleId": "hc-audio-queue",
  "locale": "de",
  "revision": 1,
  "title": "Audio-Warteschlange verwalten",
  "summary": "Nutzen Sie die Audio-Warteschlange im Web und mobil. Prüfen Sie Reihenfolge, mobile 500-Titel-Grenze und Fehler beim Laden oder Dekodieren einzelner Titel.",
  "category": "files",
  "articleSlug": "audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/mobile/src/player/queue.ts und apps/mobile/src/player/controller.ts geprüft. Produktive Wiedergabe nicht getestet. Keine Aktion in Produktion ausgeführt.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Audio-Warteschlange",
    "Medien- und Dokumentvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "b63a223d0885d06aff148ec93e8551f5669c31b4c62733a314c50abc106ac9de"
}
---
Im Web bildet **Als Nächstes** die Warteschlange aus bereits geladenen Audiodateien der Dateiansicht. Mobil können weitere Seiten desselben Ordners mit gleichem Filter und gleicher Sortierung geladen werden, höchstens 500 spielbare Titel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-workflow-map-2026-10-14.webp" alt="Audio-Warteschlange: Up next, aktiver Titel, direkte Zeilenwahl, Titelsprung und mobile Obergrenze." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie zuerst die Reihenfolge. Wählen Sie dann eine Zeile oder testen Sie mit Previous track und Next track die Titelsprünge. <a class="workflow-map-full" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie eine unbeschränkte Audiodatei im richtigen Ordner. Mobil entfallen Dateien, deren Sperrmodus nicht **none** ist. Nach dem Entsperren gesperrter Dateien ist eine separate eingebettete Wiedergabe möglich.
- Prüfen Sie mobil Sortierung und Filter unter Dateien. Weitere Seiten behalten diese Reihenfolge.
- Im Web lädt **Als Nächstes** keine unbekannten Listenseiten. Ein Titel außerhalb der geladenen Dateimenge erscheint nicht allein deshalb, weil er im selben Ordner liegt.

## Schritte

1. Starten Sie die Audiovorschau und suchen Sie **Als Nächstes**. Die Anzahl entspricht den Audiodateien der aktuellen Dateiansicht.
2. Suchen Sie die aktive Zeile. Statt ihrer Nummer zeigt sie drei Balken. Diese pulsieren während der Wiedergabe und stehen bei Pause still.
3. Wählen Sie eine andere Zeile für den direkten Titelwechsel. Quelle, Tags, Wellenform, Schleife und aktiver Index werden aktualisiert.
4. Wählen Sie **Nächster Titel** für die nächste Zeile. Auch das natürliche Titelende wechselt im Web weiter. Beim letzten Eintrag ist die Taste deaktiviert.
5. Wählen Sie **Vorheriger Titel**. Nach mehr als 3 Sekunden beginnt der Titel bei 0 neu. Bis einschließlich 3 Sekunden wird der vorherige Titel gewählt. Am Listenanfang ist dies deaktiviert.
6. Mobil mischt **Zufällig abspielen** nur nachfolgende Titel und kann die ursprüngliche Reihenfolge herstellen. **Wiederholen** wechselt zwischen aus, Warteschlange und Titel. Bei mehr als 500 geeigneten Titeln erscheint **Warteschlange auf 500 Titel begrenzt.**

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Medienansicht als Referenz für die Dateiliste, deren Audiodateien die Web-Warteschlange bilden." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Web-Warteschlange nutzt die Audiodateien der offenen Dateiansicht. Cloud-Objekte werden dabei weder verschoben noch dupliziert. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Aktuelle Webgrenzen und Fehlerbehebung

Die Webliste **Als Nächstes** ist schreibgeschützt. Zeilenwahl ändert die Wiedergabe. Umsortieren durch Ziehen und Entfernen sind nicht möglich. Die sichtbaren Tasten **Zufallswiedergabe** und **Warteschlange wiederholen** lösen derzeit keine Änderung aus. Prüfen Sie die Reihenfolge über Zeilen und Titelsprünge.

Bei **Dieser Browser kann dieses Audioformat nicht dekodieren. Laden Sie die Datei herunter, um sie in einer anderen App abzuspielen.** bleibt die Warteschlange erhalten, doch der Titel spielt im Browser nicht. Herunterladen erstellt eine separate lokale Kopie. Warteschlangenaktionen verschieben, kopieren oder löschen keine Cloud-Dateien und benennen sie nicht um. Die Webliste wird neu aufgebaut und nicht als Wiedergabeliste gespeichert.

## Erwartetes Ergebnis

Die markierte Zeile und der hörbare Titel stimmen überein. Direkte Auswahl und Titelsprünge folgen der sichtbaren Reihenfolge. Mobile Warteschlangen enden bei 500 Einträgen. Cloud-Dateien bleiben im jeweiligen Ordner.

## Weitere Anleitungen

- [Steuerung der Medienvorschau](/files/media-preview-controls)
- [Dateien in der Vorschau öffnen](/files/preview-files)
