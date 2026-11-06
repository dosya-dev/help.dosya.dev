---
{
  "articleId": "hc-api-rename-file",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei über die REST-API umbenennen",
  "summary": "Benennen Sie Dateien anhand ihrer ID um und prüfen Sie den Namen. Elternordner und Identität bleiben erhalten. Klären Sie Sperren, Berechtigungen und Namenskonflikte, bevor Sie fortfahren.",
  "category": "developers",
  "articleSlug": "api-rename-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/files/[id]/rename.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/repo/resolve.ts; apps/api/src/lib/db.ts; apps/api/src/middleware.ts; apps/api/src/lib/validation-policy.generated.ts geprüft. Produktion nicht geändert.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "Datei per API umbenennen",
    "REST-API-Änderungen absichern",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "a609c8410611a80923f184e347d030da5f943f3887ebc056eb87b335639dc2da"
}
---
`PUT /api/files/:id/rename` ändert den gespeicherten Namen. Datei-ID, Elternordner und Versionsverlauf bleiben erhalten. Die Erweiterung gehört zu `name`. Ihre Änderung kann beeinflussen, wie Clients die Datei einordnen oder in der Vorschau öffnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" alt="Vier Schritte: aktuelle Datei lesen, geprüften Namen vorbereiten, Umbenennungsantwort auswerten und dieselbe ID mit gleichem Elternordner erneut lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: aktuelle Datei lesen, geprüften Namen vorbereiten, Umbenennungsantwort auswerten und dieselbe ID mit gleichem Elternordner erneut lesen. <a class="workflow-map-full" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Nutzen Sie einen API-Schlüssel mit Vollzugriff und eine Workspace-Rolle mit `rename_files`.
- Ermitteln Sie ID, Elternordner, Sperrzustand und Namen der aktuellen Datei.
- Entfernen Sie äußere Leerzeichen. Der Name muss 1–255 Zeichen lang sein und darf weder `/` noch `\` noch C0-Steuerzeichen enthalten. Er darf nicht nur `.` oder `..` sein.

## Schritte

1. Rufen Sie `GET /api/files/file_id` auf und behalten Sie die Eltern-ID. Ist die Erweiterung wichtig, nennen Sie sie ausdrücklich im neuen Namen.
2. Erstellen Sie den genauen JSON-Inhalt, etwa `{"name":"Q4 forecast.pdf"}`. Anführungszeichen und spitze Klammern sind erlaubt. Clients müssen JSON trotzdem richtig maskieren.
3. Senden Sie `PUT /api/files/file_id/rename` mit Bearer-Autorisierung und `Content-Type: application/json`. Trennen Sie den Aufruf von unverbundener Stapelarbeit.
4. Verlangen Sie HTTP 200 und `{ "ok": true, "name": "Q4 forecast.pdf" }`. 400 steht für ungültige Eingabe, 403 für Berechtigungs-, Rollen- oder Sperrablehnung, 404 für nicht verfügbar, 409 für einen Namenskonflikt unter demselben Elternordner.
5. Lesen Sie dieselbe Datei-ID erneut. `name` muss geändert, die Eltern-ID gleich sein. Geben Sie geliefertes `X-D1-Bookmark` für D1-Prüfungen weiter. Es garantiert keine Reihenfolge für Workspace-Objektinhalte.
6. Öffnen oder laden Sie die umbenannte Datei bei geänderter Erweiterung herunter. So erkennen Sie versehentlich geänderte Endungen trotz intakter Bytes.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zum Umbenennen einer Datei über die REST-API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die API- und SDK-Einstiege aus „Eine Datei über die REST-API umbenennen“. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Erfolgsantwort nennt den normalisierten Namen. Ein neuer Metadatenabruf zeigt dieselbe Datei-ID mit gleichem Elternordner und neuem Namen. Die Versionen bleiben dieser ID zugeordnet.

## Fehlerbehebung

**Server liefert 400.** Entfernen Sie äußere Leerzeichen. Prüfen Sie Länge, Schräg-/Rückstriche, Steuerzeichen sowie `.` und `..`.

**Server liefert 409.** Ein Element im selben Elternordner hat den Namen. Wählen Sie einen anderen oder klären Sie dieses Element vor einer neuen Anfrage.

**Server liefert 403.** Prüfen Sie API-Schlüssel-Vollzugriff, `rename_files` und dass die Datei für den Anfragenden nicht gesperrt ist.

## Weitere Anleitungen

- [Ordneraktionen verwenden](/developers/api-folder-operations)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
