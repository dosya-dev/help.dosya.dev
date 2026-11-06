---
{
  "articleId": "hc-s3-verify-large-transfer",
  "locale": "de",
  "revision": 1,
  "title": "Eine große S3-Übertragung sicher prüfen",
  "summary": "Nutzen Sie Multipart-Uploads für große Objekte und beachten Sie Teil- und Zugangsdatenlimits. Schließen Sie den Upload ab oder brechen Sie ihn ab. Prüfen Sie Größe und ETag.",
  "category": "integrations",
  "articleSlug": "s3-verify-large-transfer",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/api/src/lib/s3/operations/create-multipart.ts, apps/api/src/lib/s3/operations/upload-part.ts, apps/api/src/lib/s3/operations/complete-multipart.ts, packages/prod-smoke/src/rclone-config.ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten. Die begrenzte Einheitenkorrektur wurde am 2026-10-22 anhand von apps/api/src/lib/s3/operations/upload-part.ts geprüft: MAX_BUFFERED_PART_BYTES ist 50 * 1024 * 1024 Bytes, die Puffergrenze also 50 MiB. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Fernübertragung ausgeführt.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "Große S3 Übertragung prüfen",
    "S3-kompatible Clients und Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "663890d6711cc8e34f60ab9dc88369275ba9f5ed16db97a3a78a3fd465722d8c"
}
---
Nutzen Sie für große S3-Objekte Multipart-Uploads. Die getestete dosya-Einrichtung für rclone schaltet bei `64Mi` um. Das Gateway erlaubt Teilnummern von 1 bis 10.000 und höchstens 5 GiB pro Teil.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" alt="S3: Vier Schritte: Setzen Sie die rclone-Multipart-Schwelle auf 64Mi und erzwingen Sie den getesteten Übertragungsweg. Verwenden Sie Teilnummern von 1 bis 10.000 und Teile bis höchstens 5 GiB. Schließen Sie erst mit allen Teil-ETags ab. Brechen Sie andernfalls ab. Fragen Sie das fertige Objekt mit HEAD ab und vergleichen Sie Quellbytezahl und ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3: Vier Schritte: rclone-Multipart-Schwelle auf 64Mi setzen und den getesteten Weg erzwingen. Teilnummern auf 1–10.000 und Teilgrößen auf höchstens 5 GiB begrenzen. Erst mit allen Teil-ETags abschließen, sonst abbrechen. Das fertige Objekt mit HEAD abfragen und Quellbytezahl sowie ETag prüfen. <a class="workflow-map-full" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Notieren Sie Quellbytezahl, Ziel-Bucket, Objektschlüssel und Multipart-Einstellungen des Clients. Halten Sie bis zum Abschluss genügend Speicher frei. Größenlimits der Zugangsdaten und Rolle werden geprüft, sobald das Gateway die gesamte Multipart-Größe kennt.

Das Gateway puffert Teile bis 50 MiB und versucht fehlgeschlagene Speicherschreibvorgänge erneut. Größere Teile werden direkt gestreamt. Ihr bereits gelesener Inhalt lässt sich innerhalb derselben Anfrage nicht erneut senden. Der Client muss die gescheiterte Teilnummer wiederholen. Brechen Sie unfertige Multipart-Uploads ausdrücklich ab, um gespeicherte Teile und den Parallelitätsslot freizugeben.

## Schritte

1. Setzen Sie die Multipart-Schwelle unter die Transportobergrenze einer Einzelanfrage des Clients. Nutzen Sie für rclone den veröffentlichten Wert `upload_cutoff = 64Mi`.
2. Starten Sie den Upload im Bucket mit der genauen Workspace-ID und verwenden Sie einen ankerrelativen Objektschlüssel. Notieren Sie die Upload-ID, ohne Zugangsdaten offenzulegen.
3. Prüfen Sie erfolgreiche Teilantworten und deren ETags. Teilnummern müssen zwischen 1 und 10.000 liegen. Jede angegebene Teilgröße darf höchstens 5 GiB betragen.
4. Senden Sie einen fehlgeschlagenen Teil unter derselben Teilnummer erneut. Wenn Sie die Übertragung aufgeben, brechen Sie sie mit AbortMultipartUpload ab, statt sie unvollständig zu lassen.
5. Schließen Sie den Upload mit CompleteMultipartUpload ab und prüfen Sie, ob die Antwort erfolgreich ist. Dabei werden Zugriffsumfang, Rolle, Kontingent, Sicherungssperre und Gesamtgrößenlimits erneut geprüft.
6. Vergleichen Sie per `HEAD` die gespeicherte `Content-Length` mit der Quellbytezahl. Notieren Sie den Multipart-ETag. Wenn eine gründlichere Prüfung erforderlich ist, laden Sie Inhalte herunter oder prüfen Sie Stichproben.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referenz zur sicheren Prüfung einer großen S3-Übertragung: dosya-S3-Übersicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur sicheren Prüfung einer großen S3-Übertragung: dosya-S3-Übersicht. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine vollständige dosya-Datei erscheint unter dem gewünschten Objektschlüssel mit der Quellbytezahl. Der Multipart-ETag bestätigt die Zusammensetzung im erwarteten Mehrteilformat. Er ist keine MD5-Prüfsumme der ganzen Datei.

Bei **QuotaExceeded**, **EntityTooLarge**, einer Sperrablehnung oder **NoSuchUpload** beim Abschluss dürfen Sie nicht von einer gespeicherten Datei ausgehen. Beheben Sie die Ursache, brechen Sie einen noch aktiven Upload ab und beginnen Sie eine neue Multipart-Sitzung. Der aktuelle Abschlussweg prüft Dateigrößenlimits von Zugangsdaten und Rolle sowie das Kontingent. Er wendet die Workspace-Einstellung `max_file_size_gb` nicht an.

## Weitere Anleitungen

- [Mit S3-kompatiblen Werkzeugen verbinden](/integrations/s3-connect)
- [S3-Zugriff prüfen](/troubleshooting/s3)
