---
{
  "articleId": "hc-selection-nonadjacent-files",
  "locale": "de",
  "revision": 1,
  "title": "Nicht benachbarte Dateien auswählen",
  "summary": "Wählen Sie im Web nicht benachbarte Dateien per Auswahlfeld oder Command-/Strg-Klick, beachten Sie gesperrte Zeilen und gemischte Eintragsarten und prüfen Sie die genaue Auswahlzahl.",
  "category": "files",
  "articleSlug": "selection-nonadjacent-files",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx und apps/web/src/components/library/library-view.tsx im Quellcode geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "nicht benachbarte Dateien auswählen",
    "Mehrfachauswahl von Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "87a5109ca59e0d835133cf17d2d4a8b31b9d3e27fabda34e64cda281c668ecd2"
}
---
Unter **Dateien** im Web ergänzt die Auswahl getrennter Einträge die bestehende Auswahl. Nutzen Sie Zeilenfelder oder Command-Klick unter macOS bzw. Strg-Klick unter Windows/Linux, um Einträge auszuwählen, ohne sie zu öffnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" alt="Getrennte Auswahl: eine Datei wählen, jede Markierung und die Gesamtzahl prüfen, passende Sammelaktion wählen oder mit Clear ohne Dateiänderung zurücksetzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Getrennte Auswahl: eine Datei wählen, jede Markierung und die Gesamtzahl prüfen, passende Sammelaktion wählen oder mit Clear ohne Dateiänderung zurücksetzen. <a class="workflow-map-full" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

In normalen Ordnerlisten öffnet ein Zeilenklick ohne Zusatztaste die Details, statt die Auswahl zu erweitern. In der Bilder-, Video- oder Dokument-Mediathek wählt ein normaler Klick nach Beginn der Auswahl eine Zeile aus oder ab. Vollständig gesperrte Dateien sind erst nach dem Entsperren auswählbar.

## Schritte

1. Beginnen Sie mit dem Auswahlfeld der ersten Datei oder mit Command-/Strg-Klick Ihres Systems.
2. Ergänzen Sie jede getrennt liegende Datei; lassen Sie Zwischenzeilen ungewählt.
3. Lesen Sie die Gesamtzahl `_N_ selected` und prüfen Sie jeden markierten Dateinamen.
4. Korrigieren Sie die Auswahl durch erneuten Klick auf ein gewähltes Feld oder erneuten Command-/Strg-Klick auf versehentlich gewählte Dateien.
5. Prüfen Sie die angebotene Aktion: **Teilen** erlaubt mehrere Dateien, aber keine Mischung aus Dateien und Ordnern.
6. Starten Sie erst nach der Prüfung oder drücken Sie **Zurücksetzen**, um alles ohne Dateiänderung abzuwählen.

Die Auswahl gehört zur aktuellen Ansicht und wird beim Wechsel des Ordners, der Mediathekansicht, der Suchanfrage oder des Workspaces geleert. Command-/Strg+A ruft **Alle auswählen** für die geladene Ansicht auf; damit wird keine einzelne Zeile ergänzt. Löschen erfordert weiterhin eine eigene Bestätigung.

## Erwartetes Ergebnis

Nur die einzeln gewählten Dateien sind markiert; die Auswahlzahl stimmt. Zwischenzeilen bleiben unberührt. Das Zurücksetzen der Auswahl ändert keine Cloud-Inhalte.

## Verwandte Anleitungen

- [Mehrere Dateien auswählen](/files/select-multiple-files)
- [Eine Dateiauswahl zurücksetzen](/files/clear-file-selection)
