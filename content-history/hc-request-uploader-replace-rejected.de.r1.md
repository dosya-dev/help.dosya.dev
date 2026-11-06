---
{
  "articleId": "hc-request-uploader-replace-rejected",
  "locale": "de",
  "revision": 1,
  "title": "Abgelehnte Datei einer Dateianfrage ersetzen",
  "summary": "Entfernen Sie vorab abgelehnte Dateien und fügen Sie passenden, automatisch startenden Ersatz hinzu. Wiederholen Sie Fehler, ohne empfangene Dateien erneut zu senden.",
  "category": "sharing",
  "articleSlug": "request-uploader-replace-rejected",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts. Begrenzte Korrektur zum automatischen Upload am 2026-10-22 anhand von src/pages/upload-request/[token].astro (addFiles, start, render, Abbruch und Empfangsbeleg), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts und gezielten Tests öffentlicher Anfragen geprüft. Angenommene Ergänzungen starten automatisch, aktive Zeilen zeigen Prozent/Bytes, Abbruch entfernt aktive Zeilen und Cancel all verwirft wartende. Frühere Bereitstellungsbilder und Schemen visuell geprüft; veraltete Verweise entfernt, erhaltene Bilder beschreiben nur den passenden geprüften Zustand. Vollständiges lastReviewed unverändert. Keine Produktionsanfrage und kein Upload ausgeführt.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "abgelehnte Datei einer Dateianfrage ersetzen",
    "Dateien über eine Dateianfrage hochladen",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "aead5931afa83ad169765d9aebe62b67878a021b8311a04d1f49e5852cf72876"
}
---
Eine vorab abgelehnte Zeile wurde nie hochgeladen. Lesen Sie den Grund, entfernen Sie sie und fügen Sie korrigierten Ersatz hinzu. **Retry** gilt nur nach bestandener Vorabprüfung und gescheiterter Übertragung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" alt="Vier Schritte: Ablehnung lesen, ungesendete Zeile entfernen, korrigierten Ersatz hinzufügen und nur Übertragungsfehler erneut versuchen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie nach Zeilenzustand: lokal abgelehnte Datei ersetzen oder eine bereits gestartete Übertragung erneut versuchen. <a class="workflow-map-full" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lesen Sie die rote Meldung. Vorabmeldungen umfassen **This file is empty**, **There is no slot left on this request**, fehlende/unzulässige Erweiterung und den genauen Größenvergleich.
2. Entfernen Sie vorab abgelehnte Zeilen über ihr Symbol. Sie belegen keinen Anfrageplatz und senden keine Bytes. Entfernen löscht nichts aus dosya.
3. Korrigieren Sie die Ursache: erlaubte Erweiterung, nichtleerer Export, kleinere Einzeldatei oder höhere Anfragegrenze durch den Absender.
4. Prüfen Sie den Ersatz vor Datei-/Ordnerwahl, Ablegen, Einfügen oder mobilen Foto-/Kameraaktionen. Angenommener Ersatz startet automatisch, ohne separaten Uploadknopf. **cannot be sent** muss verschwinden. Verfolgen Sie den Fortschritt.
5. Warten Sie auf Häkchen und Empfangsbeleg. Frühere Erfolge bleiben oberhalb der Datumsgrenze und kehren nicht in die aktive Warteschlange zurück.
6. Prüfen Sie bei unklarem Übertragungsfehler Empfangsbeleg und frühere Einreichungen vor **Retry**. Auf derselben geladenen Seite nutzt Multipart dieselbe Sitzung, versucht aber alle 10-MiB-Teile erneut ab Teil 1. Erfasste Teilnummern bestätigt der Server ohne weiteren Objektspeicher-Upload. **Discard _filename_** versucht Abbruch und Platzfreigabe. Weder lokales Entfernen noch Abbruchantwort garantieren sofortige Freigabe. Beachten Sie abgeschlossene Sitzungen und beendete Passwortfreigaben in der Uploadanleitung.

## Erwartetes Ergebnis

Die ungültige lokale Datei verlässt den Browser nicht. Der korrigierte Ersatz wird einmal hochgeladen; frühere Erfolge bleiben in der Empfangsliste.

HTTP 403 pausiert offene Zeilen und öffnet **Your access timed out**. Geben Sie zum Fortsetzen das Anfragepasswort erneut ein.
Bei kleiner Datei kann ein Netzfehler **The connection dropped. Nothing was saved.** melden. Das belegt kein Fehlen einer schon vor Antwortverlust gespeicherten Datei. Prüfen Sie frühere Einreichungen und lassen Sie das Ziel vor unklarem erneutem Versuch prüfen.

## Weitere Anleitungen

- [Über eine Dateianfrage hochladen](/sharing/request-upload)
- [Dateianfragefehler beheben](/sharing/troubleshoot-file-request)
