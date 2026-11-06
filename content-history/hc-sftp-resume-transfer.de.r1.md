---
{
  "articleId": "hc-sftp-resume-transfer",
  "locale": "de",
  "revision": 1,
  "title": "Eine unterbrochene SFTP-Übertragung fortsetzen",
  "summary": "Setzen Sie nur unveränderte SFTP-Downloads per Offset fort. Starten Sie Uploads bei Byte null, um fehlende Anfangsdaten zu vermeiden. Prüfen Sie vollständige Bytes.",
  "category": "integrations",
  "articleSlug": "sftp-resume-transfer",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, src/pages/developer/sftp.astro, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/dosya-sftp.service, apps/api/src/middleware.ts, apps/api/src/middleware.sftp-metering.unit.test.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/ftp-server/src/sftp.unit.test.ts, apps/ftp-server/src/sftp.write-size-limit.unit.test.ts, apps/ftp-server/src/streaming-writer.unit.test.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/lib/usage/enforce.ts geprüft. Egress-Anrechnung der vollständigen Quelldateigröße beim Erteilen einer Download-Freigabe anhand von getFileDownloadUrl/openRangeReader in apps/ftp-server/src/api.ts geprüft. Offset-Download aus READ abgeleitet, fehlende Upload-Fortsetzung aus leerem Schreib-OPEN und CLOSE-Zusammensetzung. Ablaufdiagramm ersetzt irreführende frühere Abbildung. Kein Live-Produktionstransfer. Offizielle Referenzen: https://man.openbsd.org/sftp.1; https://man.openbsd.org/ssh_config.5. Die begrenzte Quellkorrektur wurde am 2026-10-23 anhand von apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts geprüft. SFTP-Cache-TTLs von separater API-Autorisierungsausbreitung getrennt, einstellbare Listenverzögerung und Versionsersatz gegebenenfalls präzisiert. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Produktionsaktion ausgeführt. Die begrenzte Befehlssemantikkorrektur wurde am 2026-10-23 mit lokalen entbehrlichen Dateien geprüft: shasum -a 256 gab unterschiedliche Hashwerte für unterschiedliche Eingaben und exit0 aus, ohne Gleichheit zu vergleichen. macOS- und PowerShell-Anweisungen verlangen jetzt ausdrücklich den Vergleich der ausgegebenen Hashwerte. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Kein Produktionstransfer ausgeführt.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP-Übertragung fortsetzen",
    "SFTP-Clientaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 7,
  "sourceHash": "7163ea3b370196b19442ab140d1d6e22272e2942c5c17f453e7d4680a08643fc"
}
---
**Setzen Sie einen Download nur fort, wenn die lokale Teilkopie dem unveränderten Anfang der aktuellen entfernten Datei entspricht. Starten Sie unterbrochene Uploads bei Byte null neu.** Der dosya-SFTP-Server unterstützt Offset-Lesezugriffe. Jeder Schreib-OPEN beginnt jedoch mit einer leeren Datei. Eine Upload-Resume-Option stellt die bisherigen Anfangsdaten nicht sicher wieder her.

Das gilt auch, wenn der Client **Resume** und **Overwrite** anbietet. Allgemeine SFTP-Clientfähigkeiten beweisen keine Unterstützung durch den verbundenen Speicherserver.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" alt="SFTP-Entscheidungshilfe nach Unterbrechung: Richtung unterscheiden, unveränderten Downloadanfang prüfen, lokale Teilkopie mit reget fortsetzen und vollständige Bytes vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Download-Fortsetzung braucht unveränderte Quellbytes. Upload-Wiederherstellung sendet das ganze Original ab Offset null. <a class="workflow-map-full" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Über das Fortsetzen entscheiden

| Unterbrochene Richtung | Sichere Wiederherstellung |
| --- | --- |
| Download von dosya zum Computer | Offset-fähigen Client wie OpenSSH `reget` nur bei unveränderter entfernter Datei und unveränderten lokalen Anfangsdaten nutzen. |
| Upload vom Computer zu dosya | Resume/Append abschalten. Ganzes Original erneut senden, möglichst mit eindeutigem Test-/Wiederherstellungsnamen. |
| Richtung oder Teilkopie unklar | Lokale Teilkopie sichern. Neue vollständige Übertragung an anderen Pfad starten. |

Fortgesetzte Downloads lesen normalerweise ab der Länge der lokalen Teilkopie weiter. Der Server akzeptiert READ mit Byteoffset und liefert EOF ab der entfernten Dateigröße. Er vergleicht die lokalen Anfangsdaten nicht mit der Quelle. Über getrennte Sitzungen hinweg erstellt er kein gesperrtes Abbild der Datei. Gleiche Namen oder Größen allein beweisen nicht, dass Inhalte unverändert sind.

