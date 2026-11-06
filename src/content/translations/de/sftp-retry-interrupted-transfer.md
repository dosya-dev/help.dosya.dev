---
{
  "articleId": "hc-sftp-retry-interrupted-transfer",
  "locale": "de",
  "revision": 1,
  "title": "Eine unterbrochene SFTP-Übertragung wiederholen",
  "summary": "Setzen Sie nur unveränderte SFTP-Downloads fort. Starten Sie unterbrochene Uploads ab Byte null neu und prüfen Sie die vollständigen Bytes.",
  "category": "integrations",
  "articleSlug": "sftp-retry-interrupted-transfer",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, packages/test-harness/tests/sftp.int.test.ts und apps/help/src/content/articles/sftp-resume-transfer.md geprüft. Es wurde keine Produktionsübertragung unterbrochen. Die begrenzte Quellkorrektur wurde am 2026-10-23 anhand von apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts und apps/api/src/lib/kv-cache.ts geprüft. SFTP-Cache-TTLs wurden von der separaten Ausbreitung der API-Autorisierung getrennt; einstellbare Listenverzögerung und möglicher Versionsersatz wurden präzisiert. Das Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Produktionsaktion ausgeführt.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "Unterbrochenen SFTP-Transfer wiederholen",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "9b8945d5dc1d53631311e990ef3fb5d4ddca142854a50b49b1551f83b99a97ec"
}
---
Auf dem aktuellen SFTP-Gateway unterscheiden sich Download- und Upload-Wiederherstellung. Lesezugriffe erlauben Offsets und damit Fortsetzen unveränderter entfernter Downloads. Schreibzugriffe beginnen leer und speichern erst bei CLOSE. Der Server lädt keine bisherigen Anfangsdaten. Upload-Resume, Append, `reput` und `put -a` können Daten ohne Anfang erzeugen und dürfen nicht genutzt werden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" alt="Vier Schritte: unterbrochene Richtung bestimmen, nur unveränderten Download fortsetzen, unvollständigen Upload neu beginnen und CLOSE-Ergebnis samt Bytes prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: unterbrochene Richtung bestimmen, nur unveränderten Download fortsetzen, unvollständigen Upload neu beginnen und CLOSE-Ergebnis samt Bytes prüfen. <a class="workflow-map-full" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein unterbrochener Upload ohne erfolgreiches CLOSE hinterlässt normalerweise keine gespeicherte entfernte Datei. Geht die Antwort nach Speicherung verloren, können vollständige Datei oder neue Version schon existieren. Prüfen Sie dosya vor Wiederholung, um unnötigen Ersatz zu vermeiden.

## Schritte

1. Notieren Sie Upload oder Download, Quell- und Zielpfade, letzte Clientmeldung und beidseitig sichtbare Größen. Nutzen Sie noch keine allgemeine Schaltfläche **Resume**.
2. Prüfen Sie vor Download-Fortsetzung unveränderten entfernten Namen, Bytezahl und Version seit Beginn der lokalen Teilkopie. Bei Änderung löschen oder isolieren Sie diese und beginnen bei Byte null.
3. Setzen Sie nur unveränderte Downloads per Offset-Lesezugriff fort. Vergleichen Sie Endgröße und lokale Prüfsumme mit einer vertrauenswürdigen Quelle. Ab 64 MiB liest dosya aus einem begrenzten Bereichscache.
4. Prüfen Sie Uploadziele in dosya-**Dateien** und per neuer SFTP-Liste. Behalten Sie bereits vollständige Ziele. Sonst senden Sie die ganze lokale Datei ab Offset null mit eindeutigem temporärem Namen.
5. Warten Sie auf die letzte CLOSE-Antwort. Vergleichen Sie entfernten Namen und Größe. Laden Sie zur Prüfsummenkontrolle zurück. Ersetzen oder entfernen Sie andere Kopien erst nach Prüfung.
6. Beachten Sie bei API 429 die gemeldete Wartezeit. Bei unklarem CLOSE nach Netzwerk- oder 5xx-Fehler prüfen Sie das Ziel vor erneutem Schreiben. Behalten Sie bei Inhaltsabweichung beide Dateien.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit Transfer-Karte und put/get als den vor der Wiederherstellung zu unterscheidenden Richtungen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit Transfer-Karte und put/get als den vor der Wiederherstellung zu unterscheidenden Richtungen. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Vollständiger Upload unter bestehendem Dateinamen nutzt dosyas Versionspfad. Er kann aktuelle Bytes ersetzen und eine frühere Version innerhalb der Aufbewahrungsregeln erhalten. Ein neuer Name lässt bestehende aktuelle Bytes bis zur Prüfung unverändert. Leere Uploads werden derzeit nicht gespeichert.

Die bereitgestellte Uploadobergrenze ist 352 MiB. Die Workspace-Richtlinie, freier Speicher und Rollen-/Zugangsdatenlimits können kleinere Dateien ablehnen. Oberhalb der aktiven Grenze ist ein anderer unterstützter Uploadweg nötig, kein Offset-Trick.

## Erwartetes Ergebnis

Ein unveränderter Download wird vollständig und lokal geprüft fortgesetzt. Oder ein Upload beginnt bei Byte null und speichert genau eine geprüfte entfernte Kopie. Unvollständige Anfangsdaten gelten nicht als gültiger dosya-Upload.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP-Fehler beheben](/troubleshooting/sftp)
