---
{
  "articleId": "hc-large-folder-download",
  "locale": "de",
  "revision": 1,
  "title": "Download eines großen Cloud-Ordners aufteilen",
  "summary": "Prüfen Sie, ob große Dosya-Ordner die Archivgrenzen von 10.000 Dateien und 5 GiB einhalten, teilen Sie sie sicher auf und beheben Sie nur teilweise gestartete ZIP-Downloads.",
  "category": "uploading",
  "articleSlug": "large-folder-download",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Streaming, Grenzen pro Archiv, zeitliche Abfolge mehrerer Teile und genaue Wiederherstellungsmeldungen in apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts und apps/api/src/lib/archive-stream.ts geprüft. Nur lokale Repository-Belege; keine produktive Anfrage.",
  "related": [
    "hc-download-folder-archive",
    "hc-slow-transfer"
  ],
  "keywords": [
    "großen Ordner herunterladen",
    "ZIP-Download aufteilen",
    "5 GiB Archivgrenze",
    "Cloud-Speicher exportieren"
  ],
  "sourceRevision": 6,
  "sourceHash": "fcf238ac655988e0f588c7d77912518dc3d0d1cfcefa99b74ccaa53a657fa5b3"
}
---
Dosya sendet Ordner-ZIPs direkt an den Browser. Archivdaten sammeln sich daher vor dem Speichern nicht auf der Seite Dateien an. Für große Ordnerstrukturen gelten trotzdem zwei Obergrenzen pro Archiv: **10.000 enthaltene Dateien** und **5 GiB** Quelldaten.

Die Fünf-Gibibyte-Grenze wird vor dem Streaming geprüft. Der Browser kann mehr lokalen Speicher benötigen, weil ZIP und entpackte Kopie Platz brauchen. Prüfen Sie vor einem großen Export den verfügbaren lokalen Speicher.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" alt="Großer Dosya-Ordner, aufgeteilt in kleinere Teilbäume mit jeweils unter 10.000 Dateien und 5 GiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie Unterordner als feste Gruppen, wenn der gesamte übergeordnete Ordner nicht in ein Archiv passt. <a class="workflow-map-full" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien**, suchen Sie den übergeordneten Ordner und prüfen Sie bei Bedarf dessen Größe oder Elementzahl unter **Info**.
2. Wählen Sie im Ordnermenü **Herunterladen**.
3. Beobachten Sie die Download-Anzeige des Browsers. Die Antwort kommt als Datenstrom `dosya-download.zip`. An der dortigen Fortschrittsanzeige erkennen Sie zuverlässig den Abschluss.
4. Öffnen und prüfen Sie nach Abschluss die Ordnerstruktur im ZIP, bevor Sie eine weitere Kopie erstellen.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Auswahl in Files zum Herunterladen großer Unterordner als getrennte ZIP-Archive." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Bei getrennter Auswahl von Unterordnern hat jedes ZIP seine eigene Größen- und Eintragsgrenze. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zu großen Ordner aufteilen

Bei **„Archive too large (max 5 GiB)“** im temporären Antwort-Tab kehren Sie zum übergeordneten Ordner zurück und laden Unterordner separat herunter. Bei **„Too many files to archive at once (max 10000)“** teilen Sie nach Unterordnern, bis jeder angefragte Baum höchstens 10.000 herunterladbare Dateien enthält.

Enthält ein Ordner viele lose Dateien, wählen Sie überschaubare Gruppen und **ZIP herunterladen**. Der Browser-Client übermittelt höchstens **300 gewählte IDs** pro Anfrage. Eine Sammelaktion startet bis zu **20 ZIPs**. Benötigt sie mehr Teile, wird sie vor jedem Download-Start abgelehnt.

Führen Sie eine schriftliche Checkliste mit Unterordnernamen oder Auswahlbereichen. Alle Archive erhalten vom Server den Namen `dosya-download.zip`. Benennen Sie lokale Kopien daher erst nach der Fertigmeldung des Browsers entsprechend ihrer Quellgruppe.

## Fortschritt mehrerer Teile verstehen

Benötigt eine Sammelauswahl mehrere ZIPs, startet Dosya sie versetzt und nennt sofort die geplante Anzahl: **„Too many items for one file - arriving as N ZIPs.“** Die Erfolgsmeldung bestätigt gestartete Anfragen, aber noch keine vollständig gespeicherten ZIP-Inhalte.

Ergibt ein Teil eine Fehlerseite statt eines Anhangs, meldet **Download-Problem** schließlich, wie viele geplante Downloads begannen und wie viele nicht vorbereitet werden konnten. Gescheiterte IDs nennt es nicht. Arbeiten Sie die Checkliste der Quellgruppen in kleineren Gruppen ab und vergleichen Sie die Pfade fertiger ZIPs, damit lokale Duplikate erkennbar bleiben.

## Andere Hindernisse beheben

- **No items found**: Laden Sie den Ordner neu. Entfernte, unzugängliche, verborgene und gesperrte Inhalte können dieselbe neutrale Antwort ergeben.
- **Meldung zu leerem Ordner**: Unter dem angefragten Baum gibt es keine Dateidaten. Laden Sie einen anderen Unterordner herunter, statt denselben zu wiederholen.

## Erwartetes Ergebnis

Für jede Gruppe der Checkliste liegt ein fertiges ZIP-Archiv innerhalb beider Grenzen vor. Erstellen Sie einen lokalen übergeordneten Ordner und entpacken Sie jede Gruppe darin. Vergleichen Sie Unterordnerpfade mit Dosya. Prüfen Sie nummerierte Namen bei Kollisionen und Hinweise `MISSING - <original filename>.txt`. Behalten Sie die Cloud-Quelle, bis alle Gruppen geöffnet werden können und je eine Stichprobe aus jedem entpackten Zweig lesbar ist.

## Verwandte Anleitungen

- [Ordner als ZIP herunterladen](/uploading/download-folder-archive)
- [Fehlerbehebung bei langsamen Übertragungen](/troubleshooting/slow-transfer)
