---
{
  "articleId": "hc-free-browser-tools",
  "locale": "de",
  "revision": 2,
  "title": "Kostenlose Browser-Tools von dosya nutzen",
  "summary": "Sechs kostenlose Tools unter dosya.dev/tools: Fotometadaten entfernen, Prüfsummen prüfen sowie RAID-Kapazität, Downloadzeiten und Videogrößen berechnen. Ohne Konto und ohne Upload.",
  "category": "files",
  "articleSlug": "free-browser-tools",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: src/lib/tools/registry.ts, src/pages/tools/index.astro, src/pages/tools/exif-remover.astro, src/pages/tools/checksum-calculator.astro, src/pages/tools/raid-calculator.astro, src/pages/tools/download-time-calculator.astro, src/pages/tools/file-size-converter.astro, src/pages/tools/video-file-size-calculator.astro und src/components/tools/ToolInvite.astro. Die Tools wurden für diese Anleitung nicht im Browser ausgeführt, und das Verhalten offline wurde nicht getestet.",
  "related": [
    "hc-create-link",
    "hc-large-upload",
    "hc-nas-backup"
  ],
  "keywords": [
    "kostenlose Datei-Tools",
    "EXIF-Entferner",
    "Prüfsummenrechner",
    "RAID-Rechner",
    "Dateigrößenrechner"
  ],
  "sourceRevision": 2,
  "sourceHash": "b8b4f88823012de60087a39692245f1f1afd8678e167170a7ba7161e0f6db081"
}
---
Unter [dosya.dev/tools](https://dosya.dev/tools/) bieten wir einige kostenlose Tools an. Sie beantworten schnelle Fragen rund um Dateien, Fotos und Speicher und funktionieren ohne Anmeldung und ohne Tageslimit.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" alt="Vier Schritte: dosya.dev/tools öffnen, ein Tool auf derselben Seite nutzen, die Dateien bleiben im Browser, das Ergebnis herunterladen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Tools brauchen kein Konto, und Dateien, die Sie ablegen, verlassen Ihren Browser nie. <a class="workflow-map-full" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ihre Dateien bleiben auf Ihrem Gerät

Zwei Tools verarbeiten eine Datei: der EXIF-Entferner und der Prüfsummenrechner. Beide lesen die Datei direkt im Browser-Tab. Die Datei wird nie an dosya oder an Dritte gesendet.

Die anderen vier sind Rechner. Sie geben Zahlen ein, und es wird überhaupt nichts hochgeladen. Jede Rechnerseite zeigt auch die verwendete Formel, damit Sie das Ergebnis nachprüfen können.

## Die sechs Tools

### EXIF-Entferner

Der [EXIF-Entferner](https://dosya.dev/tools/exif-remover/) zeigt, was ein Foto über Sie verrät, und gibt Ihnen dann eine Kopie ohne diese Angaben.

- Ziehen Sie ein oder mehrere JPEG-, PNG- oder WebP-Fotos auf die Seite. HEIC-Fotos vom iPhone werden noch nicht unterstützt, exportieren Sie sie also zuerst als JPEG.
- Für jedes Foto wird aufgelistet, was gefunden wurde, etwa Kamera, Datum und GPS-Position. Ist eine Position vorhanden, öffnet **See the location on a map** sie auf einer öffentlichen Kartenseite.
- Wählen Sie **Download clean copy**. Die neue Datei behält den Originalnamen mit dem Zusatz **-clean**. Bei mehreren Fotos speichert **Download all clean copies** sie zusammen.
- Das Bild wird nicht neu kodiert, die Qualität bleibt also gleich. Farbprofil und Ausrichtung bleiben erhalten. Eingebettete Vorschaubilder, Herstellerdaten und zusätzliche Daten nach dem Bild, etwa das Video in einem Bewegungsfoto, werden entfernt.
- Ein Foto darf bis zu 200 MB groß sein.

Was im Bild selbst sichtbar ist, etwa ein Straßenschild, kann das Tool nicht verbergen.

### Prüfsummenrechner

Der [Prüfsummenrechner](https://dosya.dev/tools/checksum-calculator/) bestätigt, dass ein Download vollständig und unverändert ist.

- Ziehen Sie eine beliebige Datei auf die Seite. Die Seite berechnet MD5, SHA-1, SHA-256 und SHA-512.
- Fügen Sie den Ihnen genannten Wert in **Compare with a checksum you were given** ein. Groß- und Kleinschreibung sowie Leerzeichen spielen keine Rolle.
- Für Dateien über 2 GB gibt es nur MD5, weil die SHA-Werte die ganze Datei im Arbeitsspeicher brauchen.
- Nehmen Sie nach Möglichkeit SHA-256. MD5 und SHA-1 erkennen einen beschädigten Download, lassen sich aber gezielt fälschen.

### RAID-Rechner

Der [RAID-Rechner](https://dosya.dev/tools/raid-calculator/) berechnet, wie viel Speicher ein Verbund bietet. Wählen Sie RAID 0, 1, 5, 6, 10 oder JBOD, die Anzahl der Laufwerke und die Größe jedes Laufwerks. Er zeigt den nutzbaren Speicher, den Anteil für die Redundanz und wie viele Laufwerke ausfallen dürfen. Die Ergebnisse erscheinen in TB und TiB.

RAID hält ein NAS am Laufen, wenn ein Laufwerk ausfällt. Eine Sicherung außer Haus ersetzt es nicht.

### Download-Zeitrechner

Der [Download-Zeitrechner](https://dosya.dev/tools/download-time-calculator/) schätzt, wie lange eine Übertragung dauert. Geben Sie die Dateigröße und Ihre Verbindungsgeschwindigkeit in kbps, Mbps, Gbps oder MB/s ein. Er funktioniert für Uploads ebenso wie für Downloads und vergleicht gängige Leitungsgeschwindigkeiten.

### Dateigrößenrechner

Der [Dateigrößenrechner](https://dosya.dev/tools/file-size-converter/) rechnet zwischen Bytes, KB, MB, GB, TB und PB sowie den binären Einheiten KiB bis PiB um. Alle Einheiten aktualisieren sich während der Eingabe. Er erklärt auch, warum eine neue 1-TB-Festplatte nur etwa 931 GB anzeigt.

### Videogrößenrechner

Der [Videogrößenrechner](https://dosya.dev/tools/video-file-size-calculator/) schätzt, wie groß ein Video wird. Wählen Sie Auflösung, Bildrate, Codec und Länge. Zu den Codecs gehören H.264, H.265, AV1 und ProRes. Für einen genaueren Wert können Sie auch eigene Video- und Audiobitraten eingeben.

## Schritte: Tool verwenden

1. Rufen Sie [dosya.dev/tools](https://dosya.dev/tools/) auf und wählen Sie auf der gewünschten Karte **Open tool**.
2. Ziehen Sie eine Datei hinein oder füllen Sie die Felder aus. Die Ergebnisse erscheinen auf derselben Seite.
3. Laden Sie beim EXIF-Entferner die bereinigte Kopie vor dem Verlassen der Seite herunter. Nach dem Schließen des Tabs bleibt nichts gespeichert.

## Erwartetes Ergebnis

Sie erhalten die Antwort oder die bereinigte Datei im Browser. In Ihrem dosya-Konto erscheint nichts, weil die Tools davon getrennt sind.

## Ergebnisse mit dosya nutzen

- **Bereinigtes Foto ablegen.** Laden Sie die bereinigte Kopie wie jede andere Datei hoch. Wenn Sie Fotos per Link teilen, entfernt die Einstellung **Remove photo metadata.** diese Angaben auch für Empfänger. Siehe [Freigabelink erstellen](/sharing/create-link).
- **Großen Upload planen.** Nutzen Sie den Download-Zeitrechner und lesen Sie dann unter [Große Dateien hochladen](/uploading/large-files), womit Sie rechnen können.
- **NAS sichern.** Wenn Sie einen Verbund berechnet haben, folgen Sie der [Anleitung zur NAS-Sicherung](/integrations/nas-backup), um eine Kopie außer Haus zu sichern.

Jede Tool-Seite endet mit einer Einladung, ein kostenloses Konto zu erstellen. Das ist freiwillig, und die Tools funktionieren ohne Konto genauso.

## Weitere Anleitungen

- [Sicheren Freigabelink erstellen](/sharing/create-link)
- [Sehr große Datei hochladen](/uploading/large-files)
- [Synology-, QNAP- oder ASUSTOR-NAS sichern](/integrations/nas-backup)