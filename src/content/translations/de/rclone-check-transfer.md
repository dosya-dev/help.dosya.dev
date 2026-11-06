---
{
  "articleId": "hc-rclone-check-transfer",
  "locale": "de",
  "revision": 1,
  "title": "Eine rclone-Übertragung mit Prüfsummen prüfen",
  "summary": "Vergleichen Sie eine fertige rclone-WebDAV-Übertragung anhand heruntergeladener Bytes. Notieren Sie fehlende oder abweichende Pfade. Ein erfolgreicher Befehl allein genügt nicht.",
  "category": "integrations",
  "articleSlug": "rclone-check-transfer",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/xml.ts, apps/api/src/lib/webdav/methods/get.content-headers.unit.test.ts im Quellcode geprüft. Befehle nicht gegen Produktionsspeicher ausgeführt.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone Übertragung prüfen",
    "Fortgeschrittene rclone-Dateiabläufe",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "b72881067502cf714f3c1a07cbb2bf1ef5bc1b06b1b9930ee8b2a61a5e4e6f69"
}
---
Eine Erfolgsmeldung beim Kopieren ist kein Bytevergleich. Nutzen Sie für die veröffentlichte dosya-WebDAV-Funktion ein separates lokales Ziel und `rclone check --download`. So liest das allgemeine `other`-Backend Inhalte, statt einen passenden Remote-Hash vorauszusetzen.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" alt="Vier Schritte: beide Pfade festhalten, heruntergeladene Bytes vergleichen, den Status bei Abweichungen sichern und eine heruntergeladene Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: beide Pfade festhalten, heruntergeladene Bytes vergleichen, den Status bei Abweichungen sichern und eine heruntergeladene Datei prüfen. <a class="workflow-map-full" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Halten Sie die genaue Quelle und das Ziel der fertigen Übertragung fest. Beachten Sie, ob ein normaler Remote das Präfix `All/` braucht oder ein ordnergebundener Remote seinen Ordner direkt zeigt.
2. Erfassen Sie beide Verzeichnisbäume vor der Prüfung rekursiv und sichern Sie die Ausgabe: `rclone lsf ./sample-source --recursive` und `rclone lsf dosya-webdav:All/rclone-checks --recursive`.
3. Führen Sie einen nur lesenden Vergleich aus: `rclone check ./sample-source dosya-webdav:All/rclone-checks --download`.
4. Ergänzen Sie `--one-way` nur, wenn zusätzliche Zieldateien erwartet werden und nicht als Fehler zählen sollen. Verbergen Sie damit keine im Ziel fehlenden Quelldateien.
5. Lesen Sie jeden fehlenden, abweichenden oder unlesbaren Pfad. Sichern Sie danach sofort den Prozessstatus mit `echo $?` oder in PowerShell mit `$LASTEXITCODE`.
6. Prüfen Sie eine heruntergeladene Datei, bevor Sie ihre lokale Quelle entfernen. Die Prüfung mit `--download` liest Remote-Bytes erneut und verbraucht Kontingent.

dosya-WebDAV kann Datumsangaben, ETags und eine gespeicherte SHA-256-Eigenschaft liefern. Das allgemeine `other`-Backend garantiert aber keinen vollständigen Vergleich kompatibler Hashes. Der ausdrückliche Download-Vergleich verändert keinen der beiden Verzeichnisbäume.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referenz zu „Eine rclone-Übertragung mit Prüfsummen prüfen“: dosya-Übersichtsseite zu rclone." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Eine rclone-Übertragung mit Prüfsummen prüfen“: dosya-Übersichtsseite zu rclone. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Prüfung endet nur dann ohne Fehler, wenn zu jedem erforderlichen Quellpfad passende Bytes im Ziel vorhanden sind. Erwartete zusätzliche Zieldateien werden nur bei bewusst gewähltem `--one-way` ignoriert. Alle Abweichungen bleiben zur Behebung dokumentiert.

HTTP-Fehler `401`, `403`, `404`, `423` und `429` sind Prüfungsfehler, keine Inhaltsübereinstimmung. Beheben Sie Zugangsdaten-, Berechtigungs-, Pfad-, Sperr- oder Retry-After-Bedingungen vor erneuter Prüfung.

## Weitere Anleitungen

- [Mit rclone kopieren](/integrations/rclone)
- [Mit rclone herunterladen](/integrations/rclone-download)
