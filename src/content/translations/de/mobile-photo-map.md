---
{
  "articleId": "hc-mobile-photo-map",
  "locale": "de",
  "revision": 1,
  "title": "Fotos mit Geodaten auf der mobilen Karte erkunden",
  "summary": "Nutzen Sie Workspace-Markierungen und Punktgruppen der mobilen Fotokarte. Beachten Sie den fünfminütigen Daten-Cache und öffnen Sie die richtige Datei oder den Ordner an einer Position.",
  "category": "files",
  "articleSlug": "mobile-photo-map",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/map.tsx, apps/mobile/src/map/api.ts, apps/mobile/src/map/map-page/main.js und apps/mobile/src/map/mapHtml.generated.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Mobile Fotokarte",
    "Mobile Dateiwerkzeuge",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "f36fd3ad8acff0c2c94f5658dd4770913f8b5a1349e71fcb5959f6ca1e92b823"
}
---
Die mobile **Karte** zeigt Workspace-Dateien und -Ordner mit Koordinaten. An die lokale Kartenseite werden nur ID, Längen- und Breitengrad sowie Typ übergeben. Markierungen enthalten keine Dateinamen oder Fotominiaturen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" alt="Fotokarte: Workspace wählen, Punktgruppe vergrößern oder erstes Element nach Typ öffnen, einzelne Markierung öffnen und Datei oder Ordner getrennt prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fotokarte: Prüfen Sie den Workspace, vergrößern Sie eine Punktgruppe oder öffnen Sie ihr erstes geliefertes Element. Prüfen Sie das Ziel je nach gespeicherter Markierungsart als Datei oder Ordner. <a class="workflow-map-full" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Markierungsabfrage betrachtet Cache-Daten 5 Minuten lang als aktuell. Das erlaubt die Wiederverwendung, ist aber kein geplanter Erneuerungstakt. Die Karte passt einmal je Workspace den Ausschnitt an die Markierungen an. Bei neuen Daten bleiben Ihr gewählter Kartenausschnitt und Ihre Zoomstufe erhalten.

## Schritte

1. Prüfen Sie den aktiven Workspace und öffnen Sie **Einstellungen** → **Karte**.
2. Warten Sie auf die Karte und das Ergebnis der Markierungsabfrage. Bei Punkten lesen Sie **Elemente mit Koordinaten: _N_**.
3. Verschieben Sie die Karte und zoomen Sie zum erwarteten Gebiet. Das Antippen einer Punktgruppe vergrößert die Ansicht auch bei unbeschrifteter oder fehlender Grundkarte.
4. Kann eine Punktgruppe wegen der Gruppierungsgrenze nicht weiter vergrößert werden, öffnet das Antippen ihr erstes geliefertes Element: Datei oder Ordner.
5. Tippen Sie auf eine einzelne Positionsmarkierung. Die gespeicherte Markierungsart bestimmt Datei- oder Ordneransicht.
6. Prüfen Sie bei Dateien Name, Vorschau und Details, bei Ordnern Titel und Inhalt, bevor Sie handeln.

### Verhalten von Punktgruppen

MapLibre gruppiert nahe Koordinaten mit einem Radius von 60 Pixeln. Bei hohem Zoom bleiben Elemente an exakt gleichen Koordinaten untrennbar. Das Antippen öffnet dann das erste Gruppenelement nach dessen gespeicherter Art, mit einer Dateiansicht oder einem Ordner als Ziel. Kehren Sie zur Karte zurück oder prüfen Sie andere Elemente über die Dateiliste.

Die Ansicht zählt eingezeichnete Markierungen, nicht die Serveraufteilung GPS/ungefähr/ausstehend. **Noch keine Fotos mit Geodaten** heißt: Die erfolgreiche Abfrage lieferte keine Markierungen. **Ihre Karte ließ sich nicht laden.** heißt: Workspace- oder Netzwerkanfrage scheiterte; **Erneut versuchen** ist verfügbar.

### Fehlende Grundkarte oder neue Uploads

Dosya prüft die Grundkarte getrennt. Fehlen Kartenkacheln, zeigt es einen einfarbig hellen oder dunklen Hintergrund und weiter Koordinaten. Neu hochgeladene oder gescannte Positionen starten keinen Fünfminutentimer. Sind die Cache-Daten der Abfrage veraltet, kann späteres Öffnen der Karte neue Daten laden. Nach einem Anfragefehler ruft **Erneut versuchen** die Markierungsabfrage sofort erneut auf.

## Erwartetes Ergebnis

Die Karte zeigt Elemente des aktiven Workspace mit Koordinaten, vergrößert gewöhnliche Punktgruppen und öffnet beim Antippen die passende Datei oder den Ordner. Fehlende Beschriftungen, Miniaturen oder Kacheln verhindern die Navigation über Markierungen nicht.

## Verwandte Anleitungen

- [Mobile Dateien durchsuchen](/files/mobile-browse-files)
- [Duplikate prüfen](/files/review-duplicates)
