---
{
  "articleId": "hc-search-clear-stale-filters",
  "locale": "de",
  "revision": 1,
  "title": "Veraltete Suchfilter entfernen",
  "summary": "Setzen Sie den Ergebnistab zurück, entfernen Sie ext:-Filter und löschen Sie den Suchtext. So unterscheiden Sie die globale Suche von den Filtern unter Dateien.",
  "category": "files",
  "articleSlug": "search-clear-stale-filters",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurden die Dateien apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/api/src/lib/listing/file-search-core.ts und apps/web/src/pages/files.tsx lokal im Quellcode geprüft. Das Verhalten im Produktivbetrieb wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "veraltete Suchfilter entfernen",
    "Dateisuche im Detail",
    "dosya Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "a0f603586eb9e825de0bae4c140bde1db0fd485cfb0dc6b6988f3fa36e852d83"
}
---
dosya hat zwei Suchbereiche. Die Kopfzeilensuche und `/search` durchsuchen den aktiven Workspace. Die Suche in der Symbolleiste von **Dateien** kann zusätzlich auf einen Ordner, Seitenleistenfilter oder eine Gruppe beschränkt sein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" alt="Suchfilter zurücksetzen: Wählen Sie alle Ergebnistypen aus, löschen Sie den Suchtext, setzen Sie die Dateiseitenleiste zurück und suchen Sie im gewünschten Workspace erneut." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suchfilter zurücksetzen: Wählen Sie alle Ergebnistypen aus, löschen Sie den Suchtext, setzen Sie die Dateiseitenleiste zurück und suchen Sie im gewünschten Workspace erneut. <a class="workflow-map-full" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Ergebnisseite hat nur die Tabs **Alle**, **Dateien**, **Ordner**, **Freigaben** und **Dateianfragen**. Mit `ext:pdf` im Suchtext lässt sich nach einem Dateityp filtern. Datums- oder Ordnerfilter gibt es dort nicht. Unter Dateien wirken Pfadnavigation, Seitenleistenauswahl, Gruppe und Suchfeld als getrennte Einschränkungen.

## Schritte

1. Wählen Sie auf der Ergebnisseite **Alle**, damit kein Kategorietab passende Treffer ausblendet.
2. Entfernen Sie ein `ext:_type_`-Token am Anfang oder Ende, wenn Sie nicht mehr nach dieser Endung filtern möchten.
3. Löschen Sie den Suchtext vollständig. Geben Sie dann den neuen Namen ohne Anführungszeichen oder alte Namenszusätze ein.
4. Wenn Sie stattdessen **Dateien** verwenden, leeren Sie das Feld **Dateien suchen …**. Prüfen Sie Pfadnavigation, Gruppe und die aktive Zeile in der Seitenleiste.
5. Wählen Sie in der Dateiseitenleiste **Alle**. Nutzen Sie **Alle Dateien ansehen**, wenn eine andere Inhalts- oder Statusansicht aktiv ist.
6. Suchen Sie nach dem Zurücksetzen im gewünschten Workspace. Prüfen Sie die Trefferzahlen, bevor Sie ein Element öffnen.

Bei `ext:`-Tokens spielt die Groß-/Kleinschreibung keine Rolle. Ein Punkt ist optional. Die Endung muss 1–16 Buchstaben oder Ziffern enthalten. Nur Tokens am Anfang und Ende werden als Filter ausgewertet. Ein anderer Ergebnistab ändert nur die lokale Anzeige. Er startet keine umfassendere Workspace-Abfrage.

## Erwartetes Ergebnis

Die nächste Suche berücksichtigt nur den neuen Suchtext und den aktiven Workspace. Verbleibende Ordner- oder Typbeschränkungen sind in der Pfadnavigation oder der Dateiseitenleiste sichtbar. Sie werden nicht unbemerkt als vermeintliche Filter der Ergebnisseite übernommen.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Suche nach Dateityp filtern](/files/search-file-type)
