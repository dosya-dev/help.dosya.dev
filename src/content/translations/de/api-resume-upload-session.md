---
{
  "articleId": "hc-api-resume-upload-session",
  "locale": "de",
  "revision": 1,
  "title": "Einen unterbrochenen API-Upload fortsetzen",
  "summary": "Setzen Sie Multipart-API-Uploads anhand gespeicherter Teilenummern fort. Wiederholen Sie fehlende Teile sicher und schließen Sie erst ab, wenn alle erwarteten Teile von 10 MiB vorliegen.",
  "category": "developers",
  "articleSlug": "api-resume-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/upload/init.ts; apps/api/src/pages/api/upload/[sessionId]/status.ts; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts; apps/api/src/pages/api/upload/[sessionId]/complete.ts; apps/api/src/lib/upload/session-id.ts; apps/api/src/lib/upload/stale-multiparts.ts; apps/api/src/pages/api/billing/cron.ts; apps/api/src/middleware.ts geprüft. Produktion wurde nicht angesprochen.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API-Uploadsitzung fortsetzen",
    "REST-API-Uploadsitzungen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "777de161380dbd335869eb669a81f937c8acbe93b1faa7b2e882b985891e9179"
}
---
dosya wählt Multipart für Uploads über 50 MiB. Für kleinere nicht leere Dateien kann ein Client es mit `force_multipart: true` anfordern. Multipart nutzt Teile von 10 MiB. Fortgesetzt wird anhand hochgeladener Teilenummern, nicht anhand eines Byteversatzes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" alt="Vier Schritte: Sitzungsstatus laden, fehlende Teilenummern hochladen, wiederholten Teil sicher bestätigen und erst mit allen erwarteten Teilen abschließen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Sitzungsstatus laden, fehlende Teilenummern hochladen, wiederholten Teil sicher bestätigen und erst mit allen erwarteten Teilen abschließen. <a class="workflow-map-full" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Behalten Sie `session_id`, Quelldatei, angegebene `file_size` und einen vorhandenen Inhaltshash bis zum erfolgreichen Abschluss.
- Melden Sie sich als dasselbe Mitglied von dosya im selben Workspace an und setzen Sie den Upload mit der ursprünglichen Sitzung und unveränderten Datei fort. Ein berechtigter Ersatz-API-Schlüssel ist ebenfalls zulässig. Es muss nicht der API-Schlüssel sein, der die Sitzung erstellt hat.
- Eine nie gestartete ausstehende Sitzung kann nach 10 Minuten bereinigt werden. Multipart-Arbeit kann nach 24 Stunden ohne gespeicherten Teil stillgelegt werden. Der siebentägige Multipart-Lebenszyklus des Buckets dient als letzte Absicherung. Abgeschlossene oder gescheiterte Sitzungszeilen können nach sieben Tagen gelöscht werden. Maßgeblich ist der Status, keine zugesagte Gültigkeitsfrist.

## Schritte

1. Rufen Sie `GET /api/upload/session_id/status` auf. Lesen Sie `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, `uploaded_parts`, `has_multipart` und die beim Abschluss erzeugte `file_id`.
2. Meldet der Status bereits den Abschluss mit `file_id`, prüfen Sie diese Datei, statt weiter hochzuladen. Ermitteln Sie bei aktiver Sitzung die fehlenden Teilnummern zwischen 1 und `total_parts`.
3. Springen Sie in der lokalen Quelldatei zu `(partNumber - 1) × part_size`. Laden Sie nur fehlende Teile mit `PUT /api/upload/session_id/part/partNumber` hoch. Der letzte Teil darf kürzer als 10 MiB sein.
4. Eine erfolgreiche Wiederholung mit `already_uploaded: true` bestätigt den Teil und erzeugt kein Duplikat. Lesen Sie nach Übertragungsfehlern den Status erneut. Der Server kann den Teil vor dem Verbindungsabbruch gespeichert haben.
5. Senden Sie `POST /api/upload/session_id/complete` erst, wenn der Status alle erwarteten Teile nennt. Bei `Only N of M parts uploaded. Upload remaining parts before completing.` ermitteln Sie die fehlenden Teile erneut.
6. Verlangen Sie die Datei-ID der Abschlussantwort. Rufen Sie Metadaten ab und vergleichen Sie die endgültig gemessene Größe oder den festgelegten Hash. Löschen Sie die lokalen Fortsetzungsdaten erst danach.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zum Fortsetzen eines unterbrochenen API-Uploads." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die API- und SDK-Einstiege aus „Einen unterbrochenen API-Upload fortsetzen“. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Status nennt jede erwartete Teilenummer. Die Abschlussantwort enthält die Angaben zur gespeicherten Datei. Ein Metadatenabruf zeigt das fertige Objekt. Das erneute Senden eines gespeicherten Teils fügt keinen zweiten Teil hinzu.

## Fehlerbehebung

**Status fehlt oder ist abgelaufen.** Starten Sie erst eine neue Sitzung, wenn feststeht, dass die alte nicht mehr fortsetzbar ist.

**Die lokale Quelldatei hat sich geändert.** Brechen Sie das Fortsetzen ab. Teilenummern einer Bytefolge können eine andere nicht sicher abschließen.

**Abschluss meldet fehlende Teile.** Verlassen Sie sich auf `uploaded_parts`. Laden Sie nur fehlende Nummern hoch und schließen Sie erneut ab. Leiten Sie aus `bytes_uploaded` keinen Byteversatz zum Fortsetzen ab.

## Weitere Anleitungen

- [Über die API hochladen](/developers/api-upload-file)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
