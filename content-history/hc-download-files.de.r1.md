---
{
  "articleId": "hc-download-files",
  "locale": "de",
  "revision": 1,
  "title": "Eine oder mehrere Dateien herunterladen",
  "summary": "Laden Sie eine Cloud-Datei direkt herunter oder wählen Sie Dateien und Ordner für einen oder mehrere ZIP-Datenströme mit festgelegten Größen- und Eintragsgrenzen.",
  "category": "uploading",
  "articleSlug": "download-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-stream.ts und apps/api/src/lib/download-guard.ts geprüft. Exakte Beschriftungen Download und Download ZIP, Sichtbarkeit durch download_files, direkte Einzeldatei gegenüber Archiv-Streaming, Anfragegruppen mit 300 IDs, Clientgrenze von 20 Downloads sowie Server-Archivgrenzen von 10.000 Einträgen und 5 GiB geprüft. Bestehende Screenshots mit aktuellen Aktionen abgeglichen; keine Bilddatei geändert.",
  "related": [
    "hc-navigate-web-app",
    "hc-slow-transfer",
    "hc-storage-usage",
    "hc-large-upload"
  ],
  "keywords": [
    "Datei herunterladen",
    "mehrere Dateien herunterladen",
    "ZIP herunterladen",
    "Ordnerdownload",
    "Browser-Download",
    "Sammeldownload",
    "Download-Berechtigung"
  ],
  "sourceRevision": 3,
  "sourceHash": "6cd3ea0d3affb5f1c89ffdc4c9cbb26941357bc6a0eded31c0829c73627046cc"
}
---
Öffnen Sie **Dateien** im gewünschten Workspace. Eine Einzeldatei wird direkt mit aktuellem Namen heruntergeladen. Ein Ordner oder mehrere gewählte Elemente ergeben einen oder mehrere ZIP-Datenströme. Eine sehr große Auswahl kann auf mehrere ZIP-Dateien verteilt werden.

## Bevor Sie beginnen

- Wählen Sie den Workspace mit den Dateien. Dateisuche, Ordner und Auswahl gelten für den aktiven Workspace.
- Ihre Rolle muss `download_files` enthalten. Ohne diese Berechtigung verbirgt Dosya die Download-Aktionen.
- Prüfen Sie den freien lokalen Gerätespeicher. Die Dosya-Speicherkapazität begrenzt Uploads. Browser und Gerät bestimmen, wo Downloads gespeichert werden können.
- Prüfen Sie die benötigten Dateien und Versionen. Der Download einer älteren Version aus dem Versionsverlauf ist von dem der aktuellen Datei unter Dateien getrennt.
- Nutzen Sie zum Testen von Browserabfragen unbedenkliche Beispiele, besonders auf gemeinsam genutzten Geräten.

## Schritte: Eine Datei herunterladen

1. Öffnen Sie **Dateien** und suchen Sie die Datei per Navigation oder Suche.
2. Prüfen Sie den aktiven Workspace und Ordner in der Seitenleiste und der Pfadleiste.
3. Öffnen Sie das Drei-Punkte-Menü oder per Rechtsklick das Zeilenmenü mit **Herunterladen**.
4. Wählen Sie **Herunterladen**. Der Browser öffnet Dosyas direkte Dateiantwort in einem neuen Tab und übernimmt den Download, sobald er den Anhang empfängt.
5. Folgen Sie der Download-Abfrage des Browsers. Je nach Einstellung fragt er nach einem Ziel oder speichert im eingestellten Downloads-Ordner.
6. Öffnen Sie das lokale Ergebnis und vergleichen Sie Name und Größe mit der Cloud-Datei. Prüfen Sie wichtige Dateien nach dem **Download** anhand einer veröffentlichten Prüfsumme oder mit einer eigenen Integritätsprüfung.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Dosya-Seite Files mit geöffnetem Kontextmenü der Jahresbericht-PDF und sichtbarer Aktion Download unter View." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Öffnen Sie per Rechtsklick oder Drei-Punkte-Menü die Dateiaktionen und wählen Sie <strong>Download</strong>. Workspace, Dateinamen und Inhalte sind lokale Testdaten, die nicht aufbewahrt werden müssen. <a href="/screenshots/download-single-action-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Mehrere Dateien oder Ordner herunterladen

1. Wählen Sie unter Dateien das Kontrollkästchen jeder benötigten Datei oder jedes Ordners. Die Auswahlleiste zeigt die Anzahl.
2. Prüfen Sie vorab die Namen. Beim Archivieren wird ein gewählter Ordner zu seinen herunterladbaren Unterelementen aufgelöst.
3. Wählen Sie **ZIP herunterladen**.
4. Lesen Sie die Bestätigung. Bei einem Archiv erscheint **Ihr ZIP-Archiv wird vom Browser vorbereitet.** Eine aufgeteilte Auswahl meldet **Too many items for one file - arriving as _N_ ZIPs.**
5. Erlauben Sie mehrere Downloads, wenn der Browser fragt und Sie die große Auswahl beabsichtigt haben. Deaktivieren Sie keine Browser-Schutzmaßnahmen für unbekannte Seiten.
6. Warten Sie auf alle angekündigten Archive. Öffnen Sie jedes Ergebnis von **ZIP herunterladen** und vergleichen Sie den Inhalt mit der Auswahl.

