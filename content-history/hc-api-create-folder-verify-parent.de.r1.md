---
{
  "articleId": "hc-api-create-folder-verify-parent",
  "locale": "de",
  "revision": 1,
  "title": "Einen Ordner per REST-API erstellen und den Elternordner prüfen",
  "summary": "Erstellen Sie per REST API einen Ordner. Ordnen Sie wiederverwendete Pfadsegmente richtig ein und prüfen Sie, ob der gelieferte Unterordner unter dem gewünschten Elternordner liegt.",
  "category": "developers",
  "articleSlug": "api-create-folder-verify-parent",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/folders/index.ts; apps/api/src/pages/api/folders/children.ts; apps/api/src/lib/listing/folder-children-core.ts; apps/api/src/pages/api/folders/index.create-gated.unit.test.ts geprüft. Die überarbeiteten Elternordner-Prüfschritte wurden noch nicht live geprüft.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API-Ordner erstellen und Elternordner prüfen",
    "REST-API-Änderungen absichern",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebf9363cdb9bcaa1678d0fef6fcaee6f529478530841433f04c82f9c2b890b32"
}
---
Beim Erstellen von Ordnern sind einzelne Namen oder verschachtelte Pfade erlaubt. Die Antwort unterscheidet den nun vorhandenen Endordner von den Pfadsegmenten, die diese Anfrage neu angelegt hat.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" alt="Vier Schritte: Eltern-ID wählen, einen eindeutigen Ordnernamen senden, Endordner und created_count aus 201 lesen und seine ID in der Liste der direkten Unterordner prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Eltern-ID wählen, einen eindeutigen Ordnernamen senden, Endordner und created_count aus 201 lesen und seine ID in der Liste der direkten Unterordner prüfen. <a class="workflow-map-full" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugriffsvoraussetzungen

Nutzen Sie einen API-Schlüssel mit **Vollzugriff** und **REST API**, um mit denselben Zugangsdaten zu erstellen und zu lesen. **Nur Upload** kann die Erstellungsroute aufrufen, aber nicht den Prüf-GET. Workspace-Bindung ist erlaubt. Ein Ordneranker verhindert REST-Nutzung.

Die Mitgliedsrolle braucht `create_folders` für die Änderung und `access_files` zum Auflisten von Unterordnern.

## Schritte

1. Wählen Sie einen sichtbaren Elternordner und kopieren Sie seine Kennung `fld_…`. Lassen Sie `parent_id` zum Erstellen im Workspace-Stamm weg.
2. Wählen Sie einen eindeutigen einsegmentigen Testnamen mit höchstens 100 Zeichen, damit die erwartete `created_count` eindeutig ist.
3. Senden Sie `POST /api/folders` mit `{ "workspace_id":"wks_…", "parent_id":"fld_…", "name":"API verification" }`.
4. Verlangen Sie HTTP 201. Notieren Sie `folder.id`, `folder.parent_id`, `created_count` und das Array `created_folders`.
5. Rufen Sie `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…` auf. Lassen Sie `parent_id` nur weg, wenn der gewählte Elternordner der Workspace-Stamm ist.
6. Finden Sie genau einen gelieferten Ordner mit der ID `folder.id`. Vergleichen Sie Name und Elternordner, bevor Sie den Testordner behalten oder in den Papierkorb verschieben.

## Pfadverhalten

Die Erstellungsroute trennt an `/` und `\`. So kann `Reports/2026/October` mehrere Ebenen mit einer Anfrage erstellen. Der ganze Pfad darf höchstens 500 Zeichen, jedes Segment 100 haben. Bestehende Segmente werden wiederverwendet. Eine erfolgreiche Wiederholung kann `created_count:0` liefern. Bei gemischtem Pfad können weniger Ordner als Segmente neu entstehen.

Die 201-Antwort enthält den Endordner als `folder:{id,name,parent_id,workspace_id}`. `created_folders` enthält nur Zeilen, die diese Anfrage eingefügt hat. Erstellen ändert den Workspace-Baum sofort. Späteres Entfernen des Tests ist eine separate Änderung.

## Erwartetes Ergebnis

Die Endordner-ID der Erstellungsantwort erscheint als direkter Unterordner des angefragten Elternordners. Ein eindeutiger einsegmentiger Test liefert `created_count:1` und einen Eintrag in `created_folders`.

## Fehlerbehebung

`workspace_id is required` oder `Folder name is required` meldet unvollständigen Inhalt. Mitglieds- oder Rollenfehler lauten `Not a member of this workspace` oder `You don't have permission to create folders`. Fehlende und gesperrte Ziele liefern `Parent folder not found` oder strukturiertes `folder_locked`. Ein Wettlauf kann 409 `A folder named "<part>" already exists here` liefern. Listen Sie den Elternordner vor einer Wiederholungsentscheidung auf.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu API-Ordnererstellung und Elternprüfung: dosya-REST-API-Übersicht mit Links zu API-Schlüssel und SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu API-Ordnererstellung und Elternprüfung: dosya-REST-API-Übersicht mit Links zu API-Schlüssel und SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Ordneraktionen verwenden](/developers/api-folder-operations)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
