---
{
  "articleId": "hc-mobile-file-details",
  "locale": "de",
  "revision": 1,
  "title": "Dateidetails und Aktionen auf dem Mobilgerät prüfen",
  "summary": "Öffnen Sie den mobilen Dateieintrag, unterscheiden Sie Vorschau und erweiterte Details und erfahren Sie, welche Zeilen nur bei vorhandenen Daten erscheinen.",
  "category": "files",
  "articleSlug": "mobile-file-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/viewer/ViewerDetails.tsx, apps/mobile/src/viewer/ViewerMoreSheet.tsx, apps/mobile/src/viewer/viewerModel.ts geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus. Gezielte Prüfung der Fußzeilenbeschriftung am 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 verwendet ringLabel aus apps/mobile/src/files/downloadModel.ts:171; die Aktion im Ruhezustand heißt Download, anders als der Save-Ersatz im Videobereich. Verhalten unverändert.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mobile Dateidetails",
    "mobile Dateiwerkzeuge",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "29d24947a90640bc8117d114d828f327288b0854d6c63f5c0b3718acae4bb40a"
}
---
Die mobile Vorschau trennt eine kurze Metadatenzeile vom erweiterten Eintrag **Details**. Unbekannte Felder werden ausgelassen statt als **Unbekannt** dargestellt. Deshalb können zwei Dateien unterschiedliche Zeilen zeigen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" alt="Mobile Dateidetails: Vorschaufenster, Metadatenzeile, Dateidetails-Aktion, erweiterte Zeilen und, falls verfügbar, weitere Dateien desselben Ordners." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile Dateidetails: Öffnen Sie die Datei, lesen Sie die Zusammenfassung und die Sperrkennzeichnung, öffnen Sie **File details**, prüfen Sie vorhandene Zeilen und vor jeder Aktion den gewählten Dateinamen. <a class="workflow-map-full" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Zusammenfassung beginnt mit der Größe und einer verständlichen Angabe zur Dateiart, etwa **JPEG-Bild**, **PDF**, **Markdown** oder **Word-Dokument**. Es folgen gemessene typspezifische Angaben und das Datum des Hinzufügens.

## Schritte

1. Öffnen Sie die Datei unter **Dateien** und prüfen Sie ihren Namen unten in der Vorschau.
2. Lesen Sie die Kennzeichnung neben dem Namen: **Gesperrt** erfordert ein Passwort; **Nur ansehen** erlaubt das Ansehen, verhindert aber das Speichern.
3. Prüfen Sie die Größe, die Art und das Datum des Hinzufügens. Bilder können Abmessungen zeigen, Medien die Dauer, Dokumente Seiten oder Zeilen, Kontakte eine Anzahl und Bücher den Lesefortschritt.
4. Ziehen Sie das untere Fenster nach oben oder wählen Sie im eingeklappten Zustand **Mehr** → **Dateidetails**.
5. Prüfen Sie die vorhandenen Zeilen: **Art**, **Größe**, **Hinzugefügt** und gegebenenfalls **Geändert**, **Hochgeladen von**, **Gespeichert in**, **Version**, **Links** sowie **Dateiendung**.
6. Prüfen Sie Namen und Vorschau erneut, bevor Sie **Herunterladen**, **Link**, **Versionen**, **Mehr** oder eine Löschaktion wählen.

### Regeln für Details

**Geändert** erscheint nur bei Abweichung von **Hinzugefügt**. **Gespeichert in** nennt die Stadt der Speicherregion, keinen Ordnerpfad. **Version** erscheint nur oberhalb von Version 1, **Links** nur bei mindestens einem aktiven Freigabelink.

Wurde die Vorschau aus einer Ordnerliste geöffnet, können unter den erweiterten Details auch Miniaturen unter **In diesem Ordner** erscheinen. Eine Auswahl wechselt die Datei ohne weiteren Eintrag im Zurück-Verlauf. Ein Deep-Link oder Suchtreffer hat diesen Ordnerkontext möglicherweise nicht.

### Aktionen unter Mehr

Das Menü kann **Umbenennen**, **In Ordner verschieben**, **Kopie erstellen**, **Teilen über…**, bei VCF **Auf dem Smartphone wiederherstellen**, **Dateidetails**, bei Office-Formaten **Dokument bearbeiten**, **Kommentare** und **In Papierkorb legen** enthalten. Die Sichtbarkeit hängt von Dateityp, Sperrmodus, aufgeklapptem Zustand und Berechtigungen ab. Wenn Sie ein Live Photo in den Papierkorb verschieben, wird gefragt, ob das zugehörige Video ebenfalls gelöscht werden soll.

## Erwartetes Ergebnis

Der erweiterte Eintrag zeigt für die gewählte Datei alle von der API gelieferten Metadatenwerte. Fehlende Werte bleiben ausgeblendet. Jede Aktion gilt der Datei, deren Name in der Vorschau und im Menü Mehr angezeigt wird.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Duplikate prüfen](/files/review-duplicates)
