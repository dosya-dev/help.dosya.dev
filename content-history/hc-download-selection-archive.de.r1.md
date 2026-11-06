---
{
  "articleId": "hc-download-selection-archive",
  "locale": "de",
  "revision": 1,
  "title": "Ausgewählte Dateien als ZIP-Archive herunterladen",
  "summary": "Nutzen Sie ZIP herunterladen für eine gemischte Dateiauswahl. Erfahren Sie, wann Dosya mehrere Archive erstellt und wie Sie Größen-, Mengen- oder Berechtigungsfehler beheben.",
  "category": "uploading",
  "articleSlug": "download-selection-archive",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Auswahlaktionen, Aufteilung, Meldungen und Archiv-Streaming in apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts und apps/api/src/pages/api/files/download-archive.ts geprüft. Nur lokale Repository-Belege; keine produktive Anfrage. Gezielte Quellprüfung am 2026-10-23: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts und apps/api/src/lib/workspace-do/repo/gates.ts geprüft. ZIP berücksichtigt persönliche Freigaben übergeordneter Ordner, schließt aber Dateien mit eigenem view_only/full_lock-Modus immer aus. Das Entsperren einer Dateivorschau ändert diesen gespeicherten Modus nicht. Ursprünglicher Prüftermin des vollständigen Artikels beibehalten; kein produktiver Download.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "ausgewählte Dateien herunterladen",
    "ZIP herunterladen",
    "mehrere ZIP-Downloads",
    "Cloud-Datei herunterladen"
  ],
  "sourceRevision": 7,
  "sourceHash": "c2c552bd418a37fdb38a8d07639e679570ff45859331eb335528f218053470f5"
}
---
Nutzen Sie **ZIP herunterladen**, um mehrere ausgewählte Dateien oder Ordner gemeinsam lokal herunterzuladen. Dosya überträgt jedes Archiv als Datenstrom an den Browser, statt das gesamte ZIP im Arbeitsspeicher der Seite aufzubauen.

Die Aktion erscheint nur mit **download_files** in Ihrer Workspace-Rolle. Gesperrte und verborgene Inhalte werden beim Archivieren nicht offengelegt: Nicht herunterladbare Dateien oder Teilbäume werden ausgelassen, ohne ihre Namen anzuzeigen. Entsperren Sie zulässige passwortgesperrte übergeordnete Ordner, bevor Sie deren zulässige Inhalte wählen. Der eigene Modus **Passwort** oder **Nur ansehen** einer Datei schließt sie auch dann aus, wenn Sie persönlich ihre Vorschau entsperrt haben. Für die Aufnahme ins ZIP muss eine berechtigte verwaltende Person diese Dateisperre gezielt entfernen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" alt="Ausgewählte Dosya-Dateien, gefolgt von Download ZIP, Archivvorbereitung im Browser und Prüfung aller erwarteten Einträge." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie die gewünschten Zeilen, starten Sie Download ZIP und prüfen Sie das Archiv, bevor Sie Cloud-Kopien freigeben oder löschen. <a class="workflow-map-full" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien** und wechseln Sie zum Workspace und Ordner mit den Elementen.
2. Wählen Sie jede Datei oder jeden Ordner. Die Sammelaktionsleiste zeigt die Anzahl.
3. Prüfen Sie die markierten Namen und wählen Sie **ZIP herunterladen**.
4. Lesen Sie die Bestätigung. Bei einem Archiv erscheint **Download gestartet** mit „Your ZIP is being prepared by the browser.“ Bei größerer Auswahl kann „Too many items for one file - arriving as *N* ZIPs.“ erscheinen.
5. Prüfen Sie in der Browser-Download-Liste, ob jedes geplante ZIP vollständig heruntergeladen wird.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Ansicht Files mit mehreren ausgewählten Zeilen und Download ZIP in der Sammelaktionsleiste." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Die Sammelaktionsleiste sendet gewählte Datei- und Ordner-IDs an den Archivdownload. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wann mehrere ZIPs entstehen

Bis zu **300 ausgewählte IDs** passen in eine Browser-Download-Anfrage. Größere Auswahlen werden in Teile mit höchstens 300 IDs geteilt. Ordner- und Dateiteile bleiben getrennt. Eine Aktion startet höchstens **20 Downloads**.

Wären mehr als 20 Teile nötig, startet nichts. **Download-Problem** nennt die benötigte Anzahl und die Höchstgrenze 20. Entfernen Sie einen Teil der Auswahl, laden Sie den Rest herunter und wiederholen Sie den Vorgang für die entfernten Elemente.

Jedes ZIP unterliegt weiter den Servergrenzen: höchstens **10.000 enthaltene Dateien** und **5 GiB** Quelldaten pro Archiv. Ein gewählter Ordner zählt mit allen herunterladbaren Dateien seiner Ordnerstruktur. So kann er eine der Grenzen überschreiten, obwohl er nur eine Auswahlzeile belegt.

## Inhalt des ZIPs

Direkt gewählte Dateien stehen im Archivstamm. Bei gewählten Ordnern bleibt deren Name in den enthaltenen Dateipfaden erhalten. Leere Unterordner haben keinen ZIP-Eintrag. Bei gleichen Pfaden erhält der Name des späteren Eintrags eine Nummer wie `report (2).pdf`, statt die erste Kopie zu ersetzen. Dosya liefert den Anhangsnamen `dosya-download.zip`.

## Abgelehnte oder unvollständige Auswahl korrigieren

- **„Too many files to archive at once (max 10000)“**: Wählen Sie weniger Ordner oder laden Sie einen großen Teilbaum separat herunter.
- **„Archive too large (max 5 GiB)“**: Teilen Sie die Elemente in kleinere Gruppen mit insgesamt unter 5 GiB Quelldaten.
- **„You don't have download permission“**: Bitten Sie einen Workspace-Admin um eine Rolle mit Berechtigung für Datei-Downloads. Ein erneuter Versuch umgeht die Rollenbeschränkung nicht.
- **„No items found“**: Laden Sie die Ansicht Dateien neu. Die IDs sind eventuell nicht mehr auflösbar oder alle angefragten Inhalte in Ihrer Ansicht verborgen oder gesperrt.
- **„This folder/file is outside the folder you're confined to“**: Kehren Sie in den Ihrer Mitgliedschaft zugewiesenen Ordner zurück und wählen Sie Inhalte innerhalb dieser Grenze.
- **„Nothing to download - the selection contains no files“**: Wählen Sie Zeilen mit herunterladbaren Dateien.
- **Nur einige Teil-Downloads gestartet**: **Download-Problem** nennt Anzahlen, keine gescheiterten IDs. Wiederholen Sie anhand Ihrer Checkliste der ausgewählten Elemente bekannte kleinere Gruppen und prüfen Sie die Pfade, um lokale Duplikate zu vermeiden.

## Erwartetes Ergebnis

Jedes geplante ZIP wird im Browser vollständig heruntergeladen. Öffnen Sie alle mit einem vertrauenswürdigen Archivprogramm. Vergleichen Sie die Pfade mit den aus der Auswahl erwarteten herunterladbaren Dateien und öffnen Sie mindestens eine Datei aus jedem enthaltenen Unterordner. Verschwindet ein Objekt während des Streamings aus dem Speicher, steht `MISSING - <original filename>.txt` an seiner Stelle. Laden Sie das Original einzeln herunter und kontaktieren Sie den Support, falls auch das scheitert.

## Verwandte Anleitungen

- [Einzelne Dateien herunterladen](/uploading/download-files)
- [Archiv vor der Weitergabe prüfen](/uploading/verify-downloaded-archive)
