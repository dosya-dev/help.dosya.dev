---
{
  "articleId": "hc-search-exact-file-name",
  "locale": "de",
  "revision": 1,
  "title": "Nach einem vollständigen Dateinamen suchen",
  "summary": "Suchen Sie nach Dateiname und Endung. Die Suche findet Teilzeichenfolgen; Anführungszeichen erzwingen keine exakten Treffer. Prüfen Sie vor dem Öffnen Metadaten und Ordner.",
  "category": "files",
  "articleSlug": "search-exact-file-name",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurden die Dateien apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts und apps/web/src/components/file-viewer.tsx lokal im Quellcode geprüft. Das Verhalten im Produktivbetrieb wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "vollständigen Dateinamen suchen",
    "Dateisuche im Detail",
    "dosya Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "85e1bc4669ebc920d6a98bfaa39d74605ea2f25afbf7f13f9e7a943433617c51"
}
---
Die Suche in dosya findet Teilzeichenfolgen ohne Beachtung der Groß- und Kleinschreibung. Mit dem vollständigen Dateinamen samt Endung schränken Sie die Suche ein. Anführungszeichen aktivieren jedoch keine exakte Suche.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" alt="Nach dem vollständigen Dateinamen suchen: Geben Sie Name und Endung ein, prüfen Sie Trefferzahl und Ergebnisse, öffnen Sie den enthaltenden Ordner und gleichen Sie die Dateidetails ab." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nach dem vollständigen Dateinamen suchen: Geben Sie Name und Endung ein, prüfen Sie Trefferzahl und Ergebnisse, öffnen Sie den enthaltenden Ordner und gleichen Sie die Dateidetails ab. <a class="workflow-map-full" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Kopfzeilensuche startet ab zwei Zeichen; äußere Leerzeichen zählen dabei nicht mit. Nach 250 ms Wartezeit zeigt sie bis zu fünf Dateitreffer und drei Ordner. Die vollständige Ergebnisseite fragt je Ergebnistyp bis zu 50 Zeilen ab. Tabs mit Trefferzahlen trennen die Ergebnistypen.

## Schritte

1. Öffnen Sie die Suche im Workspace der Datei und geben Sie den vollständigen Namen samt Endung ein.
2. Warten Sie 250 ms auf die Kopfzeilensuche oder öffnen Sie die vollständige Ergebnisseite für Trefferzahlen je Kategorie.
3. Wählen Sie **Dateien**. Vergleichen Sie die Namen Zeichen für Zeichen. Ähnliche Treffer sind nicht die gesuchte Datei.
4. Unterscheiden Sie gleichnamige Einträge anhand von Größe, hochladender Person und Erstellungszeit.
5. Öffnen Sie den Ordner eines Treffers und dann den Tab **Details**. Prüfen Sie Ordnerkontext und aktuelle Version.
6. Gibt es keine Treffer, entfernen Sie unsichere Zeichen oder suchen Sie nach einem markanten Namensteil. Anführungszeichen erzwingen keine exakte Suche.

Ein Token wie `ext:pdf` am Anfang oder Ende beschränkt die Dateiendung. `ext:pdf` allein listet diesen Typ auf. Zugriffsregeln schließen weiterhin ausgeblendete Elemente, Nachfahren gesperrter Ordner und Elemente außerhalb Ihres Zugriffsbereichs aus. Fehlende Treffer können daher an Berechtigungen statt an der Schreibweise liegen.

## Erwartetes Ergebnis

Der vollständige Dateiname sowie Ordner und Metadaten bestätigen die gewünschte Datei. Ähnliche Namen und unzugängliche Dateien gelten nicht irrtümlich als exakte Treffer.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Suche nach Dateityp filtern](/files/search-file-type)
