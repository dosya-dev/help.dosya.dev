---
{
  "articleId": "hc-api-errors-pagination",
  "locale": "de",
  "revision": 1,
  "title": "REST-API-Fehler und Seiten behandeln",
  "summary": "Verarbeiten Sie Dateiseiten ohne Auslassungen. Ordnen Sie dosya-API-Fehler nach Status und Antwortinhalt ein und wiederholen Sie nur sicher wiederholbare Aktionen.",
  "category": "developers",
  "articleSlug": "api-errors-pagination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/middleware.ts; apps/api/src/lib/rate-limit.ts; apps/api/src/lib/paging.ts; src/pages/developer/api.astro geprüft. Die überarbeiteten Fehler- und Seitenschritte wurden noch nicht mit Produktionsantworten verglichen.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API-Fehler und Seiten",
    "REST-API-Dateivorgänge",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "1fb18880cb47b46482b7657bc5d8b4260b6a916e90af7443f899ea4d2edab84b"
}
---
Ein verlässlicher Client unterscheidet Seitenzustand, Anmeldefehler, Zugriffsablehnung, Konflikte und vorübergehende Limits. dosya nutzt für Dateilisten kein Fortsetzungstoken.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" alt="Vier Schritte: Seite 1 anfordern, bis zur Seite total_pages weiterblättern, Fehler mithilfe der Header einordnen und eindeutige Datei-IDs nach sicheren Wiederholungen abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Seite 1 anfordern, bis zur Seite total_pages weiterblättern, Fehler mithilfe der Header einordnen und eindeutige Datei-IDs nach sicheren Wiederholungen abgleichen. <a class="workflow-map-full" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Antwortmodell

Erfolgreiches JSON enthält normalerweise `ok:true`. Fehler nutzen normalerweise `{ "ok":false, "error":"…" }`. Strukturierte Fehler wie `folder_locked` können Felder ergänzen. Bewahren Sie HTTP-Status und vollständigen Fehlerinhalt in bereinigten Protokollen auf.

`GET /api/files` nutzt `page` und `per_page`. Das Antwortobjekt `pagination` liefert `page`, `per_page`, `total_files` und `total_pages`.

## Schritte

1. Fordern Sie Seite 1 mit festem Workspace, Ordner, Filter, Sortierung und `per_page` an. Behalten Sie diese Werte im Durchlauf bei.
2. Verarbeiten Sie Dateien nach `id`. Speichern Sie die aktuelle Seitennummer und lesen Sie `pagination.total_pages` aus derselben Antwort.
3. Erhöhen Sie `page`, bis die verarbeitete Seite `total_pages` entspricht. Suchen Sie weder Seitenmarke noch Fortsetzung oder `next_page`.
4. Bewahren Sie bei Fehlschlag Status, `error`, `Retry-After` und Anfragelimit-Header auf. Speichern Sie kein Bearer-Token.
5. Wiederholen Sie 429 und wiederholbare 503 nach `Retry-After`. Wiederholen Sie GET, HEAD oder einen dokumentierten Multipart-Teilversuch. Prüfen Sie vor erneuten Änderungen zuerst den Zustand.
6. Gleichen Sie verarbeitete Datei-IDs zum Schluss ab. Lassen Sie ungeklärte Fehler sichtbar, statt die ganze Seite als fertig zu markieren.

## Status und Wartezeiten

401 `Invalid or expired API key` verlangt die Prüfung von Zugangsdaten und Gültigkeit. Eine vorübergehend gestörte Anmeldeprüfung liefert dagegen 503 `Service temporarily unavailable` mit `Retry-After: 5`. 403 kann Berechtigung, Protokoll, Workspace-Bindung, Rolle, Sperre oder andere Zugriffsregel betreffen. 404 kann verborgene oder beschränkte Ressourcen absichtlich verbergen. 409 meldet einen Zustandskonflikt. Bei 429 lautet der Inhalt `Too many requests`.

Die meisten API-Antworten liefern `X-RateLimit-Limit`, `X-RateLimit-Remaining` und `X-RateLimit-Reset`. Angemeldete Dateilistenabfragen erlauben 600 pro Minute und Konto und unterliegen weiter dem IP-Limit von 600 je 60 Sekunden. Allgemeiner REST-Verkehr und Upload-Initialisierung erlauben 300 pro Minute und Konto. Eine niedrigere Tarif- oder API-Schlüsselgrenze kann zuerst greifen.

Dateilisten basieren auf Seitennummern und Versatz. Einfügen und Löschen während des Durchlaufs können spätere Seiten verschieben. Pausieren Sie Änderungen für einen stabilen Export. Ist das unmöglich, entfernen Sie doppelte Datei-IDs.

## Erwartetes Ergebnis

Verarbeiten Sie jede numerische Seite im Durchlauf höchstens einmal und gleichen Sie alle Datei-IDs ab. Warten Sie bei wiederholbaren Antworten die angegebene Serverfrist ab. Endgültige Ablehnungen bleiben gezielt bearbeitbar.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Referenz zu API-Fehlern und Seiten: dosya-API-Schlüsselberechtigung für den Zugriff einer Integration." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Referenz zu API-Fehlern und Seiten: dosya-API-Schlüsselberechtigung für den Zugriff einer Integration. <a href="/screenshots/api-key-permission-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [REST-API-Schnellstart](/developers/rest-api-quickstart)
- [API-Schlüsselberechtigungen](/developers/api-key-scopes)