## Schritte: unveränderten Download mit OpenSSH fortsetzen

1. Lassen Sie die unterbrochene Datei am lokalen Pfad. Prüfen Sie den ursprünglichen Workspace, den entfernten Ordner und den Dateinamen. Benennen Sie keine andere Datei in diese Teilkopie um.
2. Stellen Sie die Verbindung mit E-Mail/API-Schlüssel und vertrauenswürdigem SSH-Hostschlüssel erneut her:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

3. Öffnen Sie denselben entfernten Workspace und Ordner. Vergleichen Sie `ls -l` mit dem ursprünglichen Transfer. Eine kleinere Quelle, eine geänderte Version oder eine andere Datei erfordert einen neuen Download. Könnten Mitglieder oder Integrationen die Datei ersetzt haben, laden Sie sie mit `get` an einen neuen lokalen Pfad herunter.
4. Bei unveränderter Quelle und echter Teilkopie führen Sie Folgendes aus:

```text
sftp> cd "My Workspace"
sftp> reget source.bin ./source.partial.bin
```

Ersetzen Sie beide Dateinamen durch Ihre Pfade. Das [OpenSSH-Handbuch](https://man.openbsd.org/sftp.1) beschreibt `reget` als Download-Fortsetzung und warnt vor beschädigten Ergebnissen bei geänderten Inhalten. Prüfen Sie die Unterstützung im Handbuch Ihres installierten Clients. Ersetzen Sie `reget` nicht durch `reput`, denn damit wird ein Upload fortgesetzt.
5. Vergleichen Sie nach Abschluss die vollständige Bytezahl und SHA-256 mit einem vertrauenswürdigen Original oder einer unabhängig heruntergeladenen Referenz. Die erwartete Endgröße schließt falsche Anfangsdaten nicht aus.

Nutzen Sie unter macOS `shasum -a 256 source.partial.bin source.reference.bin`, um beide Hashwerte auszugeben. Vergleichen Sie die Hexwerte selbst. Der Befehl prüft die Gleichheit nicht automatisch. Führen Sie unter Windows PowerShell `Get-FileHash -Algorithm SHA256` für jede lokale Kopie aus und vergleichen Sie die ausgegebenen Werte. Gleiche SHA-256-Werte bestätigen, dass die Bytes vollständig übereinstimmen. Gleiche Dateinamen reichen nicht.

## Erwartetes Ergebnis

Der fortgesetzte Download hat die vollständige Originalgröße in Bytes und denselben SHA-256-Hash. Ein neu gestarteter Upload erscheint nach erfolgreichem letztem CLOSE als vollständige Cloud-Datei, ohne dass eine frühere serverseitige Teilkopie nötig ist.

## Harmloser Download-Fortsetzungstest

Nutzen Sie eine entbehrliche entfernte Testdatei mit lokal vorhandenen Originalbytes, neuem Namen und ohne gleichzeitige Bearbeitung. Verwenden Sie keine vertraulichen oder unersetzlichen Dateien. Laden Sie sie nach `resume-check.partial.bin` herunter. Unterbrechen Sie den Download nach den ersten Bytes und behalten Sie die lokale Teilkopie. Verbinden Sie sich erneut mit derselben Quelle und nutzen Sie `reget` für genau diesen Teilpfad.

Vergleichen Sie die entfernte Quellgröße, die lokale Endgröße und SHA-256 mit dem Original. Hat der Client die Teilkopie entfernt oder den Download vorher abgeschlossen, gibt es nichts fortzusetzen. Wiederholen Sie den Test nur mit einer ausreichend großen, harmlosen Testdatei. Damit wird der Client-Downloadweg geprüft, nicht eine Produktions-Uploadfortsetzung. Beim Schreiben dieser Anleitung erfolgte kein Live-Protokolltest.

## Einen unterbrochenen Upload wiederherstellen

Das Gateway sammelt Schreibblöcke je Verbindung und speichert sie erst bei **CLOSE** in dosya. Vorher gibt es keine beständige entfernte Teilkopie. Ein Verbindungsverlust vor CLOSE hinterlässt daher keine fortsetzbaren Anfangsdaten. Während oder nach CLOSE kann der Backendvorgang die Datei bereits gespeichert haben. Prüfen Sie **Dateien**, Größe und heruntergeladene Bytes, bevor Sie von einem Fehlschlag ausgehen.

Jeder neue Schreib-OPEN beginnt mit leeren Blöcken, auch bei einem bestehenden Namen. Flags für Append, Truncate und exklusive Erstellung garantieren hier weder alte Bytes noch Kollisionsschutz. Bei kleinen Uploads können ungesendete Lücken zu Nullbytes werden. Große Multipart-Zusammensetzungen lehnen Lücken ab. Ein Upload, der erst ab einem Offset beginnt, kann daher scheitern oder bestehende Dateien beschädigt ersetzen. Vermeiden Sie **Resume**, **Append**, `reput`, `put -a` und automatische Upload-Fortsetzung.

Behalten Sie das vollständige lokale Original. Wählen Sie einen neuen Zielnamen und verbinden Sie sich erneut. Senden Sie mit normalem `put` die ganze Datei ab Offset null. Warten Sie auf die Schließantwort. Laden Sie die Cloud-Kopie an einen anderen lokalen Pfad herunter und vergleichen Sie die vollständigen Bytes oder den Hash. Ordnen oder ersetzen Sie bestehende Ziele erst nach der Prüfung.

Ein vollständiger Upload unter bestehendem Namen nutzt dosyas Ersatz- und Versionspfad. Frühere Versionen werden begrenzt aufbewahrt: Standardmäßig sind es 10. Bei kostenlosen Inhabern werden ältere Versionen nach sieben Tagen bereinigt. Überschreiben ist keine unbegrenzte Sicherungszusage. `rm`/`rmdir` löschen bei entsprechender Berechtigung Cloud-Inhalte in den Papierkorb und widerrufen zugehörige Freigabelinks. Entfernen Sie kein bekannt gutes Original, um das Fortsetzen zu erleichtern. Eine endgültige Bereinigung lässt sich nicht rückgängig machen und vernichtet Inhalte.

## Grenzen, Wartezeiten und Fehler

Das ausgelieferte SFTP-Gateway erlaubt Uploads bis **352 MiB**. Freier Speicher, Workspace-Größen- und Dateitypregeln sowie ausdrückliche API-Schlüssel- und Rollengrenzen können eine niedrigere Grenze setzen. Nur den Rest zu senden umgeht die Grenze nicht. Der höchste Schreiboffset zählt mit. Downloads unterstützen Offsets. Ab 64 MiB werden begrenzte Bereiche statt der ganzen Datei gelesen. Beim Fortsetzen werden möglicherweise weniger Bytes zum Client übertragen. Jede neue oder erneuerte Download-Freigabe zählt jedoch die volle Quelldateigröße. Erneutes Öffnen fordert eine neue Freigabe an. Auch das Erneuern einer abgelaufenen Bereichsdownload-URL kann eine neue anfordern. Daher wird beim Fortsetzen nicht garantiert nur der Rest auf Ihr Egress-Kontingent angerechnet.

Beim abschließenden Schließen ist eine Verzögerung normal, weil dann die Cloud-Übertragung beginnt. Eine gespeicherte SFTP-Teilkopie, die fortgesetzt werden könnte, gibt es nicht. Warten Sie auf Erfolg oder eine ausdrückliche Fehlermeldung und prüfen Sie danach das Ziel. Eine garantierte Abschlussdauer gibt es nicht.

| Fehler oder verdächtiges Ergebnis | Nächster Schritt |
| --- | --- |
| **no such file** / **no such file or directory** | Workspace und Pfad prüfen. Wurde die Quelle verschoben oder entfernt? |
| **handle is not open for reading** oder **unknown or already-closed file handle** | Neu mit frischem Lesezugriff verbinden. Getrennter Dateizugriff ist nicht wiederverwendbar. |
| **write past the … MB per-file limit** | Ganze Datei über passenden anderen Uploadweg senden. Offset-Wiederholungen erhöhen die Grenze nicht. |
| **upload finished with … bytes of non-contiguous data still parked** | Upload ab Offset null neu starten. Es fehlt ein Bereich. |
| **close failed: API …** | API-Status/Richtliniendetails und **Dateien** prüfen. Prozentfortschritt ist kein Speicherbeleg. |
| Größe stimmt, Hash nicht | Verdächtige Kopie behalten. Neu aus bestätigter Quelle vollständig an einen neuen Pfad herunterladen. |

SFTP-Anmelde- oder Rollen-Caches können eine Entscheidung bis zu 60 Sekunden zwischenspeichern. Die API-Autorisierung verwendet eigene Caches. Daher ist der Widerruf nicht garantiert innerhalb von insgesamt 60 Sekunden wirksam. Prüfen Sie geänderte Grenzen nach wirksamer Invalidierung. Beim Upload-Schließen wird erneut geprüft. Wird der Zugriff auf das Ziel widerrufen, kann die endgültige Speicherung auch dann abgelehnt werden, wenn die Bytes bereits angenommen wurden. Beheben Sie Zugriffsprobleme oder Drosselungen vor dem Neustart. Nutzen Sie eigene SFTP-Zugangsdaten ohne Ordneranker und IP-Beschränkung.

## Weitere Anleitungen

- [SFTP-Verbindung, Vertrauen und Zugangsdaten](/integrations/sftp-connect)
- [Dateiversionen und Wiederherstellung](/files/version-history)
