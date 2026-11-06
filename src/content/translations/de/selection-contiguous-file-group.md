---
{
  "articleId": "hc-selection-contiguous-file-group",
  "locale": "de",
  "revision": 1,
  "title": "Zusammenhängende Dateien auswählen",
  "summary": "Wählen Sie benachbarte Dateien ohne Umschalt-Bereichsauswahl: mit Zeilenfeldern oder Alle auswählen und anschließendem Abwählen. Prüfen Sie jeden Eintrag.",
  "category": "files",
  "articleSlug": "selection-contiguous-file-group",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx und apps/web/src/components/library/library-view.tsx im Quellcode geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "zusammenhängende Dateien auswählen",
    "Mehrfachauswahl von Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "a9d3e82df7db05878580d0d0b742ab1cc46a38397a89b9323a3bbd6dda767032"
}
---
Die Web-Dateiliste von Dosya unterstützt keine Bereichsauswahl per Umschalt-Klick. Wählen Sie benachbarte Einträge einzeln per Auswahlfeld oder mit **Alle auswählen** und wählen Sie alle außerhalb der gewünschten Reihe ab.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" alt="Zusammenhängende Auswahl: Reihe sortieren, Select all nur bei Zeitersparnis nutzen, beide Grenzen prüfen und erst bei passender Zahl und Markierung starten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zusammenhängende Auswahl: Reihe sortieren, Select all nur bei Zeitersparnis nutzen, beide Grenzen prüfen und erst bei passender Zahl und Markierung starten. <a class="workflow-map-full" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Auswahlfelder erscheinen beim Darüberzeigen und bleiben bei vorhandener Auswahl sichtbar. Strg-Klick unter Windows/Linux bzw. Command-Klick unter macOS schaltet eine Zeile um. Umschalt-Klick wählt keinen Bereich. Vollständig gesperrte Dateien bleiben bis zum Entsperren ausgeschlossen.

## Schritte

1. Sortieren Sie die Dateien so, dass die gewünschten Einträge sichtbar aufeinanderfolgen. Merken Sie sich den ersten und den letzten Namen.
2. Beginnen Sie beim Auswahlfeld der ersten Zeile und wählen Sie jede folgende Zeile bis zur letzten Grenze einzeln aus.
3. Ist fast die ganze Seite gewünscht, nutzen Sie **Alle auswählen** und wählen Sie jede Datei und jeden Ordner außerhalb der Reihe ab.
4. Vergleichen Sie `_N_ selected` mit der gewünschten Zeilenzahl, einschließlich gewählter Ordner.
5. Prüfen Sie beide Randzeilen und suchen Sie nach Markierungen außerhalb beider Grenzen.
6. Starten Sie die Sammelaktion erst, wenn Zahl und alle Markierungen stimmen. Sonst beginnen Sie mit **Zurücksetzen** neu.

**Alle auswählen** erfasst aktuell geladene Einträge der Ansicht und lässt gesperrte, noch nicht entsperrte Dateien aus. Ordner können enthalten sein. Gemeinsames Teilen erlaubt einen Ordner oder mehrere Dateien, keine gemischte Auswahl – auch wenn sie benachbart wirken.

## Erwartetes Ergebnis

Jede gewünschte Zeile zwischen der ersten und der letzten Grenze ist genau einmal ausgewählt; außerhalb ist keine markiert. Die Auswahlzahl passt zur geprüften Auswahl, ohne eine nicht unterstützte Umschalt-Geste vorauszusetzen.

## Verwandte Anleitungen

- [Mehrere Dateien auswählen](/files/select-multiple-files)
- [Eine Dateiauswahl zurücksetzen](/files/clear-file-selection)
