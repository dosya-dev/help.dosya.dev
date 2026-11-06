---
{
  "articleId": "hc-api-upload-size-validation",
  "locale": "de",
  "revision": 1,
  "title": "Dateigröße beim API-Upload prüfen",
  "summary": "Prüfen Sie angegebene und gemessene Uploadgrößen. Ergänzen Sie SHA-256 zur Integritätsprüfung und lesen Sie die endgültige gemessene Bytezahl aus der Dateiantwort von dosya.",
  "category": "developers",
  "articleSlug": "api-upload-size-validation",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/upload/file.ts; apps/api/src/pages/api/upload/init.ts; apps/api/src/lib/upload/init-gates.ts; apps/api/src/lib/upload/body-pipeline.ts; apps/api/src/lib/upload/measured-body.ts; apps/api/src/lib/upload/extension-policy.ts; apps/api/src/lib/usage/enforce.ts; apps/api/src/middleware.ts geprüft. Keine Produktionsuploads erstellt.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API-Uploadgröße prüfen",
    "REST-API-Uploadsitzungen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "251a7cae0491712dd52977208d244bb9ebbd6fb2561d898ccd38b87d815f0c20"
}
---
dosya prüft die angegebene Größe vor Annahme von Bytes und misst den Inhalt beim Lesen. Einzeluploads brauchen eine dezimale `Content-Length`. Dateien über 50 MiB müssen Uploadsitzungen nutzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" alt="Vier Schritte: Quelle messen, Einzelupload oder fortsetzbaren Transfer wählen, SHA-256 prüfen und die gespeicherte Größe in der Antwort bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Quelle messen, Einzelupload oder fortsetzbaren Transfer wählen, SHA-256 prüfen und die gespeicherte Größe in der Antwort bestätigen. <a class="workflow-map-full" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie `max_file_size_bytes` des API-Schlüssels, das Workspace-Speicherkontingent und `max_file_size_gb` des Workspaces. REST-Uploads wenden keine Dateigrößengrenze auf Rollenebene an.
- Der API-Schlüssel muss den gewählten Workspace erreichen. Die Mitgliedsrolle muss für REST-Uploads `upload_files` und `access_upload` erlauben.
- Berechnen Sie einen SHA-256-Hash mit 64 Hexzeichen in Kleinschreibung, wenn durchgehend identische Bytes nötig sind.
- `Content-Length` ist eine Eingangsprüfung, kein Beleg der gespeicherten Größe. Die endgültige Antwort nennt tatsächlich empfangene Bytes.

## Schritte

1. Messen Sie die Quelle vor der Übertragung. Nutzen Sie bis einschließlich 50 MiB Einzelupload. Initialisieren Sie darüber einen fortsetzbaren Upload.
2. Senden Sie beim Einzelupload `Content-Length` nur aus Ziffern. Fehlende oder ungültige Länge liefert 411. Über 50 MiB kommt 413 mit `Files over 50 MB use /api/upload/init and the resumable upload`.
3. Ergänzen Sie, falls verfügbar, `X-Dosya-Sha256: digest`. Abweichung liefert 400 mit `hash_mismatch` und erwartetem sowie empfangenem Wert.
4. Senden Sie den Inhalt und behalten Sie Status und JSON-Fehler. Überschreitet der gemessene Inhalt den erlaubten Puffer, kann 413 mit `upload_declared_size_mismatch` kommen.
5. Beachten Sie Richtlinienablehnungen wörtlich: `This API key does not permit files larger than N bytes (max_file_size_bytes)`, `File exceeds the X GB size limit for this workspace` oder die Speicherkontingentantwort.
6. Lesen Sie bei Erfolg tatsächliche gespeicherte Größe und Datei-ID aus der Antwort. Rufen Sie dann Metadaten ab. Lehnen Sie Erfolg nicht allein wegen weniger empfangener als angegebener Bytes ab. Entscheiden Sie anhand von Messwert und Hash.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zur Dateigrößenprüfung beim API-Upload." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die API- und SDK-Einstiege aus „Dateigröße beim API-Upload prüfen“. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Zulässiger Inhalt erzeugt eine Dateiantwort mit einer gemessenen Größe, die zu den Metadaten passt. Eine optionale SHA-256-Prüfung bestätigt die Byteintegrität. Zu große, unerlaubte oder beschädigte Eingaben scheitern, bevor sie als verlässliches Ergebnis gelten.

## Fehlerbehebung

**Der Server liefert 411.** Geben Sie die echte dezimale Bytelänge an. Stückweise Übertragung beim Einzelupload ersetzt diese Pflicht nicht.

**Datei über 50 MiB.** Nutzen Sie `/api/upload/init`, Teile von 10 MiB und die Abschlussroute.

**Angegebene und gespeicherte Größe weichen ab.** Die Antwort ist maßgeblich. Vergleichen Sie den Hash und prüfen Sie vor dem Fortfahren die erzeugende Quelle.

## Weitere Anleitungen

- [Über die API hochladen](/developers/api-upload-file)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)
