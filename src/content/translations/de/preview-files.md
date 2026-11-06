---
{
  "articleId": "hc-preview-files",
  "locale": "de",
  "revision": 1,
  "title": "Dateien ohne separaten Download ansehen",
  "summary": "Öffnen Sie unterstützte Bilder, PDF, Medien, Dokumente, Text, Bücher und Archive im Browser. Nutzen Sie bei fehlender Vorschau den sicheren Ersatzweg.",
  "category": "files",
  "articleSlug": "preview-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Dateiansicht und Web-/API-Quellcode am 2026-10-14 geprüft. Screenshots aus isoliertem lokalem Inhaber-Workspace mit kontrollierten aktuellen API-Testdaten und fiktiven Dateien. Bestätigt: Bilder, Details/Versionen, Vor-/Zurück, Hinweis für unbekannte Formate, Open as text/Download, Videodekodierungsfehler, Text-/Office-Größengrenzen sowie PDF-/Archivzweige. Produktive Konvertierung, sämtliche Browsercodecs und Archivrandfälle nicht erprobt. Aufgabenspezifische Oberflächenkarte aus geprüften Aktionen ergänzt.",
  "related": [
    "hc-search-files",
    "hc-download-files",
    "hc-version-history",
    "hc-contact-support"
  ],
  "keywords": [
    "Dateivorschau",
    "Dateiansicht",
    "PDF-Vorschau",
    "Bildvorschau",
    "Videovorschau",
    "Audiovorschau",
    "Archivvorschau",
    "nicht unterstützte Datei",
    "als Text öffnen"
  ],
  "sourceRevision": 2,
  "sourceHash": "a21f991a75807b9d3225f3667593f48a52164195530ee781f4c4cdc7768f3032"
}
---
Öffnen Sie **Dateien** im richtigen Workspace. Wählen Sie den Dateinamen oder **Ansehen** im Menü. Bei verfügbarem Browserviewer öffnet sich eine überlagerte Ansicht. Die Datei bleibt im Workspace. Das Öffnen erstellt keinen separaten Download und ändert die gespeicherte Datei nicht.

<figure class="help-screenshot"><a href="/screenshots/file-preview-controls-map-2026-10-14.webp"><img src="/screenshots/file-preview-controls-map-2026-10-14.webp" alt="Karte mit vier Schritten: Dateiansicht, Detailbereich, Navigation und Download als Ersatzweg." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Oberflächenkarte: Ansicht öffnen, Formatsteuerungen nutzen, Details prüfen und nur bei Bedarf herunterladen. <a href="/screenshots/file-preview-controls-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie den aktiven Workspace und wählen Sie eine unkritische Beispieldatei.
- Ihre Rolle muss Datei und Ordner öffnen dürfen. Bei vollständiger Sperre kann zuvor das Passwort nötig sein.
- Warten Sie die Vorbereitung ab. PDF und Office können weiteren Code laden oder Dokumente umwandeln.
- Nutzen Sie **Herunterladen**, wenn Browser oder Codec ein Format nicht darstellen können.
- Eine Vorschau ist eine Leseansicht und belegt nicht die vollständige Abbildung aller Funktionen der Quell-App.

## Schritte: Vorschau öffnen und navigieren

1. Öffnen Sie **Dateien** und suchen Sie die Datei.
2. Wählen Sie ihren Namen oder **Ansehen** im Menü.
3. Prüfen Sie den Inhalt in der Mitte. Rechts zeigt **Details** Größe, Typ, Region, hochladende Person, Daten, Herkunft sowie Link- und Kommentaranzahl.
4. Wechseln Sie mit Links-/Rechtspfeil durch die aktuelle Liste. Der Filmstreifen unten zeigt dieselbe Folge.
5. Nutzen Sie bei Bildern Zoom im Kopf, bei Audio/Video die Wiedergabesteuerung. PDF, Archiv, Buch, CSV, Markdown und Text bieten eigene Steuerungen.
6. Laden Sie über das Downloadsymbol die Originalbytes herunter und öffnen Sie die Datei in einer lokalen App.
7. Schließen Sie mit **×** oder Escape.

<figure class="help-screenshot">
  <a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Browseransicht eines fiktiven Bilds Campaign overview mit Zoom, Dateinavigation und Details-Bereich." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Ein unterstütztes Bild öffnet sich in der Mitte. Navigation, Zoom, Download und Details bleiben verfügbar. Namen und Bilder sind fiktive lokale Testdaten. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Unterstützte Formate der aktuellen Ansicht

| Dateifamilie | Aktuelles Browserverhalten |
| --- | --- |
| Bilder | PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO und HEIC/HEIF nutzen die Bildvorschau. HEIC/HEIF kann im Browser dekodiert werden. |
| PDF | Öffnet im dosya-PDF-Reader mit Blättern, Miniaturen und Suche. |
| Video und Audio | Wird bei passendem Browsercodec eingebettet wiedergegeben. Eine bekannte Endung garantiert keine Dekodierung in jedem Browser. |
| Office | DOCX, XLSX, PPTX und weitere gelistete Office-/OpenDocument-Formate können PDF-Vorschau und **Im Editor öffnen** bieten. |
| Text und Code | Unterstützte Formate zeigen Text, kleinere mit Syntaxhervorhebung. Markdown, CSV und TSV haben strukturierte Ansichten. |
| Bücher und Kontakte | EPUB, MOBI, AZW3, FB2, CBZ und vCard haben eigene Reader. |
| Archive und Datenträgerabbilder | ZIP, ISO und unterstützte IMG öffnen eine Eintragsansicht. Andere Archive können zum Download führen. |

