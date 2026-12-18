---
{
  "articleId": "hc-remote-download-monitor",
  "locale": "de",
  "revision": 2,
  "title": "Den Fortschritt eines Downloads per URL verfolgen",
  "summary": "Lesen Sie Status, Bytefortschritt, Fehler und Abfrageintervalle beim Download per URL. Brechen Sie aktive Downloads ab oder blenden Sie fertige Zeilen aus, ohne ihre Datei zu löschen.",
  "category": "integrations",
  "articleSlug": "remote-download-monitor",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/remote-download.tsx, apps/web/src/stores/remote-downloads.ts, apps/web/src/components/layout/remote-download-indicator.tsx, apps/api/src/pages/api/remote-downloads/[id].ts, apps/api/src/lib/remote-download/durable-object.ts im Quellcode geprüft. Keinen Produktionsdownload gestartet oder abgebrochen. Am 2026-12-18 für die tarifabhängigen Grenzen für Downloads per URL in apps/api/src/lib/remote-download/daily-cap.ts überarbeitet.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "Download per URL Fortschritt",
    "Serverseitiger Downloadstatus",
    "Dateiübertragung per URL abbrechen",
    "Cloud-Speicher Übertragungsfehler"
  ],
  "sourceRevision": 6,
  "sourceHash": "892f603d8948029a9ceee8187e06c9abbd1dd395c2a481eb1a2238e7fc425a36"
}
---
Die Downloadtabelle zeigt Serverabrufe des aktiven Workspaces. Aktive Zeilen durchlaufen `queued`, `downloading` und `finalizing`. Am Ende steht **Fertig**, **Fehler** oder **Abgebrochen**. Erst nach dem Abschluss wird eine erfolgreiche Datei angelegt.

<figure class="help-screenshot"><a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp" alt="Fortschritt einer per URL abgerufenen Datei: eingereiht, Download, Abschluss und schließlich fertig, gescheitert oder abgebrochen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lesen Sie Status und übertragene Bytes zusammen. Auch bei hundert Prozent kann der Abschluss noch laufen, bevor die Datei angelegt wird. <a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bedeutung der Statuswerte

- `queued`: Die Zeile besteht und wartet auf die Serverausführung.
- `downloading`: Zeigt `bytes done / bytes total` und einen abgerundeten Prozentwert. Wiederholungen nach vorübergehenden Netzwerk- oder Quellfehlern können den Fortschritt pausieren.
- `finalizing`: Alle Quelldaten können bereits vorliegen, während Kontingent, Zielsperren, Registrierung und Dateidatensatz abgeschlossen werden. 100 % bedeutet noch nicht **Fertig**.
- **Fertig**: Zeigt die Endgröße und speichert eine Datei-ID. Nur dieser Status belegt, dass die Datei unter dosya-Dateien angelegt wurde.
- **Fehler**: Behält eine Fehlermeldung. Ein unvollständiges Objekt wird nicht als Datei angelegt.
- **Abgebrochen**: Die restliche Übertragung wurde gestoppt. Keine unvollständige Datei wurde angelegt oder sichtbar. Temporäre Objekte werden bestmöglich entfernt. Die Zeile belegt nicht, dass jede Speicherbereinigung gelang.

Solange eine Zeile aktiv ist, fragt die offene Downloadseite alle **3 Sekunden** nach. Die Seitenleistenanzeige aktualisiert separat alle **5 Sekunden**, fasst Downloads mit bekannter Größe zusammen, nennt höchstens vier Namen und ergänzt weitere durch **`+N weitere`**. Keines der Intervalle schätzt Quellgeschwindigkeit oder Restdauer.

## Schritte

