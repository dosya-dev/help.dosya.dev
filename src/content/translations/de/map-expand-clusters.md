---
{
  "articleId": "hc-map-expand-clusters",
  "locale": "de",
  "revision": 1,
  "title": "Punktgruppen auf der Karte auflösen",
  "summary": "Vergrößern Sie dichte Punktgruppen. Erfahren Sie, wie Zoomstufen und identische Koordinaten in den dosya-Clients funktionieren, und öffnen Sie die richtige Datei oder den richtigen Ordner.",
  "category": "files",
  "articleSlug": "map-expand-clusters",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurde der Quellcode lokal anhand von apps/web/src/lib/map-cluster.ts, apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx und apps/mobile/src/map/mapHtml.generated.ts geprüft. Punktgruppen wurden in der Produktion nicht erneut abgefragt.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "Punktgruppen auf der Karte auflösen",
    "Fotos auf der Karte",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "52e1d69d7daaa4cb9a4e17650d479a4af23f8625992b3f2503b44dff105a44d9"
}
---
Die Karte fasst nahe beieinanderliegende Koordinaten zusammen, damit in dichten Gebieten nicht Hunderte Markierungen überlappen. Die Zahl zeigt, wie viele Elemente zur Punktgruppe gehören. Werte über 999 werden auf volle Tausender wie `1k` abgekürzt.

<figure class="help-screenshot"><a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp"><img src="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp" alt="Punktgruppe auflösen: Wählen Sie eine nummerierte Markierung, vergrößern Sie die Karte und beachten Sie Punkte mit identischen Koordinaten." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie eine nummerierte Punktgruppe aus, um die Karte zu vergrößern. Nutzen Sie das Ausweichverhalten, wenn mehrere Elemente dieselben Koordinaten haben und sich nicht trennen lassen. <a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Karte** und suchen Sie eine Markierung mit einer Anzahl über eins.
2. Wählen Sie die Punktgruppe aus. dosya berechnet die nächste Auflösungsstufe und verschiebt die Karte dorthin. Auf Mobilgeräten dauert die Animation 350 Millisekunden.
3. Wiederholen Sie den Vorgang, solange sich die Punktgruppe weiter auflösen lässt. Der Radius beträgt 60 Pixel. Ab Zoomstufe 16 werden keine weiteren Auflösungsstufen berechnet.
4. Wählen Sie bei einzelnen Markierungen das gewünschte Vorschaubild, Datei- oder Ordnersymbol aus.
5. Wenn sich eine Punktgruppe nicht weiter auflösen lässt, haben ihre Elemente dieselben Koordinaten oder liegen bei Zoomstufe 16 weiterhin innerhalb eines Radius von 60 Pixeln. Web und Desktop öffnen dann die erste Datei aus den Stichprobenelementen. Sind darin nur Ordner enthalten, geschieht nichts. Die Mobile-App öffnet das erste einzelne Element, eine Datei oder einen Ordner.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Ansicht: Wählen Sie eine Punktgruppe. Die Karte schwenkt zur Auflösungsstufe; anschließend können Sie eine einzelne Markierung öffnen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Auf Mobilgeräten werden trennbare Punktgruppen durch eine Kartenbewegung von 350 ms aufgelöst. Die ausgewählte Einzelmarkierung öffnet die Datei- oder Ordnerseite. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Beim Vergrößern entstehen kleinere Punktgruppen und einzelne Markierungen. Web und Desktop wählen das Gruppenbild aus höchstens sechs Stichprobenelementen aus und bevorzugen verfügbare Vorschaubilder von Rasterfotos. Eine Punktgruppe, deren Elemente alle auf der ungefähren Upload-Herkunft beruhen, kann zusammenbleiben, wenn sie dieselben Netzwerkkoordinaten haben.

Die Auswahl einer Punktgruppe ändert weder Koordinaten noch Dateiinhalte. Je nach Plattformverhalten folgt darauf nur eine Kartenbewegung oder das Öffnen eines Elements.

## Fehlerbehebung

- **Die Punktgruppe löst sich trotz wiederholten Vergrößerns nicht auf.** Die Elemente haben dieselben Koordinaten oder liegen bei Zoomstufe 16 weiterhin innerhalb eines Abstands von 60 Pixeln. Nutzen Sie das Ausweichverhalten Ihrer Plattform oder suchen Sie unter **Dateien** nach Ordner und Name.
- **Eine Punktgruppe nur aus Ordnern lässt sich im Web oder auf dem Desktop nicht öffnen.** Das Ausweichverhalten sucht in der Stichprobe nach einer Datei. Vergrößern Sie die Karte, ändern Sie Ordner- oder Datumsfilter oder öffnen Sie den Ordner unter **Dateien**.
- **Die erwartete Markierung fehlt in der Gruppe.** Entfernen Sie enge Datumsgrenzen oder wählen Sie einen umfassenderen Ordner. Ausgeblendete, gelöschte und gesperrte Dateien fehlen in den Kartendaten.
- **Ungefähre Uploads sammeln sich an einem Punkt.** Deaktivieren Sie im Web oder auf dem Desktop **Ungefähre Orte anzeigen**, um nur EXIF-GPS-Markierungen einzublenden.

## Weitere Anleitungen

- [Dateien auf der Karte erkunden](/files/file-map)
- [Dateien in der Vorschau öffnen](/files/preview-files)
