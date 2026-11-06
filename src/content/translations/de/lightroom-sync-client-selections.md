---
{
  "articleId": "hc-lightroom-sync-client-selections",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Kundenauswahl nach Lightroom synchronisieren",
  "summary": "Importieren Sie Kundenfavoriten als schreibgeschützte Metadaten und in Kundensammlungen nach Lightroom. Setzen Sie optional Pick- oder Farbmarkierungen und prüfen Sie die Abschlussmeldung.",
  "category": "integrations",
  "articleSlug": "lightroom-sync-client-selections",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/tests/selections_test.lua, apps/api/src/lib/galleries/limits.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom Kundenauswahl synchronisieren",
    "Lightroom Kundenauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "5bb0924ceef3857ef87fe7350cda33c193b303ad9598df780c82ec739b3bb351"
}
---
Der Synchronisierungsbefehl liest Favoriten aus dosya und schreibt einmal in den Lightroom-Katalog. Er aktualisiert Plugin-Metadaten und je Kunde eine Sammlung. Optional setzt er Pick-Markierungen oder eine gewählte Farbmarkierung.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Markierungen wählen, Kundenauswahl aus dosya synchronisieren, Abschlusszahlen lesen und Kundensammlungen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte in Lightroom: Markierungen wählen, Kundenauswahl aus dosya synchronisieren, Abschlusszahlen lesen und Kundensammlungen prüfen. <a class="workflow-map-full" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Diensteinstellungen. Wählen Sie, ob **Set the Pick flag** oder **Set color label** bei der nächsten Auswahlsynchronisierung Metadaten ändern soll.
2. Für eine Galerie wählen Sie deren veröffentlichte dosya-Sammlung. Ohne gewählte dosya-Sammlung durchläuft der Befehl jede veröffentlichte Sammlung dieses Plugins.
3. Wählen Sie **Library → Plug-in Extras → Sync client selections from dosya**.
4. Warten Sie beim Lesen der Kunden und Datei-IDs jeder Galerie. Ein den Durchlauf stoppender Authentifizierungsfehler schreibt nichts. Andere Galeriefehler stehen in der Abschlussmeldung.
5. Lesen Sie **Client selections synced** samt Zahlen für Galerien, Kunden, gewählte und bereinigte Fotos. Kundennotizen werden einmal angehängt und auf 500 UTF-16-Einheiten begrenzt.
6. Prüfen Sie **dosya client selections** und die Untersammlungen `_gallery_ - _client_`. Prüfen Sie an Beispielfotos **Selected by (dosya)** und **Selection status (dosya)**.

Der Server erlaubt bis zu 200 benannte Kunden je Galerie. Das Plugin speichert Kundeneingaben, keine geprüften Kontoidentitäten. **Selection status (dosya)** fasst je Foto zusammen: `submitted`, wenn ein auswählender Kunde gesendet hat, sonst `in progress`. Ordnen Sie die Auswahl über die Mitgliedschaft des Fotos in den Kundensammlungen zu. Das Statusfeld schreibt das Absenden keinem einzelnen Kunden zu. Abwählen und anschließendes Synchronisieren entfernt veraltete Metadaten und Sammlungszugehörigkeit.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zur Synchronisierung der dosya-Kundenauswahl: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Synchronisierung der dosya-Kundenauswahl: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede Kundensammlung enthält genau dessen aktuelle Auswahl. Die betroffenen Fotos zeigen genaue, nur lesbare dosya-Metadaten. Pick- und Farbänderungen folgen den gespeicherten Diensteinstellungen. Die Abschlussmeldung nennt bereinigte Auswahl und Fehler beim Lesen einzelner Galerien.

Bei **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** beenden Sie andere Katalog-Schreibvorgänge und versuchen es erneut. Eine Verbindungsaufforderung nach 401 erfordert erneute Lightroom-Zustimmung. Wiederholtes Synchronisieren reaktiviert keinen widerrufenen API-Schlüssel.

## Weitere Anleitungen

- [Kundenfavoriten aktivieren](/integrations/lightroom-enable-client-favourites)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
