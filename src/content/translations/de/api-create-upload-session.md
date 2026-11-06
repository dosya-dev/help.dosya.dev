---
{
  "articleId": "hc-api-create-upload-session",
  "locale": "de",
  "revision": 1,
  "title": "Eine REST-API-Uploadsitzung erstellen",
  "summary": "Starten Sie einen REST-API-Upload mit richtigem Ziel, Größe, Berechtigung und Multipart-Einstellung. Prüfen Sie die gelieferte Sitzung, bevor Sie Bytes senden.",
  "category": "developers",
  "articleSlug": "api-create-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/upload/init.ts; apps/api/src/lib/upload/body-pipeline.ts; apps/api/src/lib/upload/init-gates.ts; apps/api/src/lib/upload/upload-page-gate.unit.test.ts; src/pages/developer/api.astro geprüft. Die neuen Sitzungsschritte sind noch nicht live geprüft.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API-Uploadsitzung erstellen",
    "REST-API-Uploadsitzungen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "662e0cbf577067cdc7342d42f72b5aef84fe68a81b7205fd9005e8666a93e3c7"
}
---
Erstellen Sie eine Uploadsitzung erst, wenn Ziel und Grenzen der Zugangsdaten feststehen. Die REST-Basis ist `https://api.dosya.dev/api`. Anfragen nutzen `Authorization: Bearer dos_…`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" alt="Vier Felder: Workspace und Ordner wählen, Upload-Initialisierung senden, die 201-Sitzung prüfen und Einzel-PUT oder Multipart mit 10 MiB wählen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder: Workspace und Ordner wählen, Upload-Initialisierung senden, die 201-Sitzung prüfen und Einzel-PUT oder Multipart mit 10 MiB wählen. <a class="workflow-map-full" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen

Nutzen Sie einen API-Schlüssel mit **Nur Upload** oder **Vollzugriff** und aktivierter **REST API**. Eine Workspace-Bindung ist mit REST vereinbar, ein Ordneranker nicht. Ordnergebundene API-Schlüssel werden vor der Uploadroute abgelehnt.

Ein gewöhnlicher REST-Upload erfordert in der aktuellen Workspace-Rolle `upload_files` und `access_upload`. Nur beim SFTP-Gateway wird die Prüfung der Uploadseite umgangen, da dort stattdessen die Berechtigung `access_sftp` gilt. Fehlt eine REST-Berechtigung, kann dosya `You don't have upload permission in this workspace` oder `You don't have access to the upload page` antworten.

## Schritte

1. Wählen Sie den Ziel-Workspace. Soll die Datei in einen Ordner, notieren Sie dessen Kennung `fld_…`.
2. Senden Sie `POST /api/upload/init` mit JSON aus `workspace_id`, `file_name` und `file_size` in Bytes. Fügen Sie `folder_id` nur für ein Ziel unterhalb des Stammordners hinzu.
3. Ergänzen Sie den bekannten `mime_type`. Standard ist `application/octet-stream`. `file_id` und `expected_version` dienen gezieltem Versionsersatz. `force_multipart` muss ein boolescher Wert sein.
4. Prüfen Sie die 201-Antwort: gleicher Workspace, bereinigter Dateiname, angegebene Größe, MIME-Typ, Erweiterung, Region und neue `session_id`.
5. Lesen Sie `resumable`: Bei `null` senden Sie einen PUT an `upload_url`. Ein Objekt liefert `part_upload_url`, `complete_url` und `status_url`.
6. Speichern Sie die Sitzungsdaten beim lokalen Übertragungszustand. Senden Sie erst Bytes, wenn geliefertes Ziel und Übertragungsart dem geplanten Upload entsprechen.

## Anfrageregeln und Grenzen

Der Dateiname wird vor der Prüfung bereinigt und darf höchstens 255 Zeichen enthalten. Geben Sie `file_size` als genaue Zahl an. Fehlt sie, gilt null. Negative Werte werden abgelehnt. `expected_version` muss, falls angegeben, eine nicht negative Ganzzahl sein. `force_multipart:true` verlangt mehr als null Bytes.

Dateien über 50 MiB nutzen automatisch Multipart. Kleinere können es mit `force_multipart:true` wählen. Multipart-Sitzungen nutzen Teile von 10 MiB und liefern `total_parts`. Kleinere gewöhnliche Sitzungen liefern `resumable:null`.

Die Initialisierung prüft auch Speicherkontingent, Dateigrößenlimit der Zugangsdaten, Workspace-Regeln für Erweiterungen und Größe, Speicher je Mitglied, Zielordner, Sperren und Parallelität. Dieser Endpunkt hat keinen eigenen `Idempotency-Key`-Header.

## Erwartetes Ergebnis

Die API liefert HTTP 201 mit `ok:true`, einer eindeutigen `session_id`, `upload_url`, normalisierten Dateiangaben und einem Multipart-Anweisungsobjekt oder `resumable:null`. Eine Sitzung allein bedeutet keinen fertigen Upload.

## Fehlerbehebung

`workspace_id is required`, `file_name is required` und `file_size must not be negative` melden fehlerhafte Eingaben. `force_multipart must be a boolean` und `force_multipart requires a file_size greater than 0` erklären Multipart-Einstellungsfehler. Ein 403 zum Ordneranker erfordert einen neuen API-Schlüssel ohne diese REST-unverträgliche Einschränkung.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur REST-API-Uploadsitzung: dosya-REST-API-Übersicht mit Links zu API-Schlüssel und SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur REST-API-Uploadsitzung: dosya-REST-API-Übersicht mit Links zu API-Schlüssel und SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Über die API hochladen](/developers/api-upload-file)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
