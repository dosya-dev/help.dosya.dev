---
{
  "articleId": "hc-sftp-upload-file",
  "locale": "de",
  "revision": 3,
  "title": "Eine Datei über SFTP hochladen",
  "summary": "Laden Sie Dateien über dosya SFTP hoch. Warten Sie auf die Speicherung bei CLOSE, prüfen Sie die auf dem Server gespeicherten Bytes und vermeiden Sie nicht unterstütztes Fortsetzen oder leere Dateien.",
  "category": "integrations",
  "articleSlug": "sftp-upload-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/dosya-sftp.service und packages/test-harness/tests/sftp.int.test.ts geprüft. Es wurde keine Produktionsdatei hochgeladen.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP Datei hochladen",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e933a71af1b56ed4f037188922c17cf80eaac5e4a35c55b879fc97420ee372a"
}
---
SFTP empfängt beim Transfer Schreibblöcke. Der dosya-Cloud-Upload beginnt erst beim Schließen des Dateizugriffs. Entscheidend sind ein erfolgreiches CLOSE sowie der erwartete Name und die Größe der Datei auf dem Server. 100 % vor dieser Antwort sind keine abschließende Bestätigung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" alt="Vier Schritte: beschreibbaren dosya-Ordner wählen, aktive Dateigrenze prüfen, Datei unter eindeutigem Namen ab Byte null hochladen und abschließendes CLOSE-Ergebnis abwarten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: beschreibbaren dosya-Ordner wählen, aktive Dateigrenze prüfen, Datei unter eindeutigem Namen ab Byte null hochladen und abschließendes CLOSE-Ergebnis abwarten. <a class="workflow-map-full" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Für reguläre Clientnutzung mit Verzeichnislisten und Uploads verwenden Sie **Vollzugriff**. **Nur Upload** kann Bytes senden, aber nicht herunterladen und oft keine vom grafischen Client benötigten Verzeichnislisten abfragen. Die Workspace-Rolle muss SFTP und Uploads separat erlauben.

## Schritte

1. Verbinden Sie sich mit `sftp.dosya.dev:2222`. Öffnen Sie den gewünschten Workspace und einen bestehenden beschreibbaren Ordner. Prüfen Sie den Zielpfad, bevor Sie die lokale Datei auswählen.
2. Nutzen Sie eine nicht leere Quelle innerhalb der aktiven SFTP-Dateigrenze. Die bereitgestellte Grenze beträgt 352 MiB. Die Dateigrößenbegrenzung des Workspaces, API-Schlüssel-/Rollengrenzen, das Kontingent und die Regeln für Dateiendungen können sie senken.
3. Laden Sie unter eindeutigem Namen mit `put` oder **Upload** im Client hoch. Nutzen Sie weder Anhängen noch Fortsetzen. Schreibzugriffe beginnen ohne alte Anfangsdaten. Nicht unterstützte Lese-/Schreib- und Anhängemodi werden abgelehnt.
4. Lassen Sie die Sitzung auch dann offen, wenn der Bytezähler den Abschluss anzeigt. Warten Sie auf CLOSE. Dabei können noch **Permission denied**, `close failed: API 429`, Richtlinien-/Kontingentdetails oder **access to this workspace was revoked while the upload was in flight** zurückgegeben werden.
5. Rufen Sie die Dateiliste erneut ab und vergleichen Sie die Größe der entfernten Datei mit der lokalen Quelle. Prüfen Sie in dosya-**Dateien** desselben Workspaces Name und Speicherort. Erfolgreiche Speicherung invalidiert den Ordnercache.
6. Wenn Sie die Integrität prüfen müssen, laden Sie die Datei an einen anderen lokalen Pfad herunter und vergleichen Sie SHA-256. Entfernen Sie die Testdatei erst danach über ein genehmigtes Löschverfahren.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht: Transfer zeigt put zum Senden einer lokalen Datei." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht: Transfer zeigt put zum Senden einer lokalen Datei. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Upload unter bestehendem Dateinamen übergibt dessen Datei-ID an den Versionspfad. Er ändert aktuelle Bytes und ergänzt eine Version statt einer unabhängigen Kopie. Bewahren Sie das Original auf oder verwenden Sie vor dem Ersetzen einen neuen Namen. Ein CLOSE mit null Bytes erstellt derzeit keine Datei.

Das Gateway wiederholt Anfragen, wenn sie sich nach einer Anfragelimitantwort sicher wiederholen lassen. Es wiederholt außerdem ausgewählte Multipart-Teile. Nach einem Sitzungsabbruch kann es einen Upload aber nicht in einer neuen Sitzung fortsetzen. Prüfen Sie bei unklarem CLOSE Ziel und Versionszustand vor erneutem Schreiben.

## Erwartetes Ergebnis

Das letzte CLOSE gelingt. Die Dateiliste auf dem Server und dosya-Dateien zeigen den gewünschten Namen, Ordner und die Bytezahl. Die heruntergeladene Vergleichsdatei stimmt mit der lokalen Quelle überein. Überschreiben ist als neue aktuelle Version erkennbar.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP mit beschränktem API-Schlüssel verbinden](/integrations/sftp-restricted-key)
