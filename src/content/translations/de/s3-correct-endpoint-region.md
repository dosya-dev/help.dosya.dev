---
{
  "articleId": "hc-s3-correct-endpoint-region",
  "locale": "de",
  "revision": 1,
  "title": "Falschen S3-Endpunkt oder falsche Signaturregion korrigieren",
  "summary": "Korrigieren Sie S3-Basispfad, pfadbasierte Adressierung, Workspace-Bucket und Signaturdaten. us-east-1 ist die veröffentlichte und getestete Client-Voreinstellung.",
  "category": "integrations",
  "articleSlug": "s3-correct-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, packages/prod-smoke/src/lanes/s3.ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 Endpunkt oder Region korrigieren",
    "S3-kompatible Clients und Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "909e6bdd86b59a7acf99eb0ca92ae73b7fc47305d0ddbbecd73c307b9fc8ab5f"
}
---
Das S3-Gateway liegt unterhalb des dosya-API-Hosts. Die veröffentlichte Einrichtung nutzt `https://api.dosya.dev/s3`, die Region `us-east-1`, pfadbasierte Adressierung und die Workspace-ID als Bucket-Namen, etwa `wks_…`. Die Region füllt ein Pflichtfeld des Clients. Das Gateway erzwingt keine feste Signaturregion.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" alt="S3: Vier Schritte: https://api.dosya.dev/s3 mit dem Basispfad /s3 verwenden. Den veröffentlichten Wert us-east-1 nutzen, eine andere durchgehend gleich signierte Region wird ebenfalls akzeptiert. Pfadbasierte Adressierung mit /s3/{workspace-id}/{key} aktivieren. Ein erlaubtes Präfix auflisten und die Objektschlüssel prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Endpunkt https://api.dosya.dev/s3, mit Basispfad /s3 verwenden. us-east-1 nutzen, auch eine andere durchgehend gleich signierte Region wird akzeptiert. Pfadbasierte Adressierung mit /s3/{workspace-id}/{key} aktivieren. Ein erlaubtes Präfix auflisten und Objektschlüssel prüfen. <a class="workflow-map-full" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Verwenden Sie S3-Zugangsdaten, deren zugehöriger API-Schlüssel **S3-Gateway** erlaubt. Die Person muss weiterhin Mitglied des Bucket-Workspace sein und eine Rolle mit S3-Zugriff haben. Zum Auflisten von Objekten ist zusätzlich Dateizugriff nötig.

Die Signaturregion ist eine Protokolleinstellung, kein physischer Speicherort der hochgeladenen Bytes. dosya speichert neue Objekte in der eingestellten Workspace-Region. Clientanleitung und Kompatibilitätsantwort nennen `us-east-1`. Die Signaturprüfung leitet den Signaturschlüssel aus Region und Dienst im Zugangsdaten-Geltungsbereich jeder Anfrage ab.

## Schritte

1. Öffnen Sie das Clientprofil, ohne den geheimen Zugriffsschlüssel offenzulegen. Vergleichen Sie den Endpunkt Zeichen für Zeichen mit `https://api.dosya.dev/s3`.
2. Nutzen Sie `us-east-1` für die veröffentlichte, in Produktion getestete Einrichtung. Eine andere Region ist für sich kein Fehler, wenn der Client sie im Zugangsdaten-Geltungsbereich und im Signaturschlüssel durchgehend gleich verwendet.
3. Aktivieren Sie pfadbasierte Adressierung. Die Anfrage muss `/s3/{workspace-id}/{key}` statt einer Workspace-Subdomain verwenden.
4. Verwenden Sie die genaue von dosya gelieferte Workspace-ID als Bucket, weder Anzeigename noch Kurzname oder Ordnername.
5. Testen Sie mit einer eng begrenzten Stammliste oder einer `HEAD`-Anfrage. Prüfen Sie bei **SignatureDoesNotMatch** geheimen Zugriffsschlüssel, kanonischen Pfad, Abfrage, signierte Header, Inhaltshash, Datum, Region und Dienst zusammen. Eine geänderte Region behebt keinen anderen Signaturfehler.
6. Listen Sie nach Erfolg ein erlaubtes Testpräfix auf. Prüfen Sie die Objektschlüssel vor Rückkehr zum normalen Clientbetrieb.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referenz zu S3-Endpunkt und Region: dosya-Übersicht zum S3-kompatiblen Zugriff." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu S3-Endpunkt und Region: dosya-Übersicht zum S3-kompatiblen Zugriff. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client signiert den tatsächlichen Anfragepfad `/s3` und erreicht den gewünschten Workspace-Bucket. Eine gültige Liste enthält nur durch API-Schlüssel, Mitgliedsrolle und optionalen Ordneranker erlaubte Workspaces und Objekte.

**InvalidAccessKeyId** weist auf eine unbekannte oder widerrufene S3-Zugriffsschlüssel-ID hin. **SignatureDoesNotMatch** bedeutet unterschiedliche kanonische Anfragen oder Signaturschlüssel bei Client und Gateway. Das beweist nicht, dass eine andere Region als `us-east-1` die Ursache ist. **NoSuchBucket** bedeutet eine falsche oder für diese Person nicht verfügbare Workspace-ID.

## Weitere Anleitungen

- [Mit S3-kompatiblen Werkzeugen verbinden](/integrations/s3-connect)
- [S3-Zugriff prüfen](/troubleshooting/s3)
