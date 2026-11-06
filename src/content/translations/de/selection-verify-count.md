---
{
  "articleId": "hc-selection-verify-count",
  "locale": "de",
  "revision": 1,
  "title": "Die Zahl ausgewählter Dateien prüfen",
  "summary": "Gleichen Sie die Auswahlzahl unter Dateien vor einer Sammelaktion mit markierten Zeilen, Seitengrenzen, gesperrten Einträgen und gekoppelten Live-Photo-Medien ab.",
  "category": "files",
  "articleSlug": "selection-verify-count",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/live-photos.ts und apps/web/src/lib/files-request.ts geprüft. Produktivverhalten nicht abgefragt; diese Fassung wartet auf Veröffentlichung. Gezielte Korrektur zum Auswahlklick am 2026-10-22 anhand von apps/web/src/pages/files.tsx und apps/web/src/components/library/library-view.tsx geprüft: Normale Ordnerzeilen öffnen bei Klick ohne Zusatztaste; entsperrte Mediathekzeilen schalten bei aktiver Auswahl ihre Markierung um. Weitere Mediathekseiten werden ohne generische Ersatzbeschriftung für die dynamische Zähltaste beschrieben. Datum und Geltungsumfang der Gesamtprüfung und der Aufnahmen bleiben unverändert. Keine Sammelaktion im Produktivbetrieb ausgeführt.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "Auswahlzahl prüfen",
    "Mehrfachauswahl von Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ca2a8e2eeff682a622349eb7bc4e972e89c66c8fa99d6d942ce31ef264bc920"
}
---
**N ausgewählt** zählt gewählte Datei- und Ordnerzeilen der aktuellen Ansicht zusammen. Das bedeutet nicht, dass alle Treffer über sämtliche Ergebnisseiten ausgewählt sind.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" alt="Themenabhängige Karte mit vier Schritten: Zeilen wählen, sichtbare Markierungen mit Auswahlzahl vergleichen, aktuelle Seite prüfen und Fehler zurücksetzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diese Anleitung prüft, was die aktuelle Files-Seite an eine Sammelaktion übergibt. <a class="workflow-map-full" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Auswahlumfang.** Normale Ordner- und Suchlisten sind seitenweise aufgeteilt. **Zurück** oder **Weiter** sowie Wechsel von Ordner, Suche, Filter, Workspace oder Ansicht setzen die Auswahl zurück. In der Mediathek erfasst **Alle auswählen** nur geladene Einträge, keine erst auf weiteren Seiten verfügbaren.

## Schritte

1. Öffnen Sie genau den Ordner, Filter oder Mediathekbereich für die Sammelaktion. Beachten Sie bei Seiteneinteilung **Seite X von Y**.
2. Wählen Sie Zeilen per Auswahlfeld oder Strg-/Command-Klick. Im normalen Ordner öffnet ein einfacher Klick einen Eintrag oder führt in einen Ordner, statt die Auswahl zu erweitern. In der Mediathek ändert er bei aktiver Auswahl die Markierung einer entsperrten Zeile.
3. Vergleichen Sie alle Markierungen mit **N ausgewählt**. Die Gesamtzahl umfasst Dateien und Ordner, aber nicht den Inhalt gewählter Ordner.
4. Prüfen Sie bei **Alle auswählen** die aktuelle Seite. Vollständig gesperrte Dateien entfallen, sofern nicht schon entsperrt; Ordner der Seite sind enthalten.
5. Bei Live Photos zählt die gewählte Zeile. Löschen oder Verschieben kann zusätzlich das gekoppelte Video erfassen und dieses in der Bestätigung gesondert nennen.
6. Stimmen Zahl oder Markierungen nicht mit Ihren Zielen überein, wählen Sie **Zurücksetzen** und bauen Sie die Auswahl neu auf – vor **Verschieben**, **Löschen**, **Wiederherstellen** oder **Endgültig löschen**.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Files-Liste mit gewählten release-notes.txt und annual-report.pdf; die Symbolleiste zeigt 2 selected." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Zwei markierte Dateizeilen passen in diesem Files-Beispiel zur sichtbaren Anzeige 2 selected. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Tastaturverhalten.** Strg+A oder Command+A wählt die geladenen Dateien und Ordner der Ansicht, wenn der Fokus außerhalb von Eingabefeld oder Editor liegt. Der Texteditor fängt seine Tastenanschläge vor diesem seitenweiten Kürzel ab; Textauswahl dort wählt keine Dateizeilen.

## Erwartetes Ergebnis

Die Anzeige entspricht den Zeilen, die Sie auswählen wollten der aktiven Seite. Vor der Bestätigung kennen Sie mögliche Auswirkungen auf gekoppelte Medien und können jede Zeile nennen, die der nächste Sammelbefehl erfasst.

## Verwandte Anleitungen

- [Eine Mehrfachauswahl erstellen](/files/select-multiple-files)
- [Alle Zeilenmarkierungen zurücksetzen](/files/clear-file-selection)
