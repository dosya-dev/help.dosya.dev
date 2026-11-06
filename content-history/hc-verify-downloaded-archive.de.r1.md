---
{
  "articleId": "hc-verify-downloaded-archive",
  "locale": "de",
  "revision": 1,
  "title": "Heruntergeladenes Dosya-ZIP-Archiv prüfen",
  "summary": "Prüfen Sie, ob der ZIP-Download abgeschlossen ist, und vergleichen Sie Pfade und Dateizahlen mit der Cloud-Auswahl. Klären Sie vor der Weitergabe Kollisionsnamen und Hinweise auf fehlende Objekte.",
  "category": "uploading",
  "articleSlug": "verify-downloaded-archive",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Archivnamen, Pfadkollisionen und Hinweise auf fehlende Objekte in apps/api/src/lib/archive-entries.ts, apps/api/src/lib/archive-stream.ts und apps/web/src/lib/archive-download.ts geprüft. Nur lokale Repository-Belege; keine produktive Anfrage.",
  "related": [
    "hc-download-selection-archive",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "ZIP-Download prüfen",
    "heruntergeladenes Archiv prüfen",
    "fehlende Archivdatei",
    "Cloud-Sicherung prüfen"
  ],
  "sourceRevision": 6,
  "sourceHash": "1172ccfb95773e88392677f52eccc8dddf715be8e8a8518790572c65933b2b76"
}
---
Prüfen Sie Archive vor der Weitergabe, dem Löschen der Cloud-Quelle oder der Nutzung als Sicherung. **Download gestartet** im Browser bestätigt den Beginn der Archivvorbereitung, nicht den vollständigen Empfang aller Daten im lokalen Speicher.

Dosya liefert den Dateinamen `dosya-download.zip`. Bei mehreren Archiven ordnen Sie jede lokale Kopie anhand der abgeschlossenen Browser-Downloads und Ihrer Checkliste der Quelldateien der jeweiligen Auswahl zu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" alt="Fertiges Dosya-ZIP mit Prüfung von Browser-Endstatus, erwarteten Ordnerpfaden, lesbaren Stichproben und Hinweisen auf fehlende Dateien." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abschluss, Struktur, Anzahl und lesbare Inhalte sind getrennte Prüfungen. Führen Sie alle vier aus, bevor Sie sich auf das Archiv verlassen. <a class="workflow-map-full" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie in der Browser-Download-Liste das zur erwarteten Zeit gestartete Archiv.
2. Warten Sie auf die Fertigmeldung des Browsers.
3. Prüfen Sie, ob es weder gescheitert noch abgebrochen oder blockiert ist. Beheben Sie sonst die genannte Ursache und starten Sie einen neuen Dosya-Archivdownload.
4. Verschieben Sie das fertige ZIP vor dem Entpacken in einen kontrollierten Ordner. Öffnen Sie keine unfertige Kopie aus einem temporären Download-Speicherort.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Ursprüngliche Dosya-Mehrfachauswahl als Vergleichsliste für ein fertiges ZIP-Archiv." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Bewahren Sie die Quellauswahl auf, bis das lokale Archiv alle Vergleiche bestanden hat. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Struktur und Einträge vergleichen

Öffnen Sie das ZIP mit dem Archivbetrachter Ihres Betriebssystems oder einem anderen vertrauenswürdigen Tool, ohne ausführbare Inhalte zu starten. Direkt gewählte Dateien stehen im ZIP-Stamm. Der Pfad eines heruntergeladenen Ordners sollte mit dessen Namen beginnen; untergeordnete Pfade sollten erhalten bleiben.

Vergleichen Sie diese Angaben mit der Quelle:

- Jede direkt gewählte Datei erscheint einmal.
- Jeder gewählte Ordner hat die erwarteten verschachtelten Zweige.
- Typische Dateigrößen sind plausibel und Beispieldokumente öffnen sich.
- Alle in der Sammeldownload-Meldung genannten ZIP-Teile liegen vor.
- Das Archivprogramm meldet weder ein unvollständiges Zentralverzeichnis noch CRC-Fehler oder unerwartetes Dateiende.

Ergeben zwei Quelleinträge denselben Archivpfad, bleiben beide erhalten. Der spätere erhält einen Zusatz wie `name (2).ext`. Das ist Kollisionsbehandlung. Ordnen Sie beide Dateien nach Inhalt oder Größe zu.

## Hinweise im ZIP lesen

Ein Texteintrag namens `MISSING - <original filename>.txt` ist nicht die Originaldatei. Dosya führte sie noch auf, konnte ihr gespeichertes Objekt beim Streaming aber nicht lesen. Versuchen Sie für diese Datei die Aktion **Herunterladen**. Scheitert sie, bewahren Sie den Hinweis auf und nennen Sie dem Support Workspace, sichtbaren Pfad, ungefähren Versuchszeitpunkt und Archivgruppe. Senden Sie nie Passwörter, API-Schlüssel oder Wiederherstellungsschlüssel.

Ein Archiv aus einem Freigabelink, bei dem Fotometadaten entfernt werden, kann stattdessen **`NOT INCLUDED - filename.txt`** enthalten. Dieser Hinweis besagt, dass die Datenschutzeinstellung des Absenders den Versand des Originalformats verhindert hat. Bitten Sie nur dann um einen neuen Link ohne Metadatenentfernung, wenn die Richtlinie des Absenders die Originaldatei erlaubt.

Gesperrte oder verborgene Workspace-Elemente können ohne Hinweis fehlen, wenn Ihr aktueller Zugriff sie nicht erlaubt. Vergleichen Sie mit der sichtbaren, entsperrten Auswahl Ihrer Rolle, nicht mit dem privaten Bestand eines Admins.

## Erwartetes Ergebnis

Der Browser meldet alle geplanten ZIPs als fertig. Jedes Archiv öffnet sich ohne Strukturfehler, erwartete herunterladbare Pfade liegen vor und typische Dateien sind lesbar. Alle Kollisionszusätze oder Hinweise auf fehlende Objekte sind mit der Cloud-Quelle abgeglichen.

## Bei gescheiterter Prüfung

- Lässt sich ein ZIP nicht öffnen oder wird ein unerwartetes Ende gemeldet, ist es unvollständig. Löschen Sie die lokale Kopie und laden Sie es bei wieder stabiler Verbindung erneut herunter.
- Fehlt einer von mehreren Teilen, wählen Sie nur dessen Quellgruppe und erneut **ZIP herunterladen**.
- Bei einer Null-Byte-Datei oder HTML/JSON-Fehlerantwort kehren Sie zu Dosya zurück und beheben die angezeigte Berechtigungs-, Größen- oder Eintragsgrenze.
- Scheitern dieselbe Einzeldatei und ein neues Archiv, lassen Sie den Cloud-Eintrag unverändert, während der Support den Fehler untersucht.

Benennen Sie das geprüfte Archiv erst danach um oder geben Sie es weiter. Entpacken und Prüfen verändern die ursprünglichen Cloud-Dateien nicht.

## Verwandte Anleitungen

- [Ausgewählte Gruppe herunterladen](/uploading/download-selection-archive)
- [Einen Cloud-Ordner herunterladen](/uploading/download-folder-archive)
