---
{
  "articleId": "hc-desktop-map-filters",
  "locale": "de",
  "revision": 1,
  "title": "Die Desktop-Fotokarte filtern",
  "summary": "Filtern Sie die Desktop-Karte nach Ordner samt Unterordnern oder lokalem Datum einschließlich der Grenztage. Markierungen ändern sich sofort. Leeren setzt die Abfragekriterien zurück.",
  "category": "desktop",
  "articleSlug": "desktop-map-filters",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/map/MapFilterPanel.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts und apps/desktop/tests/e2e/map.spec.ts geprüft. Bestätigt: Überall-/Ordnerauswahl, rekursiver Ordnerumfang, lokale eingeschlossene Tagesgrenzen, Ersatz durch Upload-Datum, sofortige Abfragen, Leeren und Unabhängigkeit ungefährer Positionen. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Desktop-Kartenfilter",
    "Desktop: Karte, Duplikate und Medien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "4258fc5e2ec132db0ce48be460a97e5ecd66f37eaa8f63e78ed43d4a052834da"
}
---
Die Desktop-Karte filtert nach Ordner und Zeitraum **Von**/**Bis**. Es gibt weder Dateitypfilter noch Übernehmen-Schaltfläche. Jede Änderung fragt sofort passende Markierungen ab und richtet den Ausschnitt darauf aus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" alt="Desktop-Map: Everywhere oder erlaubter Ordnerzweig und einschließlich der Datumsgrenzen From und To." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Clear setzt die Ordnerauswahl und Datumsgrenzen zurück. Eine ordnerbeschränkte Rolle bleibt dennoch im zugewiesenen Ordnerzweig. <a class="workflow-map-full" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie **Karte** im gewünschten Workspace. Die Auswahl listet Ordner Ihres zugänglichen Bereichs. **Überall** entfernt die optionale engere Ordnerwahl. Bei einem ordnerbeschränkten Mitglied bindet die API die Anfrage dennoch an dessen zugewiesenen Ordner samt Unterordnern. Filter ändern nur die aktuelle Kartenabfrage.

## Schritte

1. Wählen Sie einen Ordner in der Ordnerauswahl. Unterordner werden rekursiv einbezogen. Verschachtelte Elemente mit Position bleiben daher berücksichtigt.
2. Setzen Sie **Von**, um Einträge ab 00:00:00 dieses lokalen Kalendertags einzubeziehen.
3. Setzen Sie **Bis**, um Einträge bis einschließlich 23:59:59 des gewählten lokalen Tags einzubeziehen. Falls vorhanden, zählt die Aufnahmezeit des Fotos, andernfalls die Upload-Zeit.
4. Beobachten Sie die Markierungen nach jeder Änderung. Aktivieren Sie **Ungefähre Orte anzeigen** separat, wenn Upload-IP-Markierungen einbezogen werden sollen.
5. Wählen Sie **Leeren**, um die Ordnerauswahl und beide Datumsangaben zurückzusetzen. Die Schaltfläche erscheint nur, wenn mindestens einer dieser drei Filter aktiv ist. Ordnerbeschränkte Mitglieder kehren zum zugewiesenen Ordnerzweig zurück und erhalten keine Workspace-weite Ansicht.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Workspace bei der Wahl des Ordnerzweigs, den Map abfragen soll." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der aktive Workspace bestimmt die auswählbaren Ordner und die gefilterten Positionsergebnisse. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Filtern schreibt keine gespeicherten Metadaten um. Wegen lokaler Tagesgrenzen kann dieselbe Datumswahl je nach Systemzeitzone andere Unix-Zeitstempel bedeuten.

## Erwartetes Ergebnis

Sichtbar bleiben nur Markierungen im gewählten Ordnerzweig und Zeitraum einschließlich der Grenztage. Leeren stellt die breiteste von Ihrer Rolle erlaubte Abfrage wieder her. Der Schalter für ungefähre Positionen bleibt unverändert. Ordnerbeschränkter Zugriff bleibt an den zugewiesenen Ordner gebunden.

## Fehlerbehebung

Erscheint ein Foto außerhalb des erwarteten Datums, prüfen Sie seinen Aufnahmezeitstempel. Ohne diesen gilt die Upload-Zeit. Prüfen Sie vor dem Vergleich der Tagesgrenzen auch die aktuelle Zeitzone des Computers.

Fehlt bei Wahl eines übergeordneten Ordners ein verschachteltes Element, leeren Sie die Datumsfelder und prüfen Sie, ob eine nutzbare GPS- oder ungefähre Position vorhanden ist. **Keine Markierungen** kann auch bedeuten, dass nur ungefähre Markierungen übrig sind, deren Schalter aus ist.

## Verwandte Anleitungen

- [Die Karte erkunden](/files/file-map)
- [Duplikate prüfen](/files/review-duplicates)

