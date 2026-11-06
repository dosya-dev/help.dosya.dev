---
{
  "articleId": "hc-map-filter-files",
  "locale": "de",
  "revision": 1,
  "title": "Dateien auf der Karte filtern",
  "summary": "Filtern Sie die Webkarte nach Ordnern, einem UTC-Datumsbereich und ungefähren Positionen, ohne Metadaten oder die Hauptdateiliste zu ändern.",
  "category": "files",
  "articleSlug": "map-filter-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurde der Quellcode lokal anhand von apps/web/src/components/map-filter-panel.tsx, apps/web/src/pages/map.tsx, apps/api/src/pages/api/map/pins.ts und apps/api/src/lib/location/origin.ts geprüft. Das Verhalten in der Produktion wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "Kartendateien filtern",
    "Fotos auf der Karte",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "983869d7744a6da7e03d75bffc408b90b290186cbe95b6d35a8f77461bbffbc3"
}
---
Die Browserkarte begrenzt Markierungen nach Ordner und Datum. Ungefähre Positionen lassen sich getrennt ein- und ausblenden. Die Filter wirken sich nur auf die Kartenantwort aus. Sie ändern weder Dateien noch die Seite **Dateien**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" alt="Übersicht in vier Schritten: Karte öffnen, einen unterstützten Datumsfilter setzen, passende Markierungen prüfen und die Karte neu laden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht zeigt, wie Sie die Karte öffnen, einen unterstützten Datumsfilter wählen, die aktualisierten Markierungen prüfen und die Ansicht neu laden. <a class="workflow-map-full" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Filterverhalten**

Ohne Zugriff auf die Dateiseite meldet die API **You don't have access to the files page**. Bei einer Ordnerbeschränkung können Mitglieder nur innerhalb des ihnen zugewiesenen, erreichbaren Unterbaums filtern. Die Ordnerauswahl umfasst auch Unterelemente. Die Angaben **Von** und **Bis** schließen die UTC-Tagesgrenzen ein, die von der lokalen Mitternacht abweichen können.

## Schritte

1. Öffnen Sie **Karte** in der Web-App. Notieren Sie die Zähler **N mit Ortsangabe**, **Ungefähr: N** und, falls angezeigt, **N werden geprüft…**.
2. Öffnen Sie über **Alle Ordner** den Dialog **Karte nach Ordner filtern**. Wählen Sie einen zulässigen Ordner aus und klicken Sie auf **Ordner übernehmen**. Der Filter umfasst auch verschachtelte Unterelemente.
3. Legen Sie bei Bedarf mit **Von** oder **Bis** einen Datumsbereich fest. Der Server wertet beide Grenzen einschließlich und in UTC aus.
4. Deaktivieren Sie **Ungefähre Orte anzeigen**, wenn nur eingebettete GPS-Koordinaten angezeigt werden sollen. Die Upload-Herkunft ist nur ungefähr und kann ein VPN oder Gateway statt des Aufnahmeorts wiedergeben.
5. Warten Sie, bis die Kartenantwort neu geladen wurde; sie wird nicht im HTTP-Cache gespeichert. Vergleichen Sie die Zahl der Markierungen mit dem gewünschten Ordner und Datumsbereich.


**Zurücksetzen und prüfen**

**Zurücksetzen** setzt den Ordner sowie **Von** und **Bis** zurück. **Ungefähre Orte anzeigen** bleibt unverändert. Prüfen Sie diesen Schalter daher separat. Wenn alle Positionen nur ungefähr sind und der Schalter deaktiviert ist, zeigt die Karte die Meldungen **Keine Markierungen** sowie **Alle Ortsangaben sind nur ungefähr. Aktivieren Sie oben den Schalter, um sie anzuzeigen.** an.

Gelöschte, ausgeblendete und gesperrte Dateimarkierungen fehlen. Ordnermarkierungen folgen eigenen Sichtbarkeitsregeln und belegen nicht, dass alle Unterdateien lesbar sind. Während eines ausstehenden Scans kann vorübergehend **Noch keine Dateien oder Ordner mit Ortsangabe** zusammen mit **Dateien werden auf Ortsangaben geprüft…** erscheinen. Alle Filter lassen sich rückgängig machen. Sie ändern weder Koordinaten noch Aufnahmedaten, Ordnerzugehörigkeit oder gespeicherte Bytes.

## Erwartetes Ergebnis

Die Webkarte zeigt nur Punkte im ausgewählten, zugänglichen Unterbaum und im einschließlich gewählten UTC-Datumsbereich. Ungefähre Punkte richten sich nach dem separaten Schalter.

## Weitere Anleitungen

- [Dateien auf der Karte erkunden](/files/file-map)
- [Dateien in der Vorschau öffnen](/files/preview-files)
