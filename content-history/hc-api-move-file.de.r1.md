---
{
  "articleId": "hc-api-move-file",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei über die REST-API sicher verschieben",
  "summary": "Verschieben Sie Dateien atomar per REST API. Klären Sie Berechtigungs-, Sperr- und Namenskonflikte und prüfen Sie stabile ID und Elternordner durch passende Leseanfragen.",
  "category": "developers",
  "articleSlug": "api-move-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/files/[id]/move.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/lib/repo/resolve.ts; apps/api/src/lib/db.ts; apps/api/src/middleware.ts geprüft. Produktion weder geändert noch angesprochen.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "Datei per API verschieben",
    "REST-API-Änderungen absichern",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d8ce1789748e20f356d4711bd1da0c897ba89f2bf61225ae28b8aabdc882882"
}
---
`PUT /api/files/:id/move` ändert den Elternordner einer Datei, während ihre ID und Versionen unverändert bleiben. Senden Sie `folder_id` als Zielordner-ID oder `null` für den Workspace-Stamm. Ergänzen Sie `name` nur, wenn Sie die Datei in derselben atomaren Anfrage zugleich umbenennen möchten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-move-file-help-workflow-2026-10-14.webp" alt="Vier Schritte: Datei- und Ziel-IDs erfassen, die Verschiebeanfrage erstellen, HTTP 200 oder Ablehnung auswerten und den gelieferten Elternordner prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erfassen Sie Datei- und Ziel-IDs, erstellen Sie die Verschiebeanfrage, prüfen Sie die Antwort (HTTP 200 oder Ablehnung) und bestätigen Sie dieselbe Datei-ID unter dem gelieferten Elternordner. <a class="workflow-map-full" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Nutzen Sie einen REST-API-Schlüssel mit Vollzugriff. Nur-Lese- und Nur-Upload-API-Schlüssel können keine Dateien verschieben.
- Ihre Workspace-Rolle braucht `upload_files`. Liefert die Anfrage auch `name`, braucht sie `rename_files`.
- Notieren Sie Datei-ID, aktuellen Ordner und Zielordner. Testen Sie Automatisierung mit einer entbehrlichen Datei.
- Das Ziel muss zum selben Workspace gehören und für den Anfragenden sichtbar sein.

## Schritte

1. Lesen Sie Datei und Ziel zuerst. Notieren Sie Datei-ID, aktuellen Elternordner und genaue Ziel-ID vor der Änderung.
2. Erstellen Sie das Ziel-JSON: `{"folder_id":"folder_destination"}`. Nutzen Sie `{"folder_id":null}` für den Stamm oder ergänzen Sie `"name":"renamed.pdf"`, wenn Sie die Datei zugleich verschieben und umbenennen.
3. Senden Sie `PUT /api/files/file_id/move` mit `Authorization: Bearer $DOSYA_API_KEY` und `Content-Type: application/json`. Wiederholen Sie den Aufruf nach einer verlorenen Antwort nicht blind.
4. Verlangen Sie HTTP 200 und lesen Sie `{ "ok": true, "name": "…" }`. Status 400 kann bedeuten, dass die Datei bereits im Zielordner liegt. Status 403 weist auf eine Berechtigungs- oder Sperrablehnung hin, Status 404 auf eine nicht verfügbare Ressource und Status 409 auf denselben Namen im Zielordner.
5. Rufen Sie `GET /api/files/file_id` auf. Prüfen Sie, ob dieselbe ID die gewünschte `folder_id` und gegebenenfalls den neuen Namen hat. Geben Sie das gelieferte `X-D1-Bookmark` weiter. Es ordnet nur D1-Leseanfragen; Dateimetadaten können aus dem Workspace-Repository kommen.
6. Listen Sie alten und Ziel-Elternordner auf, wenn Folgearbeit von der Zugehörigkeit abhängt. Fahren Sie erst fort, wenn die ID in der alten Liste fehlt und in der Zielliste erscheint.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zum sicheren Verschieben einer Datei über die REST-API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die API- und SDK-Einstiege aus „Eine Datei über die REST-API sicher verschieben“. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Bei Erfolg liefert die API HTTP 200 mit `ok: true`. Eine passende Metadatenanfrage zeigt dieselbe Datei-ID unter dem gewählten Elternordner. Bei kombinierter Umbenennung zeigt das geprüfte Ergebnis den gelieferten Namen.

## Fehlerbehebung

**Anfrage liefert 409.** Wählen Sie einen anderen `name` oder klären Sie das bestehende Zielelement vor Wiederholung.

**Anfrage liefert 403.** Prüfen Sie `upload_files`, ergänzen Sie für Umbenennen `rename_files` und prüfen Sie Sperren. Geänderte API-Schlüsselberechtigung umgeht weder Workspace-Rolle noch Sperre.

**Antwort verloren.** Lesen Sie die Datei vor einer weiteren Änderung. Die Verschieberoute hat keinen Idempotenzschlüssel. Ein geprüftes Ziel bedeutet, dass die erste Anfrage schon geschrieben hat.

## Weitere Anleitungen

- [Ordneraktionen verwenden](/developers/api-folder-operations)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
