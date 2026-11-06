---
{
  "articleId": "hc-s3-endpoint-region",
  "locale": "de",
  "revision": 1,
  "title": "Endpunkt und Region in einem S3-Client festlegen",
  "summary": "Richten Sie einen S3-Client mit dem genauen dosya-Endpunkt, us-east-1 als Signaturregion, pfadbasierter Adressierung, Workspace-Bucket und einmaligen Zugangsdaten ein.",
  "category": "integrations",
  "articleSlug": "s3-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/web/src/lib/integrations.ts, packages/prod-smoke/src/lanes/s3.ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "S3 Endpunkt und Region",
    "Protokoll-Clients einrichten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1f555a6fd12f833865536ea57845157e74b37346d92811015404c374c095045"
}
---
Erstellen Sie S3-Zugangsdaten aus einem bestehenden dosya-API-Schlüssel. Übernehmen Sie die genauen Gateway-Werte aus dem veröffentlichten Dialog. Nach dem Schließen lässt sich der geheime S3-Zugriffsschlüssel nicht mehr abrufen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" alt="Vier Schritte: S3 in den API-Schlüssel-Einstellungen aktivieren und S3-Gateway zulassen. Zugriffsschlüssel-ID und einmalig sichtbaren geheimen Zugriffsschlüssel vor dem Schließen sichern. /s3, us-east-1 und pfadbasierte Adressierung einrichten. Ein erlaubtes Präfix auflisten, mit passendem API-Zugriff und passender Mitgliedsrolle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: S3 in den API-Schlüssel-Einstellungen aktivieren und S3-Gateway zulassen. Zugriffsschlüssel-ID und einmalig sichtbaren geheimen Zugriffsschlüssel vor dem Schließen sichern. /s3, us-east-1 und pfadbasierte Adressierung einrichten. Ein erlaubtes Präfix auflisten, mit passendem API-Zugriff und passender Mitgliedsrolle. <a class="workflow-map-full" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Verwenden Sie unter **Profil → API-Schlüssel** einen API-Schlüssel ohne Protokollbeschränkung oder mit ausdrücklich erlaubtem **S3-Gateway**. Bei Workspace-Bindung sind aktuelle Mitgliedschaft und eine Rolle mit S3-Zugriff nötig. Abgelaufene API-Schlüssel lassen sich nicht aktivieren.

Wählen Sie je nach Aufgabe **Nur lesbar**, **Nur Upload** oder **Vollzugriff**. Begrenzen Sie den Zugriff möglichst auf einen Workspace oder Ordner. Ein Ordneranker wird zum sichtbaren S3-Stammordner dieser Zugangsdaten.

## Schritte

1. Klappen Sie die gewünschte API-Schlüsselzeile auf und wählen Sie im S3-Abschnitt **Aktivieren**. Erstellen Sie bei Bedarf einen API-Schlüssel mit **S3-Gateway** unter den Protokollbeschränkungen.
2. Kopieren Sie in **S3-Zugangsdaten** die Werte für **Zugriffsschlüssel-ID** und **Geheimer Zugriffsschlüssel** vor dem Schließen in ein geschütztes Clientprofil.
3. Setzen Sie **Endpunkt** genau wie angezeigt auf `https://api.dosya.dev/s3` und **Region** auf `us-east-1`.
4. Aktivieren Sie pfadbasierte Adressierung. Verwenden Sie die genaue Workspace-ID als Bucket-Namen.
5. Listen Sie Buckets oder ein Präfix ohne Datenänderung auf, soweit API-Schlüssel und Rolle dies erlauben. Mit reinem Upload-Zugriff lassen sich bestehende Dateien nicht auflisten.
6. Prüfen Sie den erwarteten Workspace und einen bekannten erlaubten Objektschlüssel im Ergebnis. Entfernen Sie Zugangsdaten danach aus Terminalverlauf und temporären Dateien.

## Erwartetes Ergebnis

Der Client erreicht dosya über AWS Signature V4 unter `/s3/{workspace-id}/…`. Die Zugriffsschlüssel-ID bleibt in der API-Schlüsselzeile sichtbar. Beim erneuten Öffnen von **S3-Zugangsdaten** sehen Sie, dass der geheime Zugriffsschlüssel nicht abrufbar ist. Ein Austausch erfordert einen neuen API-Schlüssel.

Fehlt **Aktivieren**, prüfen Sie Protokollbeschränkung und Gültigkeit. Der Server verweigert S3-Zugangsdaten bei ausgeschlossenem S3, abgelaufenem API-Schlüssel, verlorener Workspace-Mitgliedschaft oder einer Rolle ohne S3-Zugriff.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [Protokollzugriff beschränken](/developers/api-key-protocols)