Unterstützung heißt hier: Die Ansicht kennt einen Weg für das Format. Die tatsächliche Vorschau hängt weiter von gültigen Bytes, der Medienunterstützung des Browsers, dem Umwandlungsdienst, der Größe und den Berechtigungen ab.

## Schritte: Ersatzweg bei nicht unterstützter Datei

1. Öffnen Sie die Datei.
2. Lesen Sie die Karte in der Mitte. Bei unbekanntem Typ meldet sie fehlende Vorschau.
3. Wählen Sie **Als Text öffnen** nur bei plausiblen Textdaten. Binärdaten können unlesbare Zeichen zeigen. Die Datei wird nicht geändert.
4. Wählen Sie **Herunterladen** und öffnen Sie das Original in einer passenden App.
5. Vergleichen Sie bei unerwarteten Fehlern Endung und echten Inhaltstyp. Testen Sie vor einer Meldung einen anderen aktuellen Browser.

<figure class="help-screenshot">
  <a href="/screenshots/preview-unsupported-file-2026-10-12.webp"><img src="/screenshots/preview-unsupported-file-2026-10-12.webp" alt="dosya-Vorschau für eine fiktive PSD mit Preview isn't available for this file type sowie Open as text und Download." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Bei nicht unterstütztem Format bleiben Details sichtbar. Text- und Downloadaktionen ersetzen eine leere Ansicht. <a href="/screenshots/preview-unsupported-file-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Unterstützte Dateien erscheinen ohne separaten Download im Browser. Die Ansicht nennt die aktuelle Datei, bietet passende Lese- oder Wiedergabesteuerungen und Navigation durch die aktuelle Liste.

Ohne eingebettete Vorschau bietet dosya **Herunterladen** und bei unbekannten Formaten gegebenenfalls **Als Text öffnen**.

## Vorschaugrenzen und Berechtigungen

- Text, Markdown, CSV und TSV sind auf 2 MB begrenzt. Größere Textdateien bieten einen Download an. Syntaxhervorhebung gilt nur für kleinere Inhalte, auch wenn reiner Text noch angezeigt werden kann.
- Umgewandelte Office-PDF-Dateien über 20 MB werden nicht eingebettet. Auch Fehler des Dokumentdiensts führen zum Ersatzweg.
- Audio und Video hängen vom Browsercodec ab. MP4, MOV, MKV oder Audioendungen benennen Container, garantieren aber keine Dekodierung ihrer Streams.
- Archive umfassen ZIP, ISO und unterstützte Datenträgerabbilder. ZIP-artige Bücher nutzen den Buchreader. RAR, 7z, TAR und GZ gelten hier nicht als durchsuchbar.
- Sichtbarkeit, Ordnerbeschränkung und Sperren gelten weiter. Die Vorschau umgeht keinen Zugriffsschutz.
- Die Vorschau wandelt das Original nicht um. Herunterladen oder Umbenennen ändern dessen Format nicht.

## Fehlerbehebung

**Die Vorschau ist nicht verfügbar.** Nutzen Sie **Herunterladen** und die ursprüngliche App. Bei möglichem Text ist **Als Text öffnen** ein reiner Leseversuch, der unlesbare Binärdaten zeigen kann.

**Eine Textdatei ist zu groß.** Die Browser-Textansicht endet bei 2 MB. Laden Sie die Datei herunter und nutzen Sie einen Editor für größere Dateien.

**Ein Video öffnet, spielt aber nicht.** Der Browser kann den Codec nicht dekodieren. Laden Sie es herunter und nutzen Sie einen Player mit mehr Codecs, etwa VLC.

**Office bleibt bei Vorschau wird vorbereitet und fällt zurück.** Warten Sie kurz und versuchen Sie es einmal erneut. Nutzen Sie sonst **Im Editor öffnen** oder **Herunterladen**. Melden Sie Typ, ungefähre Größe, Zeitpunkt und bereinigten Fehlertext an den Support.

**Die Vorschau ist unvollständig oder anders als die Quell-App.** Nutzen Sie für layoutkritische Freigaben, die Bearbeitung, Makros, eingebettete Objekte und App-Sonderfunktionen die Original-App.

**Die Ansicht fragt nach einem Sperrpasswort.** Nutzen Sie das über Ihren Workspace-Prozess erhaltene Datei- oder Ordnerpasswort. Senden Sie es nicht im Support-Ticket.

## Häufige Fragen

### Entsteht durch Vorschau eine Datei im Downloads-Ordner?

Nein. Der Browser lädt Darstellungsdaten. Ein normaler lokaler Download entsteht erst mit **Herunterladen**.

### Kann ich PDF, Videos und ZIP-Archive ansehen?

Ja. PDF nutzt den dosya-Reader, passende Videos spielen eingebettet und ZIP öffnet die Archivansicht. Codecs und Archivinhalte können trotzdem einen Ersatzweg erfordern.

### Kann ich in der Vorschau bearbeiten?

Die Ansicht dient vor allem dem Lesen. Manche Bilder, Videos, Texte und Office-Dateien bieten die Aktion Bearbeiten. Das ist ein separates Verfahren, das eine neue Version speichert.

## Weitere Anleitungen

- [Dateien im richtigen Workspace suchen](/files/search-files)
- [Eine oder mehrere Dateien herunterladen](/uploading/download-files)
- [Frühere Dateiversion wiederherstellen](/files/version-history)
- [Support mit nützlichen Angaben kontaktieren](/troubleshooting/contact-support)
