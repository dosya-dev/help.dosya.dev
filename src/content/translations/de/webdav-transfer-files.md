---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "de",
  "revision": 2,
  "title": "Dateien über WebDAV hoch- und herunterladen",
  "summary": "Dateien über dosya WebDAV hoch- und herunterladen, Größen oder Prüfsummen prüfen und Berechtigungsumfänge, Multipart-Verarbeitung, Versionen und Übertragungsfehler verstehen.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-10-14 lokal anhand des Quellcodes geprüft: apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts und apps/api/src/pages/webdav/[...path].ts. Es wurde keine Dateiübertragung in der Produktivumgebung durchgeführt.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV Dateien übertragen",
    "WebDAV-Vorgänge auf dem Netzlaufwerk",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "6171c039e859d361fba4c8e3a7357382847ada99bf9485096bc69758d0f66d41"
}
---
Mit WebDAV-PUT laden Sie Dateien in die echte Ordnerstruktur unter **All** oder in den gebundenen Stammordner hoch. Mit GET laden Sie aus echten Pfaden und aus den flachen intelligenten Ansichten herunter. **Read only** erlaubt Downloads, aber keine Uploads. **Nur Upload** erlaubt Uploads, aber keine Downloads. Ein Client, der in beide Richtungen prüfen muss, braucht **Vollzugriff** und die passenden Workspace-Berechtigungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Vier Schritte: beschreibbaren echten Ordner wählen, ein PUT abschließen, Namen, Größe und Prüfsumme vergleichen und bekannte Bytes unter neuem lokalem Namen herunterladen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: beschreibbaren echten Ordner wählen, ein PUT abschließen, Namen, Größe und Prüfsumme vergleichen und bekannte Bytes unter neuem lokalem Namen herunterladen. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Jeder WebDAV-Upload sendet die ganze Datei in einer einzigen Anfrage, und diese darf höchstens etwa 100 MB groß sein. Eine größere Datei wird mit 413 abgelehnt, bevor sie Ihren Workspace erreicht. Für größere Dateien nutzen Sie die Web-App, den [S3-Endpunkt](/integrations/s3-connect) mit Multipart-Uploads oder [rclone über S3](/integrations/rclone). dosya verlangt `Content-Length` bei Uploads und prüft vor dem Speichern die tatsächliche Byteanzahl. Workspace-Richtlinien zu Endung und Größe, Speicherkontingent, Dateigrößenlimits von API-Schlüssel oder Rolle und Parallelitätsgrenzen können den Upload vor oder während der Übertragung ablehnen.

## Schritte

1. Mounten Sie den benannten Workspace-Endpunkt mit der E-Mail-Adresse des Schlüsselinhabers und dem API-Schlüssel und öffnen Sie **All** oder den gebundenen Stamm. Wählen Sie ein beschreibbares Ziel und eine eindeutig benannte lokale Testdatei.
2. Prüfen Sie, ob API-Schlüssel und Rolle hochladen dürfen, sowie den verbleibenden Speicher und eine eventuelle maximale Dateigröße. Laden Sie die Testdatei hoch und warten Sie, bis der Client die endgültige PUT-Antwort erhält.
3. Aktualisieren Sie das Ziel und vergleichen Sie Name und Größe in dosya unter Dateien. Sendet der Client `OC-Checksum` mit SHA-256/MD5 oder `Content-MD5`, lehnt dosya eine Abweichung mit **Checksum mismatch: the bytes received do not match the digest the client declared** ab.
4. Wählen Sie eine bekannte Remote-Datei, die die Rolle herunterladen darf, speichern Sie sie unter einem neuen lokalen Namen und warten Sie auf den Abschluss. dosya unterstützt jeweils einen Bytebereich und liefert 206 bei einem gültigen Bereichsdownload.
5. Vergleichen Sie die Downloadgröße und vergleichen Sie eine lokal berechnete Prüfsumme mit der vertrauenswürdigen Quelle oder der hochgeladenen Testdatei. Ein angezeigtes Änderungsdatum allein belegt keinen identischen Inhalt.
6. Verbinden Sie sich erneut oder laden Sie die Liste neu, um die Speicherung zu prüfen. Entfernen Sie Testdateien erst nach der Prüfung in beide Richtungen, denn ein erlaubtes Löschen über WebDAV verschiebt Cloud-Inhalte in den Papierkorb und widerruft deren Freigabelinks.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Übersicht: Die Karte Browse nennt für Netzlaufwerkübertragungen „Open, edit, save files“." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Übersicht: Die Karte Browse nennt für Netzlaufwerkübertragungen „Open, edit, save files“. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein PUT ohne Längenangabe ergibt 411, eine ungültige Länge 400, eine Ablehnung durch Richtlinie oder Berechtigungsumfang 403, eine zu große Datei 413, ein erschöpftes Kontingent 507, gesperrter Inhalt 423 und eine Ablehnung wegen Nutzung oder Parallelität 429 mit `Retry-After`. Ein Upload-Inhalt, der kürzer oder länger als angegeben ist, wird abgelehnt statt mit falscher Größe gespeichert.

Ein Upload unter einem bestehenden Namen erstellt die nächste Version und ändert die aktuellen Bytes, sobald die ETag-Vorbedingungen erfüllt sind. `If-Match` und `If-None-Match` können 412 liefern, wenn ein anderer Client das Ziel geändert oder erstellt hat. Prüfen Sie den Zustand, bevor Sie einen unklaren Schreibvorgang wiederholen.

## Erwartetes Ergebnis

Die hochgeladene Datei erscheint im vorgesehenen dosya-Ordner mit der angegebenen Größe, die heruntergeladene Kopie enthält die erwarteten Bytes, und jeder Prüfsummenvergleich stimmt. Fehler bei Berechtigungsumfang, Richtlinie, Sperre, Kontingent, Vorbedingung und Nutzung bleiben anhand des genauen Status und der Meldung unterscheidbar.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [dosya mit Cyberduck verbinden](/integrations/webdav-cyberduck)