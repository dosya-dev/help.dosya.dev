---
{
  "articleId": "hc-mobile-preview-ebook",
  "locale": "de",
  "revision": 1,
  "title": "E-Books in der mobilen Dosya-App lesen",
  "summary": "Lesen Sie unterstützte E-Books am gespeicherten Stand weiter, nutzen Sie Inhalt, Suche, Darstellung und Lesezeichen und beheben Sie Download- oder Darstellungsfehler.",
  "category": "files",
  "articleSlug": "mobile-preview-ebook",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/mobile/src/files/format.ts, apps/mobile/app/file/[id]/read.tsx, apps/mobile/src/reader/BookReader.tsx, apps/mobile/src/reader/ReaderMenu.tsx, apps/mobile/src/reader/TocSheet.tsx, apps/mobile/src/reader/SearchSheet.tsx, apps/mobile/src/reader/ThemesSheet.tsx, apps/mobile/src/reader/readerPrefs.ts, apps/mobile/src/reader/reader-page/main.js, apps/mobile/src/reader/bookCache.ts geprüft. Das Verhalten in Produktion wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Mobile E-Book-Vorschau",
    "Mobile Dokumentvorschau",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "9be71b3dcb8bb08fecffce07c696ee94195055af4f4939725a21e998730841ab"
}
---
Dosyas mobile Leseansicht unterstützt EPUB, MOBI, AZW, AZW3, CBZ und FB2. CBR wird nicht unterstützt, da die integrierte Leseansicht dessen RAR-Container nicht öffnen kann.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" alt="Mobile E-Book-Leseansicht: Buchcover, Read oder Continue reading, Download-Vorbereitung, Seitennavigation, Lesemenü und Prüfung des gespeicherten Fortschritts." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile E-Book-Leseansicht: unterstütztes Buch öffnen, **Read** oder **Continue reading** wählen, Vorbereitung abwarten, Seiten umblättern, Lesewerkzeuge nutzen und Fortschritt prüfen. <a class="workflow-map-full" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Dateiansicht zeigt ein erzeugtes Cover und **Lesen**. Sobald ein Fortschritt gespeichert ist, zeigt sie den gerundeten Prozentwert und ändert die Schaltfläche in **Weiterlesen**.

## Schritte

1. Öffnen Sie ein unterstütztes E-Book. Prüfen Sie Dateiname, Format, Größe und Sperrkennzeichnung.
2. Tippen Sie auf **Lesen** oder **Weiterlesen**. Warten Sie auf Download und Vorbereitung.
3. Bei ausgeblendeten Bedienelementen blättern Sie durch Tippen ins linke oder rechte äußere Viertel des mittleren Seitenbereichs. Das Tippen in die Mitte blendet die Bedienelemente ein.
4. Öffnen Sie das Lesemenü für **Inhalt**, **Suchen**, **Leseinstellungen**, Teilen und Lesezeichen.
5. Springen Sie über Inhalt oder einen Suchtreffer weiter. Lesen Sie so weit, dass eine neue Position samt Prozentwert gespeichert wird.
6. Schließen Sie das Buch und öffnen Sie es erneut. Prüfen Sie die gespeicherte Position und das erwartete Lesezeichen bzw. den Fortschritt.

### Funktionen der Leseansicht

Die Suche für Buchformate startet ab zwei eingegebenen Zeichen. PDF- und Klartextansicht bieten sie nicht. Über Inhalt erreichen Sie das Inhaltsverzeichnis und gespeicherte Lesezeichen. Darstellung und Schriftgröße bleiben buchübergreifend erhalten. Die kleine und die große **A**-Taste ändern die Größe in 10-Prozentpunkt-Schritten von 70 % bis 200 % und stoppen an diesen Grenzen. Eine Suche im ganzen Buch liefert höchstens 100 Fundstellen. Verfeinern Sie die Suche, wenn die gesuchte Passage in dieser begrenzten Liste fehlt.

Externe Links öffnen sich nur bei einer als sicher eingestuften URL im Systembrowser. Teilen übergibt die lokale Datei aus dem Cache an den Teilen-Dialog des Betriebssystems.

### Download, Cache und Fehler

Uneingeschränkte Bücher nutzen den gemeinsamen, größenbegrenzten Datei-Cache. Dieselbe Version kann ohne erneuten Download geöffnet werden. Bücher mit reinem Lesezugriff bleiben lesbar, ihr temporärer lokaler Pfad wird beim Schließen freigegeben. Vollständig gesperrte Bücher ohne Entsperrtoken führen zu den Dateidetails zurück.

Bei einem Netzwerkfehler beim Download erscheinen die Fehlermeldung und **Erneut versuchen**. Stürzt der WebView-Renderer ab oder lehnt der Buchparser die Datei ab, zeigt die Einblendung **Buch ließ sich nicht öffnen.** sowie **Wiederholen**, **Buch schließen** und **Dateidetails**.

## Erwartetes Ergebnis

Das unterstützte Buch öffnet sich an der gespeicherten Position. Navigation und Lesewerkzeuge reagieren. Lesezeichen und Fortschritt bleiben nach dem Schließen erhalten. Für eingeschränkte Dateien gelten ihre Sperr- und temporären Cache-Regeln.

## Verwandte Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Auf dem Mobilgerät herunterladen](/files/mobile-download-file)