1. Öffnen Sie **Integrationen → Direktdownload** im Workspace des gestarteten Downloads.
2. Vergleichen Sie **Datei** mit dem bereinigten Quellnamen. Bewegen Sie den Mauszeiger über den gekürzten Namen, um die abgesendete URL zu sehen.
3. Verfolgen Sie **Status**, **Fortschritt** und **Gestartet**. Vergleichen Sie die übertragenen Bytes mit der Gesamtzahl, statt nur den Fortschrittsring zu lesen.
4. Öffnen Sie bei **Fertig** den ausgewählten Ordner. Prüfen Sie Endnamen und Bytezahl. Bei gleichem Namen kann ein Zusatz wie ` (2)` vor der Endung stehen.
5. Notieren Sie bei **Fehler** den angezeigten Grund. Korrigieren Sie Quelle oder Ziel vor einem neuen Versuch.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Downloadtabelle mit Datei, Status, Fortschritt, Startzeit und je einer Schaltfläche zum Abbrechen oder Ausblenden." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Tabelle aktualisiert aktive Übertragungen. Nach dem Endstatus blendet das X die Zeile aus, statt den Download abzubrechen. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Abbrechen oder eine Zeile ausblenden

Bei aktiven Downloads heißt das X **Download abbrechen**. Nur die startende Person kann es nutzen. Andere Mitglieder erhalten **Only the person who started this download can remove it**. Abbruch und Abschluss können gleichzeitig laufen. Gewinnt die abschließende Registrierung, bleibt der Download fertig und die vollständige Datei erhalten.

Bei **Fertig**, **Fehler** oder **Abgebrochen** heißt dasselbe X **Aus Liste entfernen**. Es blendet nur die Zeile aus. Weder löscht es die fertige Datei noch den gespeicherten Downloaddatensatz. Den Start, den der Download im 24-Stunden-Zähler belegt hat, erhalten Sie dadurch nicht zurück. Löschen Sie eine unerwünschte fertige Datei gesondert über die normalen Dateibedienelemente.

Die Liste zeigt die neuesten **50** nicht ausgeblendeten Downloads dieses Workspaces. Ausblenden lässt sich in der aktuellen UI nicht rückgängig machen. Für diese Zeilen gibt es keine Wiederherstellung.

## Fehlermeldungen und Wiederherstellung

- **Diese Adresse ist nicht zulässig.** oder **Kein direkter Dateilink**: Verwenden Sie eine andere öffentliche HTTPS-Quelle.
- **Dateigröße unbekannt**: Die Quelle lieferte keine nutzbare positive Länge.
- **Datei zu groß**: Die Grenze der gewählten Übertragungsart greift.
- **Nicht genug Speicher**: Kann beim Start oder beim Abschluss auftreten, weil Kapazität erneut geprüft wird.
- **Datei auf dem Quellserver geändert**: Geprüfter Validator oder Größe stimmen nicht mehr. Besorgen Sie eine stabile URL und starten Sie einen neuen Download.
- **Die Verbindung zur Quelle ließ sich nicht herstellen.**: Die Netzwerkwiederholungen sind erschöpft. **Quelle meldet HTTP N** behält den endgültigen HTTP-Code der Quelle.
- **Ziel ist eine gesperrte Sicherung**: Wählen Sie ein anderes bestehendes Ziel. Wiederholen umgeht die Sperre nicht.

Bei gescheiterten oder abgebrochenen Downloads gibt es keine angelegte oder sichtbare Teildatei zum Fortsetzen. dosya versucht, Multipart-Arbeit abzubrechen und ein fertiggestelltes, nicht referenziertes Objekt zu löschen. Fehler dieser Bereinigung werden bewusst abgefangen. Beheben Sie die Ursache und starten Sie neu. Fertige Downloads sind danach von der Quelle unabhängig. Ausblenden beeinflusst den Cloud-Speicher nicht.

## Erwartetes Ergebnis

Der Download erreicht entweder **Fertig** und erzeugt eine vollständige Datei im gespeicherten Ordner oder endet mit einem konkreten Fehler oder Abbruch ohne unvollständige Datei. Ausblenden ändert nur die Verlaufsanzeige. Dateilöschung bleibt eine eigene Aktion.

## Weitere Anleitungen

- [Eine Datei per URL herunterladen](/integrations/remote-download)
- [Speichergrenzen verstehen](/uploading/storage-usage)
