---
{
  "articleId": "hc-api-upload-idempotency",
  "locale": "de",
  "revision": 1,
  "title": "Idempotenzschlüssel für API-Uploads verwenden",
  "summary": "Sichern Sie Einzeluploads mit einem UUID-v4-Idempotenzschlüssel ab. Unterscheiden Sie wiederholte von laufenden Anfragen und lehnen Sie Wiederverwendung für andere Bytes ab.",
  "category": "developers",
  "articleSlug": "api-upload-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/upload/file.ts; apps/api/src/lib/upload/idempotency.ts; apps/api/src/lib/upload/idempotency.unit.test.ts geprüft. Keine Produktionsuploads erstellt.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API-Upload-Idempotenz",
    "REST-API-Uploadsitzungen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "dae4684e1ca9732a7e7890fdcd4af5d04df88fb91eeb2a021c10693462530d53"
}
---
Die dosya-Idempotenz gilt für die Einzeluploadroute `PUT /api/upload/file`. Senden Sie eine UUID v4 in `X-Dosya-Idempotency-Key`. Multipart-Sitzungsrouten haben eigene Regeln zum Fortsetzen anhand von Teilenummern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" alt="Vier Schritte: UUID-v4-Idempotenzschlüssel binden, erste 201-Antwort behalten, identische Wiederholung erkennen und bei zweckfremder Wiederverwendung stoppen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: UUID-v4-Idempotenzschlüssel binden, erste 201-Antwort behalten, identische Wiederholung erkennen und bei zweckfremder Wiederverwendung stoppen. <a class="workflow-map-full" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Erzeugen Sie je logischem Upload eine neue UUID v4. Speichern Sie sie mit dem Auftrag, bis das Ergebnis geprüft ist.
- Lassen Sie Workspace, Ordner, rohen Dateinamen und `Content-Length` bei Wiederholungen unverändert. Diese Werte bilden den Anfragefingerabdruck.
- Aktivieren Sie automatische Wiederholung erst, wenn sich der Anfrageinhalt erneut senden lässt.

## Schritte

1. Erzeugen Sie eine UUID v4 wie `3fa85f64-5717-4562-b3fc-2c963f66afa6`. Ordnen Sie sie einem lokalen Quellpfad und dem geplanten Ziel zu.
2. Senden Sie `PUT /api/upload/file?file_name=report.pdf&folder_id=folder_id` mit der genauen `Content-Length`, Bearer-Token, Inhalt und `X-Dosya-Idempotency-Key`.
3. Speichern Sie bei HTTP 201 die gelieferte Dateiantwort. Der Server bewahrt abgeschlossene Idempotenzdatensätze 86.400 Sekunden auf. Eine passende Wiederholung kann die Antwort wieder abrufen.
4. Wiederholen Sie nach unklarem Übertragungsfehler dieselbe Anfrage mit demselben Idempotenzschlüssel. HTTP 200 mit `X-Dosya-Idempotent-Replay: true` bedeutet, dass dosya das frühere Ergebnis ohne zweite Datei lieferte.
5. Bei HTTP 409 mit `Retry-After: 5` läuft noch eine passende Anfrage. Warten Sie und wiederholen Sie. Nach 600 Sekunden kann ein verlassener laufender Anspruch übernommen werden.
6. Stoppen Sie bei 409 mit Code `idempotency_key_reused`. Der Idempotenzschlüssel gehörte zu anderem Workspace, Ordner, rohem Dateinamen oder angegebener Länge. Erzeugen Sie nur für einen neuen Upload einen neuen.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zu Idempotenzschlüsseln für API-Uploads." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die API- und SDK-Einstiege aus „Idempotenzschlüssel für API-Uploads verwenden“. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der erste angenommene Upload liefert 201. Eine identische Wiederholung liefert dasselbe logische Ergebnis mit Status 200 und Wiederholungsheader. Ein abweichender Fingerabdruck wird abgelehnt, statt uneindeutige Daten zu erzeugen.

## Fehlerbehebung

**Inhalt lässt sich nicht erneut senden.** Speichern Sie ihn vor der ersten Anfrage temporär als Datei oder deaktivieren Sie automatische Wiederholung.

**Antwort 409 ohne Wiederverwendungscode.** Beachten Sie `Retry-After: 5`. Erzeugen Sie keinen neuen Idempotenzschlüssel, solange die ursprüngliche Aktion noch laufen könnte.

**Dateibytes geändert, Länge gleich.** Nutzen Sie `X-Dosya-Sha256` zur Integritätsprüfung und einen neuen Idempotenzschlüssel für den neuen logischen Upload.

## Weitere Anleitungen

- [Über die API hochladen](/developers/api-upload-file)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
