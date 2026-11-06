---
{
  "articleId": "hc-api-list-folder-children",
  "locale": "de",
  "revision": 1,
  "title": "Direkte Unterordner über die REST-API auflisten",
  "summary": "Listen Sie nur direkte Unterordner eines Ordners auf. Prüfen Sie die Metadaten jeder Zeile und verwenden Sie für Dateien den separaten Dateilisten-Endpunkt.",
  "category": "developers",
  "articleSlug": "api-list-folder-children",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts, apps/api/src/lib/repo/types.ts, apps/api/src/pages/api/folders/hidden-gate.routes.unit.test.ts geprüft. Die überarbeitete Ausgabe wurde noch nicht gegen Produktionsantworten geprüft.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "REST API direkte Unterordner",
    "REST API Lesezugriff",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "8cd12fb74f2196fc76a17287a4593b159205b7de9ffdbeabde5c9675ea3921cb"
}
---
Der Unterordner-Endpunkt liefert nur Ordner. Laden Sie bei Bedarf eine Ebene des Ordnerbaums nach. Werden auch Dateien benötigt, nutzen Sie den Dateilisten-Endpunkt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" alt="Vier Schritte: übergeordneten Ordner wählen, direkte Unterordner anfordern, mit has_children das Aufklappen steuern und für Dateien zu GET files wechseln." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: übergeordneten Ordner wählen, direkte Unterordner anfordern, mit has_children das Aufklappen steuern und für Dateien zu GET files wechseln. <a class="workflow-map-full" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vertrag des Endpunkts

Rufen Sie `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…` auf. Ohne `parent_id` werden Stammordner angefordert. Die Antwort `{ok:true,folders:[…]}` enthält nur direkte Unterordner und keine Seitenaufteilung.

Jede Zeile enthält `id`, `name`, `parent_id`, `file_count` und `has_children`. Interne Spalten zum verborgenen Status werden vor der Serialisierung entfernt.

## Schritte

1. Nutzen Sie **Nur lesbar** oder **Vollzugriff** mit erlaubtem REST, ohne Ordneranker und mit einer Rolle, die `access_files` hat.
2. Wählen Sie die bekannte ID eines übergeordneten Ordners aus einer vertrauenswürdigen Antwort. Lassen Sie den Parameter für den Workspace-Stammordner bewusst weg.
3. Senden Sie die Unterordneranfrage mit `workspace_id` und optional `parent_id`. Verlangen Sie HTTP 200 und `ok:true`.
4. Jede gelieferte Zeile muss zur angefragten `parent_id` gehören. Steuern Sie mit `has_children`, ob die Oberfläche Aufklappen anbieten soll.
5. Behandeln Sie `file_count` als Ordnermetadatum. Erwarten Sie weder Dateiobjekte noch ein Fortsetzungsfeld.
6. Benötigen Sie Dateien, rufen Sie `GET /api/files?workspace_id=wks_…&folder_id=fld_…` auf. Gleichen Sie dessen getrennte `folders`, `files` und Seitendaten ab.

## Zugriff und Schutz der Daten

Fehlt `workspace_id`, erscheint `workspace_id is required`. Ohne Mitgliedschaft lautet die Antwort `Not a member`. Ist der übergeordnete Ordner für den Anfragenden verborgen, kommt 404 `Folder not found`. Außerhalb des einem Mitglied erlaubten Teilbaums erscheint `This folder is outside the folder you're confined to`.

Bei einem ordnerbeschränkten Mitglied beginnt die Liste ohne `parent_id` an dessen zugewiesenem Stammordner. Das ist von einem Ordneranker eines API-Schlüssels zu unterscheiden: Gewöhnliche Zugangsdaten mit solchem Anker werden über REST abgelehnt und müssen WebDAV oder S3 nutzen.

Der Endpunkt liefert keine tieferen Ebenen rekursiv. Rufen Sie ihn für eine gelieferte ID erneut auf, wenn deren `has_children`-Wert wahr ist.

## Erwartetes Ergebnis

Der Antwortinhalt enthält nur sichtbare Ordner direkt unter dem gewählten übergeordneten Ordner. Dateiabfragen, Dateiseiten und tiefere Ebenen benötigen jeweils eigene ausdrückliche Anfragen.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz für direkte Unterordner: dosya-REST-API-Übersicht mit Links zu API-Schlüsseln und SDK-Dokumentation." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die REST-API-Übersicht liefert die Einstiege zu Zugangsdaten und SDKs vor der Abfrage direkter Unterordner. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Dateien über die API auflisten](/developers/api-list-files)
- [API-Fehler behandeln](/developers/api-errors-pagination)
