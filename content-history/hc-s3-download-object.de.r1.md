---
{
  "articleId": "hc-s3-download-object",
  "locale": "de",
  "revision": 1,
  "title": "Ein Objekt mit einem S3-Client herunterladen",
  "summary": "Laden Sie ein dosya-Objekt über das S3-Gateway mit AWS CLI herunter. Nutzen Sie den dokumentierten Endpunkt, die Region, den Workspace-Bucket und Leseberechtigungen.",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts und S3-Pfad-/Ankertests quellengeprüft. Kein Produktionsobjekt heruntergeladen. Die begrenzte Quellkorrektur wurde am 2026-10-22 anhand der AWS-CLI-Konfigurationsreferenz (https://docs.aws.amazon.com/cli/latest/reference/configure/), der S3-Konfigurationsreferenz (https://docs.aws.amazon.com/cli/latest/topic/s3-config.html) und der Anleitung zum eigenen Profil in apps/help/src/content/articles/s3-aws-cli-connect.md geprüft: geheime Befehlsargumente und Schreibzugriffe auf das Standardprofil durch interaktive Einrichtung eines benannten Profils, profilgebundene Pfadadressierung und ausdrückliche Profilauswahl bei jedem entfernten Befehl ersetzt. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Zugangsdaten eingegeben und keine entfernte Anfrage ausgeführt.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 Objekt herunterladen",
    "Cloud-Speicher-Download mit AWS CLI",
    "dosya-S3-Endpunkt",
    "S3-Zugangsdaten mit Lesezugriff"
  ],
  "sourceRevision": 6,
  "sourceHash": "321e5d15247163ff15fb636625c038fa5e4b1a1b788a83f6a724261da0f34c0a"
}
---
Jeder dosya-Workspace ist als S3-kompatibler Bucket erreichbar. Der Endpunkt ist `https://api.dosya.dev/s3`, die Signaturregion `us-east-1`. Der Bucket-Name ist die Workspace-ID unter **Integrationen → S3**.

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="AWS-CLI-Schritte zum Objektdownload mit dosya-S3-Endpunkt, Region us-east-1, Workspace-ID als Bucket, Objektschlüssel und lokalem Ausgabepfad." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bestimmen Sie Workspace-Bucket und relativen Objektschlüssel. Prüfen Sie die Länge und kopieren Sie die Bytes an einen bewusst gewählten lokalen Pfad. <a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugangsdaten und Berechtigungen vorbereiten

Ihre Workspace-Rolle muss **S3-Gateway**, Dateizugriff und Downloads erlauben. Bei gesperrtem S3 zeigt die Einrichtungsseite **Das S3-Gateway ist für Ihre Rolle nicht verfügbar.**. Ein Inhaber oder Admin muss die Rolle ändern.

Erstellen Sie unter **Profil → API-Schlüssel** einen API-Schlüssel mit **Nur lesbar**. Beschränken Sie die Protokolle auf **S3-Gateway**, wenn er nur Downloads dient. Ergänzen Sie dessen S3-Zugangsdaten. dosya zeigt den geheimen Zugriffsschlüssel einmal. Kopieren Sie ihn bei Erstellung in eine sichere Zugangsdatenablage.

Eine Workspace-Bindung kann auf den erwarteten Bucket begrenzen. Ein Ordneranker ist ebenfalls möglich. Der Ordner bildet in der S3-Ansicht den Stamm `/`. Objektschlüssel sind ankerrelativ. Pfade darüber oder daneben sind unerreichbar.

Wählen Sie ein neues eigenes AWS-CLI-Profil für diesen Download. Prüfen Sie zuerst `aws configure list-profiles`. Gibt es `dosya-download-test` bereits, nutzen Sie in allen folgenden Befehlen durchgehend einen anderen unbenutzten Namen.

Geben Sie die angezeigte S3-Zugriffsschlüssel-ID und das Geheimnis interaktiv ein:

```sh
aws configure --profile dosya-download-test
```

Geben Sie an den Eingabeaufforderungen S3-Zugriffsschlüssel-ID, Geheimnis, `us-east-1` und `json` ein. Nutzen Sie weder geheime Befehlsargumente noch aufgezeichnete Terminalsitzungen. Die Eingabe vermeidet den Shell-Befehlsverlauf, garantiert aber keine maskierten Zugangsdaten. AWS CLI speichert sie standardmäßig in `~/.aws/credentials`, Einstellungen in `~/.aws/config`. Das sind lokale Dateien, kein verschlüsselter Passworttresor. Halten Sie sie privat und aus geteilten Mitschriften oder Repositories heraus.

