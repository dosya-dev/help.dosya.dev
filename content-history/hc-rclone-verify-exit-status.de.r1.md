---
{
  "articleId": "hc-rclone-verify-exit-status",
  "locale": "de",
  "revision": 1,
  "title": "Den Rückgabecode einer rclone-Automation prüfen",
  "summary": "Sichern Sie sofort den rclone-Prozessstatus und die letzten Fehler. Vergleichen Sie Zielbytes, bevor die Automation eine Übertragung als erfolgreich erfasst.",
  "category": "integrations",
  "articleSlug": "rclone-verify-exit-status",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/methods/put.ts im Quellcode geprüft. Statusbehandlung ohne Produktionsübertragung dokumentiert.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone Rückgabecode prüfen",
    "rclone-Automation im Detail",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e762cef8cc557fe63084afede6f878882108761d5fe2c829e4b9833f052818a"
}
---
Sichern Sie den rclone-Status sofort nach dem Befehl, bevor ein weiterer Shell-Befehl ihn überschreibt. Der Rückgabecode `0` bedeutet, dass keine Fehler mehr offen sind. Er kann auch bedeuten, dass nichts zu übertragen war, und beweist keine Inhaltsgleichheit.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" alt="Vier Schritte: Kopie protokollieren, sofort den Rückgabecode sichern, Bytes separat vergleichen und für beide Befehle einen fehlerfreien Abschluss verlangen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Kopie protokollieren, sofort den Rückgabecode sichern, Bytes separat vergleichen und für beide Befehle einen fehlerfreien Abschluss verlangen. <a class="workflow-map-full" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Führen Sie die geplante oder manuelle Kopie mit Protokollierung und Statistiken aus. Halten Sie Quelle und Ziel ausdrücklich fest.
2. Weisen Sie in POSIX-Shells in der nächsten Zeile `status=$?` zu. Weisen Sie in PowerShell `$status = $LASTEXITCODE` zu, bevor Sie etwas anderes auflisten oder prüfen.
3. Behalten Sie die abschließende Übertragungsübersicht und alle vorherigen Fehler. Ein Fehler bei mehreren Dateien kann frühere Dateien erfolgreich gespeichert hinterlassen.
4. Markieren Sie den Auftrag als gescheitert, wenn `status` ungleich null ist. Prüfen Sie vor einer Wiederholung das Ziel. Löschen Sie weder das Protokoll noch wiederholen Sie automatisch die ganze Auswahl.
5. Wenn der Kopierstatus null ist, führen Sie einen separaten, nur lesenden Vergleich aus, etwa `rclone check SOURCE DESTINATION --download`. Sichern Sie dessen Status unabhängig.
6. Melden Sie Erfolg nur, wenn beide Statuswerte null sind und repräsentative Zielbytes übereinstimmen. Speichern Sie Zeit, Pfade, rclone-Version und Anzahlen mit dem Nachweis.

Ein erfolgreicher PUT unter demselben Dateinamen erstellt bei dosya-WebDAV eine neue Dateiversion. Ein späterer Fehler macht diese Version nicht rückgängig. Ebenso lässt `copy` zusätzliche Zieldateien bestehen. Ihr Vorhandensein belegt nicht, dass dieser Durchlauf die Quelle verarbeitet hat.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referenz zu „Den Rückgabecode einer rclone-Automation prüfen“: dosya-Übersichtsseite zu rclone." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Den Rückgabecode einer rclone-Automation prüfen“: dosya-Übersichtsseite zu rclone. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Automation erfasst Erfolg erst, wenn Übertragungsprozess und unabhängiger Vergleich ohne Fehler enden. Protokolle identifizieren den genauen Durchlauf. Jeder Status ungleich null behält seine Nachweise und blockiert nachfolgende Erfolgsaktionen.

Eine Shell-Pipeline kann den rclone-Rückgabecode hinter dem Status eines anderen Prozesses verbergen, wenn er nicht korrekt erfasst wird. Testen Sie das Skript mit einer absichtlich fehlenden Quelle, bevor Sie Warnungen vertrauen. Entfernen Sie danach diesen Testpfad.

## Weitere Anleitungen

- [rclone mit dosya nutzen](/integrations/rclone)
- [Einen rclone-Synchronisierungsprobelauf ausführen](/integrations/rclone-sync-dry-run)
