---
{
  "articleId": "hc-file-map",
  "locale": "de",
  "revision": 1,
  "title": "Dateien auf der Karte erkunden",
  "summary": "Finden Sie Dateien und Ordner anhand von EXIF-Daten oder der Upload-Herkunft auf der dosya-Karte. Nutzen Sie Datums- und Ordnerfilter und beachten Sie Datenschutz und Zugriffsrechte.",
  "category": "files",
  "articleSlug": "file-map",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurde der Quellcode lokal anhand von apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx und apps/web/src/components/map-filter-panel.tsx geprüft. Die Produktionskarte wurde nicht unabhängig abgefragt. Eine begrenzte Quellcodeprüfung am 2026-10-23 anhand von apps/api/src/lib/location/origin.ts und apps/api/src/lib/location/exif.ts bestätigte: Die Koordinatenprüfung schließt das Null-Island-Paar (0,0) aus, nicht jedoch jeden gültigen Breiten- oder Längengrad mit dem Wert null. Das ursprüngliche Datum der vollständigen Artikelprüfung bleibt unverändert. Es wurde keine Produktionskarte abgefragt.",
  "related": [
    "hc-search-files",
    "hc-preview-files"
  ],
  "keywords": [
    "Dateien auf der Karte",
    "Fotos mit Geodaten",
    "Ortsmetadaten",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 7,
  "sourceHash": "2c4e75f99da34f2c859372639f23daa01b33f9a9b3ecf89d28f1110b43da6539"
}
---
Die Karte zeigt die zurückgegebenen Datei- und Ordnermarkierungen innerhalb des aktuellen Workspace und des zugewiesenen Ordnerbereichs. Dateien erhalten ihre Koordinaten entweder exakt aus den Bildmetadaten oder ungefähr aus der Upload-Herkunft. Ordnerkoordinaten stammen immer aus der Upload-Herkunft.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-map-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-map-workflow-map-2026-10-14.webp" alt="Ablauf auf der dosya-Karte: EXIF-GPS-Markierungen von der ungefähren Upload-Herkunft unterscheiden, Scans abwarten sowie Ordner- und Datumsfilter nutzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Unterscheiden Sie vor dem Öffnen mit Zählern und Filtern exakte EXIF-Positionen von ungefährer Upload-Herkunft. <a class="workflow-map-full" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor der Nutzung von Ortsdaten

dosya ermittelt die Upload-Herkunft anhand der Netzwerkstandortdaten, die mit der Uploadanfrage übermittelt werden. Sie ist nur ungefähr und kann den VPN-Ausgang, das Gateway eines Büronetzes oder das Mobilfunknetz statt des Aufnahmeorts der Datei bezeichnen. Findet ein späterer Scan EXIF-GPS-Daten, ersetzen diese exakten Koordinaten die Upload-Herkunft der Datei. Ordner enthalten keine EXIF-Daten und behalten daher die ungefähre Herkunft.

Wenn Sie die Aufzeichnung der Upload-Herkunft für den Workspace deaktivieren, werden IP-basierte Datei- und Ordnermarkierungen von der Karte entfernt. EXIF-Markierungen können weiterhin erscheinen. Fehlende oder ungültige Koordinaten sowie das Paar `(0, 0)` werden nicht gespeichert. Ein gültiger Punkt auf dem Äquator oder Nullmeridian wird nicht allein deshalb verworfen, weil eine Koordinate null ist. Ortsdaten können vertrauliche Reise- und Arbeitsmuster offenlegen. Prüfen Sie vor dem Teilen von Karteninhalten die Quellenangabe.

## Schritte

1. Öffnen Sie **Karte** im richtigen Workspace. Ihre Rolle muss den Aufruf der Dateiseite erlauben, andernfalls meldet die API `You don't have access to the files page`.
2. Die Statuswerte bedeuten: **N mit Ortsangabe** zählt EXIF-GPS-Markierungen, **Ungefähr: N** zählt Markierungen aus der Upload-Herkunft und **N werden geprüft…** zählt Dateien, für die die Ortsextraktion noch aussteht.
3. Aktivieren Sie **Ungefähre Orte anzeigen** im Web oder auf dem Desktop nur, wenn die ungefähre Upload-Herkunft hilfreich ist. Ungefähre Markierungen werden standardmäßig angezeigt. Mit dem Schalter können Sie ihre Anzeige ändern.
4. Wählen Sie im Web über **Alle Ordner** und auf dem Desktop über **Überall** einen Ordner aus. Der Ordner und alle Unterelemente werden einbezogen. Bei einer Ordnerbeschränkung darf der Filter den zugewiesenen Unterbaum nicht verlassen.
5. Wählen Sie bei Bedarf ein Datum unter **Von** oder **Bis**. Im Web gelten UTC-Tagesgrenzen, auf dem Desktop lokale Tagesgrenzen. Dateien werden nach Aufnahmezeit gefiltert oder, falls diese fehlt, nach Uploadzeit. Bei Ordnern gilt die Erstellungszeit.
6. Verschieben oder vergrößern Sie die Karte, bis das gewünschte Gebiet angezeigt wird. Wählen Sie eine Markierung oder Punktgruppe aus und prüfen Sie vor dem Fortfahren den Datei- oder Ordnernamen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Dateivorschau mit Details zur Identität eines über eine Kartenmarkierung geöffneten Elements." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie nach dem Öffnen einer Kartendatei die Vorschaudetails mit der ausgewählten Markierung, damit Sie nahe beieinanderliegende Positionen nicht verwechseln. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Karte beschränkt Koordinaten auf den aktuellen Workspace und den zugewiesenen Unterbaum. Dateimarkierungen enthalten keine gelöschten, ausgeblendeten oder gesperrten Dateien. Ordnermarkierungen enthalten keine gelöschten Ordner und berücksichtigen dieselben Unterbaum- und Datumsfilter. Die Abfrage für Ordner berücksichtigt die Filter für ausgeblendete und gesperrte Dateien nicht. Für Rasterbilder können Vorschaubilder, für andere Dateien und Ordner Symbole angezeigt werden. Dateimarkierungen öffnen die Vorschau, Ordnermarkierungen den Ordner unter **Dateien**.

Antworten der Karte enthalten `Cache-Control: no-store`. Die mobile App behandelt die abgerufene Markierungsabfrage dennoch fünf Minuten lang als aktuell und bietet einfache Markierungen ohne den Filterbereich von Web und Desktop.

## Fehlerbehebung

- Die Meldung **Noch keine Fotos mit Geodaten** oder **Noch keine Dateien oder Ordner mit Ortsangabe** erscheint. Prüfen Sie EXIF-GPS-Daten, die aktivierte Aufzeichnung der Upload-Herkunft und ausstehende Scans.
- Die Meldung **Alle Ortsangaben sind nur ungefähr. Aktivieren Sie oben den Schalter, um sie anzuzeigen.** erscheint. Aktivieren Sie **Ungefähre Orte anzeigen** oder laden Sie ein Bild mit EXIF-GPS-Daten hoch.
- Die Meldung **Keine Markierungen** erscheint nach dem Filtern. Wählen Sie einen umfassenderen Ordner, entfernen Sie eine Datumsgrenze oder wählen Sie **Zurücksetzen**. Auf der Karte setzt **Zurücksetzen** den Ordner sowie **Von** und **Bis** zurück, nicht jedoch den Schalter für ungefähre Positionen.
- Die mobile App meldet **Ihre Karte ließ sich nicht laden.** Prüfen Sie den aktiven Workspace und die Netzwerkverbindung. Wählen Sie dann **Erneut versuchen**.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Dateien in der Vorschau öffnen](/files/preview-files)
