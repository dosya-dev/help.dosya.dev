---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "de",
  "revision": 2,
  "title": "Einen dosya-API-Schlüssel nur für Uploads erstellen",
  "summary": "Erstellen Sie REST-Zugangsdaten mit der Berechtigung Nur Upload. Übertragen Sie eine Datei ohne Listenzugriff und prüfen Sie das Ergebnis über die Antwort oder eine andere vertrauenswürdige Ansicht.",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-12-11 lokal anhand von apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/create-only.ts und apps/api/src/pages/api/upload/init.create-only.unit.test.ts quellengeprüft. Produktionsstatus: Die Ablehnung gleichnamiger Uploads ist live. Die Beispiele wurden für diese Fassung nicht gegen den Live-Dienst ausgeführt.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-backup"
  ],
  "keywords": [
    "API-Schlüssel nur Upload",
    "API-Schlüsselaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 6,
  "sourceHash": "7d549988f2ebec5acea0718b4959210b0ef977afc754564b5cd4fa74e6d12508"
}
---
REST-Zugangsdaten mit **Nur Upload** können Ordner erstellen und einen Upload samt Statusabfrage ausführen. Dieselben Zugangsdaten können die Datei danach nicht auflisten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="Vier Schritte: REST-API-Schlüssel mit Nur Upload erstellen, einen eindeutig benannten Transfer starten, Abschlussantwort speichern und die Ablehnung von GET files prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: REST-API-Schlüssel mit Nur Upload erstellen, einen eindeutig benannten Transfer starten, Abschlussantwort speichern und die Ablehnung von GET files prüfen. <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Passende Einstellungen

Die Karte sagt **Neue Dateien hinzufügen. Bereits vorhandene Dateien lassen sich nicht lesen oder löschen.** Wählen Sie **REST API** und möglichst eine Workspace-Bindung. Ein Ordneranker sperrt REST vollständig. Geben Sie das Ziel stattdessen mit `folder_id` in jeder Upload-Initialisierung an.

Ein normaler REST-Upload braucht in der Workspace-Rolle `upload_files` und `access_upload`. Nur SFTP umgeht `access_upload`, da dort `access_sftp` gilt. Das Erstellen eines Zielordners erfordert zusätzlich `create_folders`.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel** und **API-Schlüssel erstellen**. Benennen Sie den Annahmejob und wählen Sie **Nur Upload**.
2. Erlauben Sie unter **Einschränkungen und Gültigkeit** die **REST API**, binden Sie den Ziel-Workspace und lassen Sie den Ordneranker leer.
3. Erstellen Sie das einmalige Geheimnis. Starten Sie einen kleinen, eindeutig benannten Test mit `POST /api/upload/init` und der gewünschten `folder_id`.
4. Senden Sie die Bytes über die erhaltenen Einzel-PUT- oder Multipart-URLs. Sichern Sie `file.id` und die tatsächlichen `size_bytes` der Abschlussantwort.
5. Versuchen Sie mit den Upload-Zugangsdaten `GET /api/files?workspace_id=wks_…`. Erwarten Sie die Berechtigungsablehnung statt einer Liste.
6. Prüfen Sie die neue Datei über Abschlussantwort, dosya-Oberfläche oder separate vertrauenswürdige Lesezugangsdaten. Widerrufen Sie entbehrliche Testzugangsdaten danach.

## Erlaubte und verweigerte Aktionen

Das ganze Präfix `/api/upload` gilt als Schreiben, auch seine GET-Statusroute. Der erstellende API-Schlüssel kann die Sitzung daher fortsetzen. `POST /api/folders` gilt ebenfalls als Schreiben. Normales Lesen, Verschieben, Löschen und Verwaltungsänderungen gehören nicht zu Nur Upload.

Die verweigerte Liste meldet `This credential's scope is 'upload' and cannot perform GET /api/files`. Protokoll, Bindung, Rolle, Größe, Kontingent, Endung, Sperre und Parallelität können vorher mit eigenen Meldungen ablehnen.

Ein API-Schlüssel mit Nur Upload ändert nie eine bereits vorhandene Datei. Enthält der Zielordner schon eine aktive Datei mit demselben Namen oder nennt die Anfrage eine bestehende Datei-ID, wird der Upload abgelehnt, bevor Bytes gespeichert werden: `This API key can only upload new files; it cannot replace an existing file.` Eine gleichnamige Datei im Papierkorb blockiert den Upload nicht. Die neue Datei entsteht dann daneben. Muss der Job geänderte Dateien als neue Versionen erneut senden, nutzen Sie stattdessen einen [API-Schlüssel mit Sicherung](/developers/api-key-backup). Eine hochgeladene Datei später zu entfernen, folgt dem normalen Papierkorbvorgang.

## Erwartetes Ergebnis

Die Abschlussantwort benennt die gespeicherte Datei. Eine unabhängige Ansicht bestätigt das Ziel. Derselbe API-Schlüssel erhält 403 beim Versuch, Workspace-Dateien aufzulisten.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu API-Schlüsseln nur für Uploads: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu API-Schlüsseln nur für Uploads: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen](/developers/api-key)
- [Berechtigung wählen](/developers/api-key-scopes)
- [Einen API-Schlüssel für Sicherungen erstellen](/developers/api-key-backup)
