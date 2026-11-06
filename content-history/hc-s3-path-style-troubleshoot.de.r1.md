---
{
  "articleId": "hc-s3-path-style-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "S3-Endpunkt und pfadbasierte Adressierung prüfen",
  "summary": "Behalten Sie die Workspace-ID im Anfragepfad unter /s3. Korrigieren Sie Virtual-Host-Voreinstellungen und testen Sie sicher mit zulässigen S3-Zugangsdaten erneut.",
  "category": "integrations",
  "articleSlug": "s3-path-style-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, packages/prod-smoke/src/rclone-config.ts, packages/prod-smoke/src/lanes/s3.ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 pfadbasierte Adressierung prüfen",
    "S3-kompatible Clients und Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "0f5fc57a45d5cb7fdece13aacdc83a241fd2eb9fbcc8fba8587c5df5cf605164"
}
---
dosya ist unter `https://api.dosya.dev/s3` erreichbar. Clients müssen den Workspace-Bucket im URL-Pfad belassen. Virtual-Host-Adressierung ändert den Host und lässt das von der Gateway-Route erwartete Bucket-Segment weg.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" alt="Vier Schritte: /s3 und Workspace-ID im Anfragepfad beibehalten. AWS-Endpunkt oder bloßen API-Endpunkt durch https://api.dosya.dev/s3 ersetzen. Pfadbasierte Adressierung aktivieren, damit der Bucket im Pfad bleibt. Eine direkte Liste erneut anfordern und genauen S3-Status samt Fehlercode sichern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: /s3 und Workspace-ID im Pfad prüfen und erhalten. Ersetzen Sie den AWS-Endpunkt oder den bloßen API-Endpunkt durch https://api.dosya.dev/s3. Pfadbasierte Adressierung aktivieren, damit der Bucket im Pfad bleibt. Eine direkte Liste erneut anfordern und genauen S3-Status samt Fehlercode sichern. <a class="workflow-map-full" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Halten Sie den geheimen S3-Zugriffsschlüssel aus Screenshots und Protokollen heraus. Prüfen Sie vor Änderungen an Netzwerkeinstellungen, ob der zugehörige API-Schlüssel S3 erlaubt und gültig ist.

Die veröffentlichte funktionierende Einrichtung für das S3-Backend von rclone nutzt `provider = Other`, `endpoint = https://api.dosya.dev/s3`, `force_path_style = true` und `region = us-east-1`. Die getestete Umschaltschwelle für große Uploads ist `64Mi`.

## Schritte

1. Prüfen Sie die URL der gescheiterten Anfrage. Sie muss `/s3/{workspace-id}/{object-key}` auf dem Host `api.dosya.dev` verwenden.
2. Ersetzen Sie AWS-Standardendpunkte oder den bloßen Wert `https://api.dosya.dev` durch `https://api.dosya.dev/s3`.
3. Aktivieren Sie pfadbasierte Adressierung im Client, je nach Werkzeug `forcePathStyle`, `s3ForcePathStyle` oder `force_path_style`.
4. Setzen Sie die Region auf `us-east-1` und den Bucket auf die genaue dosya-Workspace-ID.
5. Wiederholen Sie eine Bucket-`HEAD`-Anfrage oder direkte Liste. Liefert nur rclone **SignatureDoesNotMatch**, setzen Sie `sign_accept_encoding = false`. So wird ein vorgelagert umgeschriebener Header nicht signiert.
6. Prüfen Sie, ob die erfolgreiche Anfrage den gewünschten Bucket erreicht. Führen Sie dann eine Objektaktion im erlaubten Umfang aus und prüfen Sie ihren genauen Objektschlüssel.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referenz zur Prüfung von S3-Endpunkt und pfadbasierter Adressierung: dosya-S3-Übersicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Prüfung von S3-Endpunkt und pfadbasierter Adressierung: dosya-S3-Übersicht. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client sendet und signiert den tatsächlichen Gateway-Pfad. dosya liest den Workspace als Bucket. Die Anfrage erreicht die S3-Routen statt einer anderen API-Route oder eines virtuellen Hosts.

Unterscheiden Sie bei weiter gescheiterter Authentifizierung **InvalidAccessKeyId** von **SignatureDoesNotMatch**. Ersteres erfordert eine aktuelle Zugriffsschlüssel-ID, Letzteres die Prüfung von geheimem Zugriffsschlüssel, Basispfad, signierten Headern, Uhrzeit und kanonischer Clientdarstellung.

## Weitere Anleitungen

- [Einen S3-Client verbinden](/integrations/s3-connect)
- [S3-Berechtigungen beschränken](/developers/s3-permissions)