<figure class="help-screenshot">
  <a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Seite Files mit zwei gewählten Dateien und Download ZIP in der Sammelauswahlleiste." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Die Auswahlleiste zeigt <strong>2 selected</strong>. Wählen Sie <strong>Download ZIP</strong>, um die gewählten Dateien als ZIP-Datenstrom herunterzuladen. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Eine Datei wird mit ihrem aktuellen Namen heruntergeladen; gewählte Dateien und Ordner erhalten Sie in einem oder mehreren ZIP-Archiven. Die lokalen Dateien lassen sich öffnen. Namen und Größen entsprechen Ihren Erwartungen.

Der Browser-Speicherort ist kein Dosya-Ordner. Verschieben oder Löschen der lokalen Kopie ändert die Cloud-Datei nicht. Der Download entfernt das Original nicht aus Dosya.

Befolgen Sie auf gemeinsam genutzten Geräten nach der Download-Prüfung die [Checkliste zum Entfernen lokaler Kopien](/uploading/download-clean-up-local-copy).

## Grenzen und Berechtigungen

- Jedes vom Server vorbereitete Archiv ist auf 10.000 Einträge und 5 GiB Quelldaten begrenzt. Auch ein Ordner in nur einer Zeile kann eine der Grenzen überschreiten.
- Die Web-App sendet höchstens 300 gewählte IDs pro Archivanfrage und startet höchstens 20 Downloads pro Klick. Ordner können erst danach aufgelöst werden. Auch aufgeteilte Teile müssen daher die Server-Archivgrenzen einhalten.
- Dosya sendet Archivdaten als Datenstrom an den Browser, statt das fertige ZIP in der Seite zwischenzuspeichern. Der Browser bestimmt den endgültigen lokalen Namen und das Ziel.
- Der Browser kann fragen, ob Sie mehrere Downloads zulassen möchten. Werden sie blockiert, kommt eventuell nur ein Teil einer Mehrfach-ZIP-Auswahl an.
- Ohne Download-Berechtigung erhält eine Rolle die Aktion Herunterladen nicht. Eine Datei mit **Nur ansehen** kann eine Vorschau erlauben und den Download verweigern.
- Verborgene, unzugängliche oder gesperrte Elemente haben eigene Zugriffsregeln. Prüfen Sie die Archivinhalte, statt davon auszugehen, dass alle für andere sichtbaren Elemente enthalten sind.
- Dateien unter **Gelöscht** werden über Wiederherstellung oder endgültige Löschung verwaltet, nicht über das normale Download-Menü aktiver Dateien.

## Fehlerbehebung

**Herunterladen fehlt.** Prüfen Sie, ob die Datei in der aktiven Ansicht Dateien liegt und Ihre Rolle die Download-Berechtigung hat. Bitten Sie den Inhaber oder einen Admin, die Rolle und etwaige Ordnerbeschränkungen zu prüfen. Nur-ansehen-Zugriff schließt Downloads gezielt aus, erlaubt aber weiterhin unterstützte Vorschauen.

**Nach Herunterladen erscheint nichts.** Prüfen Sie die Download-Anzeige, die Berechtigungen für Popups oder automatische Downloads, den eingestellten Speicherort und den freien Gerätespeicher. Suchen Sie im Downloads-Ordner den genauen Namen, bevor Sie eine weitere Kopie starten.

**Weniger ZIPs als angekündigt kamen an.** Ein späterer Teil kann eine Archivgrenze überschritten haben oder nicht gestartet sein. Erkennt Dosya den Fehler, nennt es die Anzahl gestarteter Teile. Wählen Sie weniger Elemente und wiederholen Sie nur die fehlende Gruppe.

**Das Archiv ist zu groß oder hat zu viele Einträge.** Halten Sie jedes Archiv unter 5 GiB und 10.000 Einträgen. Öffnen Sie große Ordner und laden Sie kleinere Unterordner oder Dateiauswahlen herunter.

**Die lokale Datei öffnet sich nicht.** Vergleichen Sie ihre Größe mit der Angabe in Dosya und laden Sie sie bei stabiler Verbindung erneut herunter. Behalten Sie beide Kopien, bis klar ist, ob der Download unvollständig oder das Quellformat selbst die Ursache ist.

**Der Browser speichert ohne Nachfrage.** Ändern Sie seinen Download-Speicherort, wenn Sie eine Abfrage wünschen. Dosya sendet die Datei; der Browser bestimmt das lokale Speicherverhalten.

## Häufige Fragen

### Kann ich mehrere Dateien gemeinsam herunterladen?

Ja. Wählen Sie ihre Kontrollkästchen und **ZIP herunterladen**. Eine sehr große Auswahl kann mehrere ZIPs erzeugen oder eine kleinere Auswahl erfordern.

### Kann ich einen ganzen Ordner herunterladen?

Ja. Wählen Sie im Ordnermenü **Herunterladen** oder nehmen Sie ihn in eine Mehrfachauswahl auf. Das ZIP enthält die herunterladbaren Ordnerinhalte.

### Warum speichert mein Browser den Download nicht?

Prüfen Sie die Download-Anzeige, Popup- und Mehrfachdownload-Berechtigungen, den Speicherort und den freien Gerätespeicher. Fehlt Herunterladen, prüfen Sie die Dosya-Zugriffsregeln. Ergibt ein Klick keine gespeicherte Datei, prüfen Sie in der Regel zuerst den Browser.

## Verwandte Anleitungen

- [Navigation in der Web-App](/account/navigate-web-app)
- [Langsamen Upload oder Download beheben](/troubleshooting/slow-transfer)
- [Speichernutzung und abgelehnte Quotenprüfungen verstehen](/uploading/storage-usage)
- [Große Dateien bei verfügbarem Speicher hochladen](/uploading/large-files)
