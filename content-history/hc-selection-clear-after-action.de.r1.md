---
{
  "articleId": "hc-selection-clear-after-action",
  "locale": "de",
  "revision": 1,
  "title": "Auswahl nach einer Sammelaktion zurücksetzen",
  "summary": "Setzen Sie die Datei- und Ordnerauswahl im Web zurück, erkennen Sie automatische Rücksetzungen nach Sammelaktionen und vermeiden Sie alte IDs in anderen Ansichten.",
  "category": "files",
  "articleSlug": "selection-clear-after-action",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx und apps/web/src/lib/bulk-run.ts im Quellcode geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "Auswahl nach Aktion zurücksetzen",
    "Mehrfachauswahl von Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "1844f133d4710147599fe69077290f8e7c8befc278670c54433b7b756d0b6f61"
}
---
Unter **Dateien** im Web werden die IDs gewählter Dateien und Ordner getrennt gespeichert; die Sammelleiste zeigt ihre Gesamtzahl. Mit **Zurücksetzen** verlassen Sie die Auswahl, ohne eine weitere Aktion zu starten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" alt="Auswahl zurücksetzen: Gesamtzahl prüfen, Clear drücken, bisherigen Auswahlkontext verlassen und mit einem unbedenklichen Eintrag die neue Zahl eins prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Auswahl zurücksetzen: Gesamtzahl prüfen, Clear drücken, bisherigen Auswahlkontext verlassen und mit einem unbedenklichen Eintrag die neue Zahl eins prüfen. <a class="workflow-map-full" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Verschieben, Löschen in den Papierkorb, endgültiges Löschen, Wiederherstellen und andere erfolgreiche Sammelaktionen setzen die Auswahl nach Abschluss zurück. Auch ein Wechsel von Ordner, Ansicht, Mediathektyp, Suchanfrage oder aktivem Workspace setzt sie zurück. Das Abbrechen eines Dialogs kann die Zeilen zur Korrektur ausgewählt lassen.

## Schritte

1. Lesen Sie die Zahl `_N_ selected` und prüfen Sie vor der Aktion jede markierte Datei und jeden Ordner.
2. Bestätigen Sie den Dialog oder brechen Sie ihn ab, während die Auswahl sichtbar ist. Nehmen Sie nicht an, dass **Abbrechen** die ausgewählten IDs ändert.
3. Drücken Sie rechts in der Sammelleiste **Zurücksetzen**, um Datei- und Ordnerauswahl zu leeren.
4. Prüfen Sie, dass die Leiste einklappt und kein Zeilenfeld oder Kartenhintergrund mehr markiert ist.
5. Navigieren oder suchen Sie erst danach, wenn Sie einen eindeutig neuen Auswahlkontext wünschen.
6. Wählen Sie einen unbedenklichen Eintrag und prüfen Sie die neue Zahl 1 vor der nächsten Sammelaktion.

Eine laufende Sammelaktion lässt sich möglicherweise nicht abbrechen, obwohl ihre Auswahl später zurückgesetzt wird. Die Oberfläche nimmt gesendete Anfragen nicht zurück. Löschen erfordert eine Bestätigung und kann Einträge schon vor der Abschlussmeldung ändern. Das Löschen in den Papierkorb machen Sie unter **Gelöscht** mit **Wiederherstellen** rückgängig; endgültiges Löschen bleibt unumkehrbar.

## Erwartetes Ergebnis

Keine Datei und kein Ordner ist mehr markiert; die Sammelleiste ist eingeklappt. Die nächste gewählte Zeile beginnt eine neue Zählung, unabhängig von der abgeschlossenen oder abgebrochenen Aktion.

## Verwandte Anleitungen

- [Mehrere Dateien auswählen](/files/select-multiple-files)
- [Eine Dateiauswahl zurücksetzen](/files/clear-file-selection)
