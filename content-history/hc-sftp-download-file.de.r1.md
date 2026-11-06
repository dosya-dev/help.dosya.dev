---
{
  "articleId": "hc-sftp-download-file",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei über SFTP herunterladen",
  "summary": "Laden Sie eine dosya-Datei über SFTP herunter. Prüfen Sie lokale Bytezahl oder Prüfsumme und beachten Sie Offset-Lesezugriffe, Berechtigungen und veraltete Pfade.",
  "category": "integrations",
  "articleSlug": "sftp-download-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/ftp-server/src/sftp.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/block-cache.ts und packages/test-harness/tests/sftp.int.test.ts geprüft. Es wurde kein Produktionsobjekt heruntergeladen.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP Datei herunterladen",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec2badf29d6a0232f95ea9a453c1f0e8b8f0020fe8b3dbebebecf0a6d5706ea5"
}
---
dosya SFTP unterstützt normale und versetzte Lesezugriffe. Dateien unter 64 MiB werden im Arbeitsspeicher gelesen. Für Dateien ab 64 MiB nutzt der Server begrenzte Bereichsanfragen. Große Downloads können später starten oder unterschiedlich schnell laufen. Eine Obergrenze für die Größe von SFTP-Downloads gibt es nicht. Rollen-, API-Schlüssel-, Egress- und Parallelitätsgrenzen können Anfragen dennoch ablehnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" alt="Vier Schritte: entfernten Pfad und Größe notieren, an neuen lokalen Pfad herunterladen, Bytes und SHA-256 vergleichen und nur eine unveränderte Datei fortsetzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: entfernten Pfad und Größe notieren, an neuen lokalen Pfad herunterladen, Bytes und SHA-256 vergleichen und nur eine unveränderte Datei fortsetzen. <a class="workflow-map-full" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Nutzen Sie einen API-Schlüssel mit **Nur lesbar** oder **Vollzugriff**, erlaubtem SFTP und gewünschtem Workspace. Der Benutzername muss genau der Inhaber-E-Mail samt Groß-/Kleinschreibung entsprechen. Wählen Sie unter `/` einen gelisteten Workspace-Namen oder Kurznamen vor dessen Ordnerpfaden.

## Schritte

1. Verbinden Sie `sftp.dosya.dev` auf Port `2222`. Nutzen Sie `ls` und öffnen Sie den Workspace der Datei. Notieren Sie entfernten Pfad und Größe aus `stat` oder der Clientliste.
2. Wählen Sie ein neues lokales Ziel, damit keine alte Teilkopie mit diesem Lauf verwechselt wird. OpenSSH nutzt `get "remote-name.ext" "./remote-name.ext"`, ein grafischer Client **Download**.
3. Warten Sie auf Abschluss ohne `read failed`, **Permission denied** oder **No such file**. Fehlende Pfade werden bei einem Cache-Fehltreffer einmal frisch geprüft.
4. Vergleichen Sie lokale Bytezahl und entfernte Liste. Berechnen Sie zur Integritätsprüfung lokal SHA-256. Vergleichen Sie mit vertrauenswürdiger Prüfsumme oder separat geprüfter Quelle.
5. Setzen Sie nach Unterbrechung nur bei unveränderter entfernter Datei mit Offset-Lesezugriff fort. Beginnen Sie bei geändertem Namen, Größe oder aktueller Version von null.
6. Öffnen Sie die fertige lokale Datei und listen Sie den entfernten Ordner erneut auf. Bewahren Sie bei abweichenden Bytes eines zweiten Downloads Clientprotokoll und genaue Aktion auf. SFTP bietet keine Shell und keinen serverseitigen Hashbefehl.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit Transfer-Karte und den Befehlen put und get. get dient dem Download." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit Transfer-Karte und den Befehlen put und get. get dient dem Download. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Permission denied** kann fehlenden SFTP- oder Download-Rollenzugriff bedeuten. **No such file** betrifft fehlende oder ausgeblendete Pfade. Dateiersatz kann eine gespeicherte Kennung veralten lassen. Bei 404 des alten Objekts lädt das Gateway den Pfad einmal neu. Gedrosselte Lesezugriffe beachten `Retry-After` bei bis zu drei Wiederholungen. Vorübergehende GET-Netzwerkfehler oder 500/502/504 erhalten höchstens zwei Wiederholungen.

Erfolgreicher Download erstellt nur eine lokale Kopie. Er entfernt, teilt und ändert die entfernte dosya-Datei nicht. Lokales Löschen betrifft den Cloud-Speicher nur, wenn der Client eine separate entfernte Löschanfrage sendet.

## Erwartetes Ergebnis

Eine vollständige lokale Datei liegt am gewählten Ziel. Ihre Größe stimmt mit der aktuellen entfernten Liste überein. Prüfsummen vergleichen die tatsächlich heruntergeladenen Bytes. Das Original bleibt im selben dosya-Workspace und Ordner.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP mit beschränktem API-Schlüssel verbinden](/integrations/sftp-restricted-key)
