---
{
  "articleId": "hc-api-get-file-metadata",
  "locale": "de",
  "revision": 1,
  "title": "Dateimetadaten anhand der Datei-ID per API abrufen",
  "summary": "Rufen Sie eine Datei anhand ihrer ID ab. Prüfen Sie Metadatenfelder und null-Werte und unterscheiden Sie fehlende, verborgene, gesperrte und verweigerte Dateien.",
  "category": "developers",
  "articleSlug": "api-get-file-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/types.ts, apps/api/src/pages/api/files/[id]/index.content-hash.unit.test.ts, apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts geprüft. Die überarbeitete Ausgabe wurde noch nicht gegen Produktionsantworten geprüft.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API Dateimetadaten abrufen",
    "REST API Lesezugriff",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "32b5ec8a47882ca7033034815847aeef766bf5b6a097d87faa2dd905894358ae"
}
---
Der Einzeldatei-Endpunkt liefert Identität, Speicher, Speicherort, Version, Sichtbarkeit und Zählwerte zur Zusammenarbeit in einem Datensatz. Felder mit null sind gültige Daten und bedeuten nicht zwingend einen Suchfehler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" alt="Vier Schritte: vertrauenswürdige Datei-ID beziehen, Metadaten abrufen, Identität und Bytegröße abgleichen und null, Sperre, Verborgenheit oder Ablehnung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: vertrauenswürdige Datei-ID beziehen, Metadaten abrufen, Identität und Bytegröße abgleichen und null, Sperre, Verborgenheit oder Ablehnung prüfen. <a class="workflow-map-full" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugriffsvoraussetzungen

Rufen Sie `GET https://api.dosya.dev/api/files/:id` mit einem API-Schlüssel auf, für den **Nur lesbar** oder **Vollzugriff** und **REST API** aktiviert sind. Eine Workspace-Bindung ist möglich. Ein Ordneranker schließt REST aus. Die aktuelle Mitgliedsrolle benötigt `access_files`.

## Schritte

1. Beziehen Sie eine bekannte `file_…`-ID aus einer vertrauenswürdigen Liste, Uploadantwort oder einem Webhook. Bewahren Sie den erwarteten Workspace dazu auf.
2. Senden Sie `GET /api/files/:id` mit Bearer-Header und verlangen Sie JSON, statt einem für die Oberfläche formatierten Wert zu folgen.
3. Gleichen Sie `file.id`, `workspace_id`, `folder_id` und `name` mit dem von der Integration gewählten Datensatz ab.
4. Vergleichen Sie `size_bytes`, `mime_type`, `extension`, `region`, `current_version`, `etag` und `content_hash` mit der zu prüfenden Aktion.
5. Lesen Sie `created_at` und `updated_at` als Unix-Sekunden. Lassen Sie null-Werte zu, etwa bei `uploader_name` oder `content_hash`.
6. Speichern Sie nur benötigte Metadaten. Halten Sie Identitäts- und Sichtbarkeitsangaben aus öffentlichen Protokollen heraus. Behandeln Sie 403/404 anhand ihres genauen Antwortinhalts.

## Gelieferte Dateifelder

Eine erfolgreiche Antwort lautet `{ok:true,file:{…}}`. Das Dateiobjekt enthält `id`, `name`, `size_bytes`, `mime_type`, `extension`, `region`, `uploaded_by`, `uploader_name`, `created_at`, `updated_at`, `deleted_at`, `lock_mode`, `is_hidden`, `hidden_mode`, `current_version`, `workspace_id`, `folder_id`, `content_hash`, `etag`, `share_count` und `comment_count`.

`content_hash:null` ist zu erwarten, solange weder ein geprüfter noch ein bei Bedarf berechneter Hash vorliegt. Fehlt die hochladende Person als Datensatz, kann `uploader_name` null sein, während `uploaded_by` vorhanden bleibt.

## Erwartetes Ergebnis

HTTP 200 liefert die erwartete Datei-ID und den Workspace. Bytegröße und Versionsdaten erlauben eine Entscheidung zur Integrität oder Synchronisierung.

## Fehlerbehebung

`Missing file ID` ist ein Routeneingabefehler mit 400. `File not found` kann Abwesenheit oder eine Entscheidung wegen verborgener Inhalte oder Ordnerbeschränkung bedeuten. 403 kann Mitgliedschaft, Dateiseitenberechtigung, Mitgliedsordnergrenze, vollständige Ordnersperre, API-Schlüsselberechtigung, Protokoll oder Workspace-Bindung nennen. Machen Sie daraus keine allgemeine Wiederholungsschleife.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu Dateimetadaten per API-Kennung: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu Dateimetadaten per API-Kennung: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Dateien über die API auflisten](/developers/api-list-files)
- [API-Fehler behandeln](/developers/api-errors-pagination)
