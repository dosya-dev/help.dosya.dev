---
{
  "articleId": "hc-api-complete-upload-session",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Upload abschließen und prüfen",
  "summary": "Laden Sie alle Multipart-Teile hoch und schließen Sie die Sitzung einmal ab. Klären Sie verlorene Antworten über den Status und prüfen Sie den gelieferten Dateidatensatz sicher.",
  "category": "developers",
  "articleSlug": "api-complete-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/upload/[sessionId]/complete.ts; apps/api/src/pages/api/upload/[sessionId]/status.ts; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts; apps/api/src/lib/upload/stale-multiparts.ts; apps/api/src/pages/api/billing/cron.ts geprüft. Die überarbeiteten Abschlussschritte wurden noch nicht erneut live geprüft.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API-Uploadsitzung abschließen",
    "REST-API-Uploadsitzungen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "5d2c18d1e0ec1d6cd4a7b2f4bfd9d54f4696d0c8cab27bc4484864716ccc500e"
}
---
Beim Multipart-Abschluss werden die hochgeladenen Teile zu einer Datei zusammengeführt. Er ist nur möglich, wenn die Sitzungserstellung ein `resumable`-Objekt statt null lieferte. Ein kleiner Einzel-PUT-Upload wird dagegen an seiner Upload-URL abgeschlossen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" alt="Vier Felder: Teilenummern prüfen, Multipart abschließen, verlorene Abschlussantwort über den Status klären und gelieferte Datei-ID samt Bytezahl prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder: Teilenummern prüfen, Multipart abschließen, verlorene Abschlussantwort über den Status klären und gelieferte Datei-ID samt Bytezahl prüfen. <a class="workflow-map-full" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Abschluss

Laden Sie Teile an `PUT /api/upload/:sessionId/part/:partNumber` hoch. Teilenummern beginnen bei 1 und dürfen `total_parts` nicht überschreiten. Jeder Teil außer dem letzten muss genau die gelieferte `part_size` haben. Der letzte darf kürzer, aber nicht leer sein. Aktuell gelten 10 MiB als Teilgröße und Obergrenze jedes Inhalts. Für eine bereits angenommene Teilenummer liefert der Server `already_uploaded:true` mit dem gespeicherten ETag, statt die Bytes erneut anzunehmen.

`GET /api/upload/:sessionId/status` liefert `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, das Zahlenarray `uploaded_parts` und `has_multipart`. Seine `file_id` bleibt bis zum erfolgreichen Abschluss null.

## Schritte

1. Rufen Sie den Sitzungsstatus ab und vergleichen Sie `uploaded_parts` mit jeder Zahl von 1 bis `total_parts`.
2. Senden Sie nur fehlende Teile. Halten Sie außer beim letzten die genaue `part_size` ein. Akzeptieren Sie `already_uploaded:true` als Erfolg einer früheren Wiederholung.
3. Rufen Sie `POST /api/upload/:sessionId/complete` ohne JSON-Inhalt auf, sobald alle benötigten Teile vorliegen.
4. Speichern Sie aus der HTTP-201-Antwort `file.id`, tatsächliche `size_bytes`, `version`, `etag`, Name, Erweiterung, MIME-Typ, Region und Erstellungszeit.
5. Geht die Abschlussantwort verloren, fragen Sie vor einer Wiederholung den Statusendpunkt ab. `status:"complete"` und seine nicht leere `file_id` klären das Ergebnis.
6. Rufen Sie `GET /api/files/:fileId` mit lesefähigen Zugangsdaten auf oder bestätigen Sie das Ergebnis in dosya. Vergleichen Sie Ziel, Dateiname und tatsächliche Bytezahl.

## Abschlussantworten

Ein erfolgreicher Multipart-Abschluss liefert `content_hash:null` und `hash_verified:false`. Der boolesche Wert bedeutet: Die zusammengesetzten Teile wurden nicht gegen einen Client-Hash geprüft. Er meldet keine abweichende Prüfsumme.

dosya lehnt eine unbekannte Sitzung mit `Upload session not found` ab. Ohne Multipart im Speicher kommt `No multipart upload in progress - upload at least one part first`. Bei fehlenden Teilen kommt `Only X of Y parts uploaded. Upload remaining parts before completing.`. Ein erneuter Abschluss liefert 409 `Upload session is already complete`. Ein veralteter Anspruch auf Abschluss kann `Upload session is no longer active - start the upload again` melden.

Eine ausstehende, laufende oder gescheiterte Multipart-Sitzung kann nach 24 Stunden ohne Aktivität bereinigt werden. Der Zeitpunkt ist nicht garantiert. Spätere Upload-Initialisierung kann die Bereinigung einplanen. Der stündliche Abrechnungsjob bearbeitet begrenzt D1-Speicher. Sitzungen in Durable Objects hängen von späterer Mitgliedsaktivität ab. Als letzte Absicherung bricht der Speicherlebenszyklus unvollständige Multipart-Daten sieben Tage nach Beginn ab.

Bei Workspaces mit D1-Speicherung löscht der Abrechnungsjob abgeschlossene und gescheiterte Sitzungszeilen nach sieben Tagen. Nur innerhalb dieser Aufbewahrungsfrist lassen sich verlorene Abschlussantworten über den Status klären. Für Sitzungen in Durable Objects ist damit keine gleiche Frist belegt. Klären Sie verlorene Antworten zügig, solange der Status auflösbar ist. Ausstehende Zeilen haben eine eigene Inaktivitätsgrenze von 600 Sekunden. Ein nicht erneuerter Übertragungsplatz der Zugangsdaten wird nach 15 Minuten wieder frei. Der Abschluss gibt ihn frei. Das endgültige Schreiben in Speicher und Datenbank lässt sich über die Uploadsitzung nicht rückgängig machen. Späteres Entfernen erfolgt regulär über Dateipapierkorb und endgültiges Löschen.

Eine nicht gelöschte Datei gleichen Namens kann eine neue Version erhalten. Verwenden Sie einen eindeutigen Zielnamen, wenn Sie eine separate Datei benötigen.

## Erwartetes Ergebnis

Eine HTTP-201-Antwort nennt die fertige Datei und die aus hochgeladenen Teilen gezählten Bytes. Eine spätere Statusanfrage liefert `status:"complete"` mit derselben Datei-ID.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zum API-Uploadabschluss: dosya-REST-API-Übersicht mit Links zu API-Schlüssel und SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum API-Uploadabschluss: dosya-REST-API-Übersicht mit Links zu API-Schlüssel und SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Über die API hochladen](/developers/api-upload-file)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
