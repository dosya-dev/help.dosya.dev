---
{
  "articleId": "hc-desktop-map-clusters",
  "locale": "de",
  "revision": 1,
  "title": "Eine Foto-Punktgruppe auf dem Desktop aufklappen",
  "summary": "Öffnen Sie dichte Punktgruppen auf der Desktop-Karte. Beachten Sie Zoomgrenze 16, Zähler und das Verhalten bei identischen Koordinaten.",
  "category": "desktop",
  "articleSlug": "desktop-map-clusters",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/desktop/src/renderer/lib/map/map-pins.ts und apps/desktop/tests/e2e/map.spec.ts geprüft. Bestätigt: 60-Pixel-Radius, maximale Gruppierungszoomstufe 16, Aufklappen, Ersatzverhalten bei identischen Punkten, sechs Beispielobjekte, kompakte Zähler und Markierungen nur im Kartenausschnitt. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Desktop-Kartenpunktgruppen",
    "Desktop: Karte, Duplikate und Medien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "0c2661b46c2555955bba403bacd92d5ba237361fe1d69994e05b6f431aedbf1c"
}
---
Die Desktop-Karte bündelt nahe beieinanderliegende Markierungen zu Punktgruppen und bleibt so übersichtlich. Sie nutzt einen **Radius von 60 Pixeln** bis Zoomstufe **16**. Beim Verschieben oder Zoomen wird für den sichtbaren Kartenausschnitt neu berechnet.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" alt="Desktop-Map-Punktgruppe beim Aufklappen zu einzelnen Markierungen, mit Ersatzverhalten bei identischen Koordinaten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Auswahl einer Punktgruppe zoomt hinein, bis sich Markierungen trennen oder bei identischen Koordinaten ersatzweise eine Datei öffnet. <a class="workflow-map-full" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie **Karte** mit mindestens zwei sichtbaren, nahen Elementen mit Positionsdaten. Bei aktiviertem **Ungefähre Orte anzeigen** können Punktgruppen exakte EXIF-Positionen und ungefähre Upload-IP-Positionen enthalten.

## Schritte

1. Suchen Sie eine nummerierte Punktgruppe. Zahlen bis 999 erscheinen vollständig, größere verkürzt in Tausendern. So wird 1.000 als **1k** angezeigt.
2. Wählen Sie die Punktgruppe. Wenn sich ihre Elemente trennen lassen, zoomt die Karte sanft auf die von Supercluster bestimmte Zoomstufe.
3. Wiederholen Sie dies bis zu einzelnen Markierungen. Eine Dateimarkierung öffnet die Dateiansicht, eine Ordnermarkierung führt zum Ordner.
4. Verschieben Sie die Karte. Nur Markierungen im aktuellen Ausschnitt werden angezeigt. Punktgruppen können sich daher mit Ausschnitt oder Zoom ändern.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Workspace um die Map, auf der gruppierte Markierungen erkundet werden." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Auswahl einer einzelnen Markierung verlässt Map und öffnet die zugehörige Dateiansicht oder Ordnerliste. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine Punktgruppe kann intern bis zu sechs Beispielobjekte nutzen. Falls vorhanden, bevorzugt sie ein Rasterfoto als Titelbild. Diese Auswahl begrenzt nicht die in ihrer Kennzeichnung angezeigte Zahl.

## Erwartetes Ergebnis

Eine normale Punktgruppe klappt zu einzelnen Markierungen auf, ohne Koordinaten oder Dateimetadaten zu ändern. Beim Navigieren werden weiterhin nur Daten gelesen.

## Fehlerbehebung

Elemente mit identischen Koordinaten lassen sich räumlich nicht trennen, selbst an der Gruppierungsgrenze. Enthält eine solche Punktgruppe eine Datei, öffnet die Auswahl bei maximalem Aufklappen ersatzweise die erste Beispieldatei.

Verschwindet eine Punktgruppe beim Zoomen oder Verschieben, kehren Sie zum vorigen Ausschnitt zurück oder setzen Sie aktive Ordner-/Datumsfilter zurück. Das Abschalten ungefährer Positionen kann auch sämtliche Elemente einer Upload-IP-Punktgruppe entfernen.

## Verwandte Anleitungen

- [Die Karte erkunden](/files/file-map)
- [Duplikate prüfen](/files/review-duplicates)

