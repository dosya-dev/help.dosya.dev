---
{
  "articleId": "hc-google-takeout-import",
  "locale": "de",
  "revision": 1,
  "title": "Fotos und Dateien aus Google Takeout importieren",
  "summary": "Importieren Sie Google-Takeout-ZIP-Dateien in dosya, erhalten Sie Alben, Datum und Orte, wählen Sie ein Ziel und setzen Sie einen unterbrochenen Import fort.",
  "category": "integrations",
  "articleSlug": "google-takeout-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-storage-usage",
    "hc-media-preview"
  ],
  "keywords": [
    "fotos und dateien aus google takeout importieren",
    "Google Takeout"
  ],
  "sourceRevision": 1,
  "sourceHash": "700d90827e27a7658d5fec1c24aaf1d63e7ee0cb9309f8e85d0b95615593842d"
}
---
Der Google-Takeout-Import liest ZIP-Dateien von Ihrem Computer und lädt deren Inhalt zu dosya hoch. Google-Photos-Alben werden zu Ordnern. Für Fotos können die von Google gelieferten Aufnahmedaten und Orte übernommen werden.

## Export vorbereiten

1. Öffnen Sie Google Takeout und wählen Sie Google Photos, Google Drive oder beides.
2. Wählen Sie **.zip** als Exportformat. Die Importseite von dosya empfiehlt Teile von **50 GB**, damit weniger Einzeldateien entstehen.
3. Laden Sie alle Teile des Exports auf Ihren Computer. Lassen Sie die ZIP-Dateien unverändert. Das gilt auch für die Metadatendateien, die Google neben Fotos liefert.
4. Prüfen Sie den [verfügbaren Speicher](/uploading/storage-usage) im Ziel-Workspace und Ihre Berechtigung zum Hochladen.

Wählen Sie alle Teile zusammen aus. Foto und Angaben zu Datum oder Ort können in verschiedenen Teilen liegen. Die Warnung vor fehlenden Teilen erkennt Lücken zwischen nummerierten Teilen, aber nicht, ob der letzte Teil fehlt. Vergleichen Sie Ihre Auswahl mit dem vollständigen heruntergeladenen Export.

## Schritte: Dateien wählen und starten

1. Wählen Sie den Ziel-Workspace und öffnen Sie **Integrationen → Google Takeout**.
2. Wählen Sie **Dateien auswählen** oder ziehen Sie alle ZIP-Dateien auf **Takeout-Dateien hier ablegen**.
3. Warten Sie, bis die Archive gelesen wurden. Prüfen Sie **Inhalt** und den geschätzten Speicherbedarf. Ergänzen Sie fehlende Archive mit **Hinzufügen** oder entfernen Sie eine falsche Datei mit **Datei entfernen**.
4. Lassen Sie **Aufnahmedatum der Fotos übernehmen** aktiviert, um Datumsangaben und verfügbare Ortsangaben aus den Google-Metadaten zu importieren.
5. Lassen Sie **Albumfotos nur einmal speichern** aktiviert, damit eine passende Kopie im Jahresordner ausgelassen wird, wenn das Foto auch in einem Album liegt. Deaktivieren Sie die Option, wenn Sie beide Kopien möchten.
6. Wählen Sie **Ziel: Google Takeout**, falls Sie einen übergeordneten Ordner festlegen möchten. Darin erstellt der Import einen Ordner **Google Takeout**.
7. Wählen Sie **Import starten** und lassen Sie den Tab während des Imports geöffnet.

Die Ordner aus den Archiven bleiben unter **Google Takeout** erhalten, einschließlich Drive-Ordnern und Albumnamen. Die Dublettenprüfung für Alben betrifft passende Kopien in Alben und den Jahresordnern **Photos from**. Sie entfernt nicht zwingend alle Dubletten in Ihrer Bibliothek oder zwischen verschiedenen Alben.

## Datum und Ort

Die Datumsoption steuert zugleich die Übernahme von Ortsangaben aus den Google-Metadaten. Fotos ohne brauchbare Metadaten können trotzdem hochgeladen werden. Bei fehlenden oder beschädigten Angaben können ursprüngliches Datum oder Ort fehlen. Die Metadatendateien von Google Photos werden nicht als eigene Dateien hochgeladen.

Öffnen Sie nach dem Import die [Medienvorschau](/files/media-preview-controls). Prüfen Sie einige Fotos, deren Datum und Ort Sie kennen. Ein erfolgreicher Upload bestätigt für sich genommen nicht, dass alle Metadaten übernommen wurden.

## Pausieren oder fortsetzen

Wählen Sie **Pause**, um nach Abschluss der bereits laufenden Übertragungen anzuhalten. Wählen Sie **Fortsetzen**, um weiterzumachen.

Wenn der Tab geschlossen oder der Import unterbrochen wird, kehren Sie im selben Browser zurück. Wählen Sie dieselben ZIP-Dateien, denselben Workspace und denselben übergeordneten Ordner. Starten Sie den Import erneut. Dabei werden Dateien übersprungen, die während des unterbrochenen Laufs als abgeschlossen erfasst wurden. Nach dem Löschen der Browserdaten, einem Browserwechsel oder einer Änderung des Ziels kann dieser Fortschritt möglicherweise nicht wiederverwendet werden.

Nach einem vollständigen Import wird der Fortsetzungsdatensatz gelöscht. Wenn Sie denselben Export erneut auswählen, beginnt ein neuer Import. Prüfen Sie vorher den Zielordner.

## Ergebnis prüfen

Unter **Import abgeschlossen** prüfen Sie die Zahl importierter Dateien, übernommene Datumsangaben und übersprungene Dubletten. Wenn Dateien nicht importiert wurden, wählen Sie **Liste zeigen** für Namen und Gründe. Mit **Ordner öffnen** prüfen Sie die Dateien, mit **Neuer Import** wählen Sie einen weiteren Export.

Wird ein Archiv als beschädigt oder unvollständig gemeldet, laden Sie diesen Teil erneut herunter. Stoppt der Import wegen Speicherplatz, Berechtigungen oder einer verlorenen Sitzung, beheben Sie das gemeldete Problem vor **Fortsetzen**.

## Erwartetes Ergebnis

Der Ordner Google Takeout enthält den Inhalt der ausgewählten Archive. Die Abschlussansicht zeigt importierte Dateien, übernommene Datumsangaben, übersprungene Dubletten und zu prüfende Fehler.

## Weitere Anleitungen

- [Speichernutzung und Kontingent prüfen](/uploading/storage-usage)
- [Steuerung für Bild-, Audio- und Videovorschauen nutzen](/files/media-preview-controls)
