---
{
  "articleId": "hc-api-list-files-pagination",
  "locale": "de",
  "revision": 1,
  "title": "Dateilisten über die REST-API seitenweise abrufen",
  "summary": "Rufen Sie numerische Dateiseiten von Seite 1 bis total_pages ab. Beachten Sie 10–500 Einträge je Seite und vermeiden Sie doppelte Verarbeitung bei Änderungen.",
  "category": "developers",
  "articleSlug": "api-list-files-pagination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/files/index.ts, apps/api/src/lib/paging.ts, apps/api/src/lib/listing/folder-listing-core.ts, src/pages/developer/api.astro geprüft. Die überarbeitete Ausgabe wurde noch nicht gegen Produktionsantworten geprüft.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "REST API Dateiliste seitenweise",
    "REST API Lesezugriff",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "722da09bba46cefd9876ca24d82b2c08bd50888cf0bf0f086459b594e6eaffbc"
}
---
Dateilisten verwenden Seitennummern und Versatz. `GET /api/files` liefert weder Fortsetzungstoken noch Seitenmarke oder speicherbaren Wert für die nächste Seite.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" alt="Vier Schritte: Listenabfrage festlegen, numerische Seitendaten lesen, bis total_pages blättern und eindeutige Datei-IDs nach dem Durchlauf abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Listenabfrage festlegen, numerische Seitendaten lesen, bis total_pages blättern und eindeutige Datei-IDs nach dem Durchlauf abgleichen. <a class="workflow-map-full" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Anfrage und Antwort

Rufen Sie `GET /api/files?workspace_id=wks_…&folder_id=fld_…&page=1&per_page=100` auf. Ohne `folder_id` wird der Workspace-Stammordner angefordert. Standard sind `page` 1 und `per_page` 100, begrenzt auf 10 bis 500. Seitennummern sind auf 10.000.000 begrenzt. Bruchteile werden abgerundet, ungültige Werte sicher durch Standardwerte ersetzt.

Die Antwort enthält `folders`, seitenweise `files`, `breadcrumbs`, die aufgelösten Werte `workspace_id` und `folder_id`, außerdem `can_lock`, `can_hide`, `folder_view_only` und `pagination`.

## Schritte

1. Halten Sie Workspace, Ordner, Filter, Suche und Sortierung für den Durchlauf fest. Wählen Sie `per_page` zwischen 10 und 500.
2. Fordern Sie `page=1` an. Verlangen Sie `ok:true` und notieren Sie `pagination.page`, `per_page`, `total_files` und `total_pages`.
3. Verarbeiten Sie jedes Element von `files` anhand seiner stabilen `id`. `folders` liefert den Ordnerkontext und gehört nicht zur Zählung der Dateiseite.
4. Erhöhen Sie die Seitennummer. Wiederholen Sie dieselbe Abfrage, bis die gelieferte Seite `pagination.total_pages` entspricht.
5. Entfernen Sie doppelte Datei-IDs. Vermeiden Sie gleichzeitiges Hochladen, Verschieben und Löschen, wenn der Durchlauf einen stabilen Export liefern muss.
6. Gleichen Sie die Zahl eindeutig verarbeiteter IDs mit den sichtbaren Ergebnissen ab. Bewahren Sie Seitenfehler mit 403, 404, 429 oder 503 für die Wiederaufnahme auf.

## Einzelheiten zu Seiten

`pagination.total_files` zählt Dateien, keine Ordner. `total_pages` ist auch ohne Treffer mindestens 1. Bei Limit-/Versatzseiten können Änderungen während des Durchlaufs Zeilen zwischen Seiten verschieben. Abgleich nach ID verhindert doppelte Verarbeitung, stellt aber keinen historischen Stand wieder her.

Der Endpunkt unterstützt Antwort-ETags. Ist die serialisierte Liste unverändert, kann eine bedingte Anfrage HTTP 304 liefern.

Nutzen Sie **Nur lesbar** oder **Vollzugriff** mit erlaubtem REST und einer Rolle mit `access_files`. Nur Upload wird mit `This credential's scope is 'upload' and cannot perform GET /api/files` abgelehnt. API-Schlüssel mit Ordneranker können diese REST-Route nicht nutzen.

## Erwartetes Ergebnis

Der Client ruft die Seiten 1 bis `total_pages` ab und verarbeitet jede sichtbare Datei-ID für die gewählte Abfrage einmal. Er wartet auf kein Fortsetzungsfeld, das die API nicht liefert.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu seitenweisen Dateiergebnissen: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu seitenweisen Dateiergebnissen: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Dateien über die API auflisten](/developers/api-list-files)
- [API-Fehler behandeln](/developers/api-errors-pagination)
