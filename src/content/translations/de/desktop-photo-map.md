---
{
  "articleId": "hc-desktop-photo-map",
  "locale": "de",
  "revision": 1,
  "title": "Die Fotokarte in der Desktop-App öffnen",
  "summary": "Öffnen Sie die Karte des aktiven Workspaces. Unterscheiden Sie GPS- und ungefähre Positionen, behandeln Sie Scan- oder Hintergrundkartenfehler und öffnen Sie Dateien oder Ordner.",
  "category": "desktop",
  "articleSlug": "desktop-photo-map",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts und apps/desktop/tests/e2e/map.spec.ts geprüft. Bestätigt: EXIF/IP-Quellen, Einstellung zur Upload-Herkunft, Zähler, Leer-/Hintergrundkartenstatus, erster Ausschnitt, Klickziele und reiner Lesezugriff. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Desktop-Fotokarte",
    "Desktop: Karte, Duplikate und Medien",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "715f051dfa1b54aa714d79e834913c8885a67ebe5c5f3aaff3dd7ac4c0f43fa9"
}
---
Die Desktop-**Karte** zeigt für den aktiven Workspace verfügbare Positionen. GPS-Fotometadaten erzeugen exakte Markierungen. Bei aktivierter Erfassung der Upload-Herkunft können Upload-IP-Daten ungefähre Datei- oder Ordnerpositionen erzeugen. Die Karte zeigt diese standardmäßig.

<figure class="help-screenshot"><a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp" alt="Workspace-Map mit exakten GPS-Markierungen, ungefähren Upload-Positionen, Zählern und Leerzuständen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Statusanzeige zeigt GPS- und ungefähre Positionen sowie noch laufende Positionsprüfungen im aktiven Workspace. <a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Melden Sie sich an, wählen Sie den gewünschten Workspace und **Karte** in der Desktop-Navigation. Die Karte liest zugängliche Positionsdaten. Das Öffnen der Karte ergänzt keine GPS-Metadaten, verschiebt keine Dateien und ändert keinen Upload-Verlauf.

## Schritte

1. Lesen Sie die Statusanzeige, etwa **2 mit Ortsangabe**, **Ungefähr: 3** und **1 werden geprüft…**.
2. Lassen Sie **Ungefähre Orte anzeigen** an, um erfasste Upload-IP-Positionen einzubeziehen. Schalten Sie es für reine GPS-Elemente aus. Der Schalter stellt keine ungefähren Daten wieder her, die die Workspace-Einstellung zur Upload-Herkunft nicht erfasste.
3. Die Karte richtet sich automatisch auf den ersten Ergebnissatz aus. Der erste Ausschnitt ist auf Zoomstufe 12 begrenzt, damit die Umgebung nah beieinanderliegender Markierungen sichtbar bleibt.
4. Wählen Sie eine Dateimarkierung für deren Dateiansicht. Eine Ordnermarkierung führt zum Ordner unter **Dateien**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Workspace-Navigation mit Ziel Map und Rückweg Files." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Eine Dateimarkierung öffnet die Dateiansicht. Eine Ordnermarkierung führt zur Ordnerposition unter Files zurück. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Exakte Koordinaten stammen aus EXIF-Daten. Ungefähre Koordinaten können dagegen das Upload-Netzwerk statt des Entstehungsorts des Inhalts zeigen. Beachten Sie dies, bevor Sie eine Markierung als Beleg für die Position einer Person werten.

## Erwartetes Ergebnis

Zugängliche Elemente mit Positionsdaten erscheinen für den gewählten Workspace. Eine Markierung öffnet die zugehörige Datei oder den Ordner, ohne sie zu ändern.

## Fehlerbehebung

**„Kartenhintergrund derzeit nicht verfügbar. Markierungen funktionieren weiterhin.“** heißt: Hintergrundkarte ausgefallen, interaktive Markierungen nutzbar.

**„Noch keine Fotos mit Geodaten“** erscheint ohne Positionen. Bei laufender Verarbeitung erscheinen stattdessen **„Noch keine Dateien oder Ordner mit Ortsangabe“** und **„Dateien werden auf Ortsangaben geprüft…“**. Sind ungefähre Positionen verborgen, kann auf **„Keine Markierungen“** folgen: **„Alle Ortsangaben sind nur ungefähr. Aktivieren Sie oben den Schalter, um sie anzuzeigen.“**

Fehlen ungefähre Markierungen oder Ordner, prüfen Sie die aktivierte Erfassung der Upload-Herkunft dieses Workspaces. Ausschalten schließt IP-Datensätze aus der Karte aus. Der Schalter für ungefähre Positionen filtert nur von der API gelieferte Datensätze.

## Verwandte Anleitungen

- [Die Karte erkunden](/files/file-map)
- [Duplikate prüfen](/files/review-duplicates)

