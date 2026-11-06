---
{
  "articleId": "hc-s3-upload-object",
  "locale": "de",
  "revision": 1,
  "title": "Ein Objekt mit einem S3-Client hochladen",
  "summary": "Laden Sie ein kleines Objekt über den dosya-S3-Endpunkt hoch. Ordnen Sie den ETag ein und prüfen Sie Objektschlüssel, Bytegröße und Verhalten beim Überschreiben sicher.",
  "category": "integrations",
  "articleSlug": "s3-upload-object",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/router.ts, apps/api/src/pages/s3/[...path].ts, apps/web/src/lib/integrations.ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 Objekt hochladen",
    "S3-kompatible Clients und Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "78eb80c48891645d791a7c01de72b9efd82ce3e2ba7fa469a68fa014e2f51ab8"
}
---
Ein dosya-S3-`PutObject` schreibt in den Bucket `{workspace-id}` unter dem eingestellten Objektschlüssel. Fehlende Präfixsegmente werden zu Ordnern, wenn die Mitgliedsrolle die Ordnererstellung erlaubt. Ein Upload unter einem bestehenden Datei-Objektschlüssel erstellt eine neue dosya-Version.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" alt="S3: Notieren Sie Testdateigröße und Objektschlüssel und wählen Sie ein sicheres, überschreibbares Ziel. Laden Sie einmal mit der Workspace-ID als Bucket hoch und geben Sie keine Geheimnisse in den Shellverlauf ein. Verlangen Sie HTTP 200 von PutObject und bewahren Sie den ETag auf. Fragen Sie dasselbe Objekt mit HEAD ab und vergleichen Sie Größe und ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3: Vier Schritte: Testdateigröße und Objektschlüssel notieren, ein sicher überschreibbares Ziel wählen. Einmal hochladen, ohne Geheimnisse im Shellverlauf, mit Workspace-ID als Bucket. HTTP 200 von PutObject verlangen, ETag als Beleg behalten. Dasselbe Objekt mit HEAD abfragen und gespeicherte Größe und ETag vergleichen. <a class="workflow-map-full" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Nutzen Sie `https://api.dosya.dev/s3`, die Region `us-east-1`, pfadbasierte Adressierung und S3-Zugangsdaten mit Upload- oder Vollzugriff. Die Mitgliedsrolle muss S3 und Uploads erlauben.

Beginnen Sie mit einem entbehrlichen Objekt unter 50 MB. Normale Anfragen brauchen gültiges `Content-Length`. Alternativ können Clients unterstütztes AWS-Chunked-Framing nutzen. Workspace-Endungsregeln, Grenzen pro Datei, Zugangsdaten- und Rollengrenzen, Kontingent, ausgeblendete Pfade und Ordnersperren gelten weiter.

## Schritte

1. Erstellen Sie eine kleine lokale Testdatei. Notieren Sie genaue Bytezahl und Ziel-Objektschlüssel mit Groß-/Kleinschreibung und jedem Präfixsegment.
2. Prüfen Sie Workspace-ID als Bucket und Lage des Objektschlüssels innerhalb eines zugewiesenen Ordnerankers.
3. Laden Sie einmal mit `put`, `cp` oder `PutObject` des Clients hoch. Halten Sie Zugangsdaten aus dem Befehlsverlauf heraus.
4. Verlangen Sie HTTP `200`. Sichern Sie den zurückgegebenen `ETag`. Ein Prüfsummenheader wird erst nach dosyas Prüfung zurückgegeben.
5. Fragen Sie denselben Objektschlüssel mit `HEAD` oder einer erlaubten Liste ab. Vergleichen Sie gemeldete Größe und gespeicherten ETag mit dem Uploadergebnis.
6. Öffnen Sie das Ziel in dosya und prüfen Sie, dass eine Datei existiert. Laden Sie denselben Objektschlüssel bewusst erneut hoch, muss die Versionsnummer steigen.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referenz zum Hochladen eines Objekts mit einem S3-Client: dosya-S3-Übersicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Hochladen eines Objekts mit einem S3-Client: dosya-S3-Übersicht. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Objekt ist einmal unter dem gewünschten Objektschlüssel mit den erwarteten Bytes gespeichert. Neue verschachtelte Präfixe werden nur dann als Ordner angelegt, wenn der Zugriff dies erlaubt. Überschreiben erhält die Historie als neue Dateiversion statt einer zweiten gleichnamigen Zeile.

Genaue Ablehnungen zeigen die Zugriffshürde: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Creating folders is not allowed**, **Destination folder is locked**, **Object is locked**, **QuotaExceeded** oder **EntityTooLarge**. Beheben Sie die jeweilige Ursache vor einer Wiederholung.

## Weitere Anleitungen

- [Einen S3-Client verbinden](/integrations/s3-connect)
- [S3-Berechtigungen beschränken](/developers/s3-permissions)
