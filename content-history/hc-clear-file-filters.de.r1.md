---
{
  "articleId": "hc-clear-file-filters",
  "locale": "de",
  "revision": 1,
  "title": "Filter entfernen, die Dateien ausblenden",
  "summary": "Setzen Sie im Web Suchtext, Seitenleistenfilter, Gruppenansicht und Datums- oder Ordnerfilter der Karte zurück, damit wieder die gewünschte dosya-Dateiliste erscheint.",
  "category": "files",
  "articleSlug": "clear-file-filters",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand der lokalen Quellen apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts, apps/web/src/components/files-sidebar.tsx und apps/web/src/components/map-filter-panel.tsx geprüft. Der Filterstatus im Produktivbetrieb wurde nicht verändert.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Dateifilter entfernen",
    "Suche, Sortierung und Ansichten",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "8912fc2e24b1db55120b350e26b5a151cd11ff3e2b291a666a4c738a07d598d7"
}
---
Die Web-Dateiseite verwaltet Suchtext, Ordner, Seitenleistenfilter und Gruppe getrennt. Es gibt keine gemeinsame Zurücksetzen-Schaltfläche. Entfernen Sie die Einstellung, die das Element ausblendet, und behalten Sie den weiterhin benötigten Bereich bei.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" alt="Dateifilter zurücksetzen: Suche leeren, All in der Seitenleiste wählen, Ordner wechseln, Seitenzahl zurücksetzen und die gesonderte Kartenaktion Clear nutzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entfernen Sie jede Einschränkung einzeln. Vergleichen Sie dann den aktuellen Ordner und den URL-Status, bevor Sie eine Datei als fehlend ansehen. <a class="workflow-map-full" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie zuerst die Pfadnavigation. Ist der falsche Ordner geöffnet, wählen Sie den benötigten Pfadabschnitt oder **Stammordner**. Ordnernavigation behält Suchtext und Typfilter bei. Prüfen Sie daher auch die übrigen Einstellungen.
2. Leeren Sie **Dateien suchen …**. Nach 300 Millisekunden übernimmt die Seite den leeren Suchtext und setzt die Seitennavigation automatisch auf Seite 1 zurück.
3. Wählen Sie in der Seitenleiste **Alle**, um **Dokumente**, **Videos**, **Bilder**, **Freigaben**, **Gelöscht** oder **Ausgeblendet** zu verlassen und eine aktive Gruppe zu schließen. **Alle** behält den aktuellen Ordner und den Suchtext bei. Das Öffnen oder Verlassen von **Gelöscht** führt dagegen zum jeweiligen Stamm zurück, da Papierkorbordner-IDs eine eigene Bedeutung haben.
4. Prüfen Sie, ob die URL keine unerwünschten Werte für q, filter oder group enthält. Der Ordner ist gesondert angegeben. Behalten oder entfernen Sie ihn je nach gewünschtem Bereich.
5. Setzen Sie Darstellung, Kachelgröße, Spalten oder Sortierung nur zurück, wenn Sie die Anzeige ändern möchten. Das sind Ansichtspräferenzen, keine Filter.
6. War das Element auf der **Karte** ausgeblendet, nutzen Sie dort **Zurücksetzen**. **Zurücksetzen** setzt die Ordnerauswahl sowie **Von** und **Bis** zurück. **Ungefähre Orte anzeigen** bleibt unverändert.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Referenz der dosya-Dateisuchergebnisse mit Suchfeld, aktueller Ergebnisliste und Bedienelementen zum Entfernen von Einschränkungen." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Leeren Sie die Namenssuche in diesem Ergebnisbereich. Nutzen Sie dann **All** und die Pfadnavigation, wenn ein Seitenleisten- oder Ordnerbereich weiterhin einschränkt. <a href="/screenshots/search-files-results-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Dateiliste zeigt wieder den gewählten Ordner ohne aktive Suche, Gruppe oder Seitenleistenfilter. Such-, Filter- und Ordnerwechsel setzen die Seitennavigation zurück. Die erste Ergebnisseite erscheint. Das Zurücksetzen liest nur Daten. Es stellt keine gelöschten Dateien wieder her, entsperrt keine gesperrten Dateien und zeigt nichts außerhalb des dem Mitglied zugewiesenen Ordnerbaums.

## Fehlerbehebung

- **Dateien fehlen auch nach Wahl von Alle.** Leeren Sie **Dateien suchen …**, prüfen Sie die Pfadnavigation und stellen Sie fest, ob das Element gelöscht, ausgeblendet oder vollständig gesperrt ist.
- **Ordner bleiben bei aktiver Suche sichtbar.** Das ist erwartetes Verhalten. Die Namenssuche filtert direkte Dateizeilen. Ordnerzeilen werden unabhängig geladen.
- **Keine Dateien passen zu Ihrer Suche erscheint.** Leeren oder ändern Sie den Suchtext. Bei einem Ladefehler wählen Sie stattdessen **Wiederholen** unter **Dieser Ordner ließ sich nicht laden.**.
- **Eine Kartenmarkierung bleibt nach dem Zurücksetzen unsichtbar.** Aktivieren Sie **Ungefähre Orte anzeigen**, wenn nur eine Koordinate vom Upload-Ursprung vorhanden ist.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Dateien organisieren](/files/organize-files)
