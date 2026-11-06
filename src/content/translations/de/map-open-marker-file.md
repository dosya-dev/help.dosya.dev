---
{
  "articleId": "hc-map-open-marker-file",
  "locale": "de",
  "revision": 1,
  "title": "Datei über eine Kartenmarkierung öffnen",
  "summary": "Erkennen Sie Foto-, Datei- und Ordnermarkierungen auf der dosya-Karte. Öffnen Sie das richtige Element im jeweiligen Client und beachten Sie Punktgruppen und ungefähre Positionen.",
  "category": "files",
  "articleSlug": "map-open-marker-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurde der Quellcode lokal anhand von apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/mobile/app/map.tsx und apps/api/src/pages/api/map/pins.ts geprüft. Die Weiterleitung von Markierungen in der Produktion wurde in dieser Fassung nicht getestet.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "Datei aus Kartenmarkierung öffnen",
    "Fotos auf der Karte",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "f4d19c633fd9321ee6ec1d31376d94855b26f9dddc5e6dfd423afc99685a40a7"
}
---
Eine Kartenmarkierung kann ein Rasterbild, einen anderen Dateityp oder einen Ordner darstellen. Prüfen Sie vor dem Öffnen das Symbol und die Positionsquelle, besonders wenn mehrere Uploads an derselben ungefähren Koordinate liegen.

<figure class="help-screenshot"><a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp" alt="Kartenmarkierung öffnen: Unterscheiden Sie Fotovorschaubilder, allgemeine Datei- und Ordnersymbole, ungefähre Positionen und nummerierte Punktgruppen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ordnen Sie das Vorschaubild oder Symbol dem Elementtyp zu. Prüfen Sie anschließend die Vorschau oder den Ordner, statt sich allein auf die Koordinate zu verlassen. <a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Karte** im richtigen Workspace. Setzen Sie bei Bedarf Ordner- oder Datumsfilter.
2. Erkennen Sie die Markierung im Web oder auf dem Desktop: Unterstützte Rasterdateien können ein Vorschaubild zeigen, andere Dateien ein Dateisymbol und Ordner ein Ordnersymbol. Ungefähre Markierungen sind zusätzlich entsprechend gekennzeichnet.
3. Lösen Sie eine nummerierte Punktgruppe zuerst auf. Eine nicht weiter auflösbare Gruppe im Web oder auf dem Desktop öffnet die erste Datei aus der Stichprobe. Diese muss nicht dem sichtbaren Gruppenbild entsprechen.
4. Wählen Sie eine einzelne Markierung aus. Web und Desktop öffnen Dateien in der Vorschau oder **Dateien** mit dem ausgewählten Ordner.
5. Wählen Sie in der Mobile-App eine einzelne Markierung aus. Die App öffnet die Datei- oder Ordnerseite.
6. Prüfen Sie nach dem Öffnen den Namen, den Ordner und die Vorschau. Schließen Sie die Vorschau oder kehren Sie zur Karte zurück, wenn das Element nicht stimmt.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Ansicht: Folgen Sie auf einem iPhone oder Android-Gerät einer einzelnen Kartenmarkierung zur passenden Datei- oder Ordnerseite." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die mobile Karte übergibt ID und Typ des ausgewählten Punkts an die App. Diese öffnet anschließend die Datei- oder Ordnerseite. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine einzelne Dateimarkierung öffnet die zugehörige Datei, eine Ordnermarkierung den entsprechenden Ordner. Das Öffnen verschiebt oder bearbeitet das gespeicherte Element nicht, lädt es nicht herunter und gibt es nicht frei.

Nur für die aktuelle Mitgliedschaft zurückgegebene Elemente erscheinen als Markierungen. Gelöschte, ausgeblendete und vollständig gesperrte Dateien fehlen. Bei Ordnerbeschränkung erscheinen nur Punkte im zugewiesenen Unterbaum.

## Fehlerbehebung

- **Vorschaubild und geöffnete Datei weichen ab.** Wahrscheinlich haben Sie eine nicht weiter auflösbare Punktgruppe statt einer einzelnen Markierung ausgewählt. Web und Desktop wählen das Gruppenbild aus höchstens sechs Stichprobenelementen und öffnen die erste Datei aus der Stichprobe.
- **Eine Punktgruppe nur aus Ordnern bewirkt im Web oder auf dem Desktop nichts.** Vergrößern oder filtern Sie die Karte, bis einzelne Ordnerpunkte erscheinen. Wählen Sie dann das Ordnersymbol aus.
- **Eine Datei hat keine Markierung.** Prüfen Sie EXIF-GPS-Daten oder die Upload-Herkunft, warten Sie ausstehende Scans ab und prüfen Sie, ob die Datei ausgeblendet, gelöscht oder gesperrt ist.
- **Die Position wirkt falsch.** Ungefähre Markierungen geben die Upload-Herkunft wieder. Nutzen Sie sie nur als groben Anhaltspunkt und prüfen Sie nach dem Öffnen die Dateidetails.

## Weitere Anleitungen

- [Dateien auf der Karte erkunden](/files/file-map)
- [Dateien in der Vorschau öffnen](/files/preview-files)