Setzen Sie pfadbasierte Adressierung nur für dieses Profil:

```sh
aws configure set s3.addressing_style path --profile dosya-download-test
```

Behalten Sie `--profile dosya-download-test` bei jedem entfernten Befehl bei. So nutzt oder ändert diese Anleitung das Standardprofil nicht.

## Schritte

1. Kopieren Sie die Workspace-ID aus **Integrationen → S3**. Bestimmen Sie den genauen Objektschlüssel mit einer eng begrenzten Präfixliste:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. Prüfen Sie `ContentLength` des S3-Objekts, ohne Inhalt herunterzuladen:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. Wählen Sie einen neuen lokalen Dateinamen oder sichern Sie den bisherigen Zielpfad. `aws s3 cp` kann das im Befehl genannte lokale Ziel ersetzen.
4. Laden Sie das Objekt herunter:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3 cp 's3://WORKSPACE_ID/path/to/object.bin' './object.bin'
   ```

5. Vergleichen Sie die lokale Bytezahl mit `ContentLength` aus `head-object`. Wenn eine unabhängig vertrauenswürdige Prüfsumme der Quelle vorliegt, berechnen Sie diese lokal mit demselben Algorithmus und vergleichen Sie beide Werte. Nicht jeder S3-ETag ist ein übertragbarer Inhaltshash.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="dosya-S3-Integrationsseite mit Zugangsdaten-Erstellung, Gateway-Endpunkt, Region us-east-1 und Bucket-ID des aktiven Workspace." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die S3-Integration liefert die drei Verbindungskonstanten für AWS CLI: Endpunkt, Signaturregion und Workspace-ID als Bucket. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehlerbehebung

- `AccessDenied: API key scope 'upload' cannot download files` bedeutet reinen Upload-Zugriff. Erstellen Sie stattdessen einen API-Schlüssel mit Lese- oder Vollzugriff.
- `AccessDenied: Access denied` bedeutet fehlenden allgemeinen Dateizugriff der Rolle. `AccessDenied: Download not allowed` betrifft die separate Download-Berechtigung.
- `NoSuchBucket` weist meist auf falsche Workspace-ID, andere API-Schlüssel-Bindung oder verlorene Mitgliedschaft hin.
- `NoSuchKey` bedeutet, dass der relative Pfad keine sichtbare vorhandene Datei erreicht. Ausgeblendete Inhalte gelten ebenfalls als fehlend. Bei Ordneranker entfallen alle Pfadsegmente darüber.
- `AccessDenied: Object is locked` bedeutet eine vollständige Sperre der Datei oder eines übergeordneten Ordners. Persönliches Entsperren in der Web-App erlaubt keine S3-Downloadanfrage.
- Prüfen Sie bei `SignatureDoesNotMatch` das Zugangsdatenpaar, den Endpunkt und die Signaturregion `us-east-1`. Das Geheimnis allein lässt sich nicht neu erzeugen. Es erscheint nur einmal. Erstellen Sie bei Verlust ein neues S3-Paar.
- Ein unerfüllbarer Bytebereich liefert HTTP `416` mit `Content-Range: bytes */SIZE`. Prüfen Sie die aktuelle Objektgröße und wiederholen Sie ohne veraltete Bereichsangabe.

Der Download liest dosya nur. Er entfernt, verschiebt oder ändert das Cloud-Objekt nicht. Wenn Sie einen vorhandenen lokalen Ausgabepfad überschreiben, betrifft das nur die lokale Datei. Ohne eine weitere lokale Kopie lässt sich das über dosya nicht rückgängig machen.

## Erwartetes Ergebnis

AWS CLI endet erfolgreich. Die lokale Dateigröße stimmt mit `ContentLength` aus S3 überein. Eine unabhängig bekannte Prüfsumme stimmt ebenfalls überein, sofern vorhanden. Das Quellobjekt bleibt unter demselben dosya-Workspace-Pfad unverändert.

## Weitere Anleitungen

- [Einen S3-Client verbinden](/integrations/s3-connect)
- [S3-Berechtigungen beschränken](/developers/s3-permissions)
