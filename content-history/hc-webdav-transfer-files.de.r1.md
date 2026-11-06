---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "de",
  "revision": 1,
  "title": "Dateien über WebDAV hoch- und herunterladen",
  "summary": "Laden Sie Dateien über dosya-WebDAV hoch und herunter. Prüfen Sie Größen oder Prüfsummen sowie Zugriffsumfang, Multipart-Verarbeitung, Versionen und Übertragungsfehler.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/webdav/[...path].ts quellengeprüft. Keine Produktionsdateiübertragung ausgeführt.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "Dateien über WebDAV übertragen",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "954afe84540094f40c711afd305aad60236c2654cdff7051747750e1fcc8f869"
}
---
Mit WebDAV-PUT laden Sie Dateien in den echten Dateibaum unter **All** oder in den gebundenen Stamm hoch. GET lädt Dateien von echten Pfaden und flachen virtuellen Ansichten herunter. **Nur lesbar** ermöglicht Downloads, aber keine Uploads. **Nur Upload** ermöglicht Uploads, aber keine Downloads. Prüfungen in beiden Richtungen erfordern **Vollzugriff** und passende Workspace-Berechtigungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Vier Schritte: beschreibbaren echten Ordner wählen, ein PUT abschließen, Namen, Größe und Prüfsumme vergleichen und bekannte Bytes unter neuem lokalem Namen herunterladen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: beschreibbaren echten Ordner wählen, ein PUT abschließen, Namen, Größe und Prüfsumme vergleichen und bekannte Bytes unter neuem lokalem Namen herunterladen. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

dosya verlangt `Content-Length` bei Uploads, streamt Dateien über 50 MiB in Multipart-Teilen von 10 MiB und prüft die tatsächliche Byteanzahl vor dem Speichern. Workspace-Endungs-/Größenrichtlinien, Speicherkontingent, Dateigrößenlimits von API-Schlüssel oder Rolle und Parallelitätsgrenzen können vor oder während der Übertragung ablehnen.

## Schritte

1. Mounten Sie den benannten Workspace-Endpunkt mit der E-Mail des Inhabers und dem API-Schlüssel. Öffnen Sie **All** oder den gebundenen Stamm. Wählen Sie ein beschreibbares Ziel und eine eindeutig benannte lokale Testdatei.
2. Prüfen Sie die Upload-Berechtigungen des API-Schlüssels und der Rolle, den verbleibenden Speicher und die maximale Dateigröße. Laden Sie die Testdatei hoch und warten Sie auf die endgültige PUT-Antwort im Client.
3. Aktualisieren Sie das Ziel. Vergleichen Sie Name und Größe in dosyas Dateiansicht. Sendet der Client `OC-Checksum` mit SHA-256/MD5 oder `Content-MD5`, lehnt dosya Abweichungen mit **Checksum mismatch: the bytes received do not match the digest the client declared** ab.
4. Wählen Sie eine bekannte Remote-Datei, für die die Rolle Download-Berechtigung hat. Speichern Sie sie unter einem neuen lokalen Namen und warten Sie auf den Abschluss. dosya unterstützt einen Bytebereich gleichzeitig und liefert 206 bei einem gültigen Bereichsdownload.
5. Vergleichen Sie Downloadgröße und lokale Prüfsumme mit einer vertrauenswürdigen Quelle oder der Upload-Testdatei. Ein sichtbares Änderungsdatum allein belegt keine identischen Inhalte.
6. Verbinden oder listen Sie einmal erneut, um den gespeicherten Bestand zu prüfen. Entfernen Sie Testdateien erst nach der Prüfung beider Richtungen. Wenn Sie über WebDAV mit entsprechender Berechtigung löschen, wird Cloud-Inhalt in den Papierkorb verschoben und Freigabelinks werden widerrufen.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Übersicht: Die Karte Browse nennt für Netzlaufwerkübertragungen „Open, edit, save files“." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Übersicht: Die Karte Browse nennt für Netzlaufwerkübertragungen „Open, edit, save files“. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

PUT ohne Länge ergibt 411, ungültige Länge 400, Richtlinien-/Umfangsablehnung 403, zu große Datei 413, erschöpftes Kontingent 507, gesperrter Inhalt 423 und Nutzungs-/Parallelitätsablehnung 429 mit `Retry-After`. Kürzerer oder längerer Inhalt als deklariert wird abgelehnt statt mit falscher Größe eingetragen.

Ein Upload unter einem bestehenden Namen erstellt die nächste Version und ändert die aktuellen Bytes, wenn die ETag-Vorbedingungen erfüllt sind. `If-Match` und `If-None-Match` können 412 liefern, wenn ein anderer Client das Ziel geändert oder erstellt hat. Prüfen Sie den Zustand, bevor Sie einen ungewissen Schreibzugriff wiederholen.

## Erwartetes Ergebnis

Die Upload-Datei erscheint im gewünschten dosya-Ordner mit der deklarierten Größe. Die Downloadkopie enthält die erwarteten Bytes, und die Prüfsummen stimmen überein. Umfangs-, Richtlinien-, Sperr-, Kontingent-, Vorbedingungs- und Nutzungsfehler bleiben anhand des genauen Status und der Meldung unterscheidbar.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [dosya mit Cyberduck verbinden](/integrations/webdav-cyberduck)
