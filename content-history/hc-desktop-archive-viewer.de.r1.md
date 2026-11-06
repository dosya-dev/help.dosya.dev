---
{
  "articleId": "hc-desktop-archive-viewer",
  "locale": "de",
  "revision": 1,
  "title": "Archive in der Desktop-App durchsuchen",
  "summary": "Durchsuchen Sie ZIP-, ISO- und IMG-Archive ohne vollständiges Entpacken. Sehen Sie unterstützte Einträge an und speichern Sie Ordner mit bis zu 500 Dateien in Dosya.",
  "category": "desktop",
  "articleSlug": "desktop-archive-viewer",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/desktop/src/renderer/lib/archive-tree.ts, apps/desktop/src/renderer/lib/archive-save.ts, apps/api/src/lib/archive-entries.ts, apps/desktop/src/renderer/components/files/ArchiveViewer.test.tsx, apps/desktop/src/renderer/lib/archive-tree.test.ts und apps/desktop/src/renderer/lib/archive-save.test.ts geprüft. Bestätigt: unterstützte Container und Komprimierungsverfahren, 2-MiB-Textgrenze, Anzeigegrenze von 200.000 Zeichen, Ordnerspeichergrenze von 500 Dateien und Fehlertexte. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "Desktop-Archivansicht",
    "Desktop-Dateiansicht",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6bddba2521e2416142200782207e2b130558578ee6536e5539fd60ca7a439fcc"
}
---
Die Desktop-Archivansicht listet ZIP-Dateien und ISO/IMG-Datenträgerabbilder, ohne den ganzen Container zuerst in einen lokalen Ordner zu entpacken. Beim Durchsuchen werden Inhalte nur gelesen. **Diese Datei herunterladen**, **In dosya speichern** und **Alles in dosya speichern** haben jeweils eigene Auswirkungen.

<figure class="help-screenshot"><a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp" alt="Archivbaum für ZIP oder Datenträgerabbild mit Eintragsvorschau, Download und Aktionen zum Speichern in Dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Durchsuchen Sie Einträge ohne vollständiges Entpacken. Wählen Sie dann bewusst einen lokalen Download oder eine neue Cloud-Kopie. <a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie eine zugängliche `.zip`-, `.iso`- oder `.img`-Datei. EPUB und CBZ nutzen stattdessen die Leseansicht. Die ZIP-Vorschau unterstützt Methode 0 (unkomprimiert) und 8 (Deflate). Verschlüsselte Einträge bleiben gelistet, lassen sich aber nicht öffnen.

## Schritte

1. Öffnen Sie das Archiv. Prüfen Sie Eintragszahl und Archivgröße. Ordner sind zunächst eingeklappt, damit große Bäume nicht auf einmal aufklappen.
2. Klappen Sie den benötigten Ordner auf und wählen Sie einen Eintrag. Für lesbare Bild-, Video-, Audio- und PDF-Dateien sowie unterstützte Texte ist eine Vorschau verfügbar.
3. Texte dürfen unkomprimiert höchstens **2 MiB** groß sein. Die Anzeige endet nach **200.000 Zeichen**. Die Eintragsanfrage verarbeitet dennoch den ganzen gewählten Eintrag.
4. Wählen Sie **Diese Datei herunterladen**, um den Eintrag über den Speichern-Dialog des Betriebssystems zu schreiben.
5. Wählen Sie **In dosya speichern** für einen Eintrag oder **Alles in dosya speichern** für einen Ordner. Wählen Sie ein Ziel im aktiven Workspace. Ein Ordner darf höchstens **500 Dateien** zum Speichern enthalten. Neue Cloud-Kopien belegen Speicher und lassen sich später wie normale Dateien löschen.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Mediathek mit Quellarchiv und ausdrücklich gespeicherten entpackten Kopien." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Gespeicherte Einträge erscheinen erst nach einer ausdrücklichen Aktion Save to dosya als eigenständige Cloud-Dateien. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Abschlussmeldung nennt die Zahl gespeicherter, übersprungener und gescheiterter Einträge sowie gegebenenfalls einen Abbruch. Bloßes Auflisten oder Ansehen erzeugt keine entpackten Cloud-Dateien.

## Erwartetes Ergebnis

Der Baum zeigt sichere indizierte Einträge, ohne den ganzen Container zu entpacken. Ausdrückliches Speichern erzeugt neue Dosya-Elemente am gewählten Ziel. Ein Download erzeugt nur lokale Dateien.

## Fehlerbehebung

Bei Status 422 zeigt die Ansicht **„Diese Datei ist keine gültige ZIP-Datei“** oder die entsprechende Datenträgerabbild-Meldung. Bei 413 erscheint **„Archiv ist zu groß für die Inhaltsliste.“**, bei anderen Indexfehlern **„Archiv ließ sich nicht öffnen.“** Nutzen Sie **Datei herunterladen**, wenn der Container nicht unterstützt oder beschädigt ist.

Ein zu großer Ordner zeigt **„Dieser Ordner enthält … Dateien. Speichern Sie kleinere Ordner (bis zu 500) oder laden Sie das Archiv herunter.“** Verschlüsselte Einträge und nicht unterstützte ZIP-Komprimierung erfordern ein anderes Archivprogramm zum Entpacken.

## Verwandte Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Dateivorschau nutzen](/files/preview-files)

