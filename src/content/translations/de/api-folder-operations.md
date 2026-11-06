---
{
  "articleId": "hc-api-folder-operations",
  "locale": "de",
  "revision": 1,
  "title": "Ordner über die REST-API erstellen und verschieben",
  "summary": "Erstellen, benennen und verschieben Sie Ordner über die jeweiligen REST-Endpunkte. Prüfen Sie den endgültigen Elternordner, behalten Sie die Namen bei und vermeiden Sie Konflikte im Ordnerbaum.",
  "category": "developers",
  "articleSlug": "api-folder-operations",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/folders/index.ts; apps/api/src/pages/api/folders/[id]/rename.ts; apps/api/src/pages/api/folders/[id]/move.ts; apps/api/src/lib/entity-name.ts; apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts geprüft. Die überarbeiteten Erstellungs-, Umbenennungs- und Verschiebeschritte warten auf Live-Prüfung.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API-Ordneraktionen",
    "REST-API-Dateiabläufe",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e7793c2962170f754cfe3e2f1bd12ff301a8f51d988d728a62add1dbbe8b67"
}
---
Für Erstellung, Umbenennung und Verschiebung stellt dosya getrennte Ordnerrouten bereit. Beim Verschieben lässt sich der endgültige Name atomar setzen, um zwischenzeitliche Namenskonflikte im Ziel zu vermeiden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" alt="Vier Schritte: Quellordner erstellen und umbenennen, ihn atomar verschieben und dabei umbenennen, dann dieselbe ID unter dem endgültigen Elternordner bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Quellordner erstellen und umbenennen, ihn atomar verschieben und dabei umbenennen, dann dieselbe ID unter dem endgültigen Elternordner bestätigen. <a class="workflow-map-full" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungen und Namen

Nutzen Sie Zugangsdaten mit **Vollzugriff** und aktiviertem REST. Die Rolle braucht zum Erstellen die Berechtigung `create_folders`, zum Umbenennen/Verschieben `rename_folders` und zum Prüfen per Liste `access_files`. Workspace-Bindung ist erlaubt. API-Schlüssel mit Ordneranker funktionieren über REST nicht.

Ein Erstellungspfad darf über mehrere Segmente 500 Zeichen haben. Namen beim Umbenennen oder Verschieben sind einzelne Segmente mit höchstens 100 Zeichen.

## Schritte

1. Erstellen Sie mit `POST /api/folders` einen entbehrlichen Quellordner. Behalten Sie die Endordner-ID und ursprüngliche `parent_id`.
2. Benennen Sie ihn mit `PUT /api/folders/:id/rename` und `{ "name":"Quarterly archive" }` um. Verlangen Sie `{ "ok":true,"name":"Quarterly archive" }`.
3. Wählen Sie einen sichtbaren Zielordner außerhalb des Quellteilbaums, der den endgültigen Namen noch nicht enthält.
4. Verschieben Sie mit `PUT /api/folders/:id/move` und `{ "parent_id":"fld_destination","name":"Published archive" }`. Nutzen Sie null für den Workspace-Stamm.
5. Prüfen Sie, dass die Verschiebeantwort den endgültigen `name` mit optionaler atomarer Umbenennung statt alter Quellbeschriftung liefert.
6. Listen Sie direkte Unterordner des Ziels auf. Die Ordner-ID muss dort genau einmal vorkommen und in der alten Elternliste fehlen.

## Ablehnungen behandeln

Ein Ziel im Ordner selbst meldet `Cannot move a folder into itself`, ein Ziel in dessen Teilbaum `Cannot move a folder into its own subfolder`. dosya meldet `Destination folder not found` bei fehlendem oder verborgenem Ziel und `You don't have permission to move folders`, wenn die Rolle die Aktion nicht erlaubt.

Eine Verschiebung ohne Änderung liefert `Folder is already here`. Ein Zielnamenskonflikt liefert HTTP 409 mit `A folder with this name already exists in the target folder`. Gesperrte Sicherungsteilbäume können nicht umbenannt oder verschoben werden. Erstellen Sie keine automatischen Ersatznamen, sofern der Anfragende dies nicht ausdrücklich erlaubt.

Die gemeinsame Verschiebe- und Umbenennungsänderung ändert den geteilten Baum und macht betroffene Listen ungültig. Eine weitere berechtigte Aktion kann sie rückgängig machen. Clients können den neuen Pfad aber sofort sehen.

## Erwartetes Ergebnis

Die Ordner-ID bleibt gleich. Die Verschiebeantwort nennt den endgültigen Namen. Die Zielliste weist den neuen Elternordner aus; in der Quellliste erscheint der Ordner nicht mehr.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Referenz zu REST-API-Ordneraktionen: dosya-API-Schlüsselberechtigung für den Zugriff einer Integration." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Referenz zu REST-API-Ordneraktionen: dosya-API-Schlüsselberechtigung für den Zugriff einer Integration. <a href="/screenshots/api-key-permission-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [REST-API-Schnellstart](/developers/rest-api-quickstart)
- [API-Schlüsselberechtigungen](/developers/api-key-scopes)
