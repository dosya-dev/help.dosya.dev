---
{
  "articleId": "hc-lightroom-client-selection-collections",
  "locale": "de",
  "revision": 1,
  "title": "Sammlungen je Kunde in Lightroom prüfen",
  "summary": "Prüfen Sie die von dosya synchronisierte Kundensammlung, ihre Fotos und Metadaten. Beachten Sie, wie spätere Synchronisierungen abgewählte Fotos entfernen.",
  "category": "integrations",
  "articleSlug": "lightroom-client-selection-collections",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom Sammlungen je Kunde",
    "Lightroom Kundenauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3287a52e3232aa8f5571fc1d63da1175d1aa1bbef1eaa7bb4fbecabd881e248"
}
---
Eine Auswahlsynchronisierung erstellt den Sammlungssatz **dosya client selections**. Darin hält das Plugin je Galerie und Kunde eine normale Lightroom-Sammlung, benannt nach Galerietitel und Kundenname. Sie bildet den genauen aktuellen Stand ab: Spätere Synchronisierungen ergänzen neue Favoriten und entfernen abgewählte Fotos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" alt="Vier Schritte zur Lightroom-Kundensammlung: Synchronisierung auf eine dosya-Galerie begrenzen, Abschlusszahlen abgleichen, Kundensammlung vergleichen und zusammengefasste Fotometadaten getrennt deuten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit der Begrenzung auf eine veröffentlichte dosya-Sammlung. Am Ende werden zusammengefasste Metadaten getrennt von der einzelnen Kundensammlung gelesen. <a class="workflow-map-full" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie unter Publish Services die veröffentlichte dosya-Sammlung der zu prüfenden Kunden. Das begrenzt die Synchronisierung auf diese Galerie. Ohne aktive dosya-Sammlung durchsucht der Befehl alle veröffentlichten dosya-Sammlungen im Katalog.
2. Wählen Sie **Library > Plug-in Extras > Sync client selections from dosya**. Meldet Lightroom `Connect your dosya account in File > Plug-in Manager.`, verbinden Sie erneut, bevor Sie es wieder versuchen.
3. Warten Sie auf **Client selections synced**. Lesen Sie die Zahlen für Galerien, Kunden sowie markierte und bereinigte Fotos. Die Meldung nennt auch Fehler beim Lesen einer Galerie und Kundennotizen.
4. Klappen Sie unter Collections **dosya client selections** auf und öffnen Sie `<gallery title> - <client name>`. Doppelte Namen innerhalb eines Durchlaufs erhalten `(2)`, `(3)` und weitere Zusätze.
5. Vergleichen Sie die Fotos mit der aktuellen Galerieauswahl dieses Kunden. Das Plugin ordnet zuerst über entfernte Datei-IDs zu und nutzt ersatzweise die ursprüngliche Lightroom-Foto-UUID, falls vorhanden.
6. Prüfen Sie **Selected by (dosya)**, **Selection status (dosya)** und **dosya gallery**. Diese Felder fassen je Foto zusammen: `submitted`, wenn mindestens ein auswählender Kunde gesendet hat, sonst `in progress`. Nutzen Sie bei mehreren Kunden die Kundensammlung zur getrennten Zuordnung.

**Katalogverhalten.** Metadaten und Sammlungen werden in einem Katalog-Schreibvorgang mit 10 Sekunden Zeitgrenze geändert. Bei `Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.` schließen Sie eine andere schreibende Katalogaufgabe und wiederholen den Befehl. Verlassen Sie sich auf keine teilweise Sammlungsänderung.

**Optionale Markierungen.** Die Diensteinstellungen **Set the Pick flag** und **Set color label** können bei der Synchronisierung eine Pick-Markierung und Red, Yellow, Green, Blue oder Purple setzen. Späteres Ausschalten entfernt bereits gesetzte Markierungen nicht.

## Erwartetes Ergebnis

Die gewählte Kundensammlung enthält genau die aktuell für dieses Galerie-Kunden-Paar abgerufenen Fotos. Alte Favoriten fehlen. Jedes gewählte Foto nennt seine auswählenden Kunden und Galerien mit zusammengefasstem Absende-Status.

## Weitere Anleitungen

- [Kundenfavoriten aktivieren](/integrations/lightroom-enable-client-favourites)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
