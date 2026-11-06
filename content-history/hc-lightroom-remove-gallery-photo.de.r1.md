---
{
  "articleId": "hc-lightroom-remove-gallery-photo",
  "locale": "de",
  "revision": 1,
  "title": "Ein Foto aus einer Lightroom-Galerie entfernen",
  "summary": "Entfernen Sie ein veröffentlichtes Foto. Wählen Sie: Datei behalten oder in den wiederherstellbaren Papierkorb verschieben. Prüfen Sie, dass Kunden das Element nicht mehr sehen.",
  "category": "integrations",
  "articleSlug": "lightroom-remove-gallery-photo",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/tests/delete_sort_test.lua und apps/api/src/pages/api/galleries/[id]/items/remove.ts quellengeprüft. Weder Lightroom noch eine Produktionsgalerie geändert. Begrenzte Quellprüfung am 2026-10-23: apps/web/src/components/files-sidebar.tsx nutzt common.label.deleted für den Filter wiederherstellbarer Cloud-Dateien. Nur den zitierten Inhaber-Befehl von „Trash“ auf „Deleted“ korrigiert. Allgemeines Papierkorbverhalten und englische Lightroom-Plugin-Bedienelemente unverändert. Keine Produktionsänderung ausgeführt.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom Galeriefoto entfernen",
    "Lightroom Galerie verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "5e8e8691c62324c69e90d43e9ea089c006d7941282d7e58b22ce54c8c707c2af"
}
---
Das Entfernen aus einer veröffentlichten Sammlung meldet das Foto zuerst aus der Kundengalerie ab. Die Einstellung **When a photo is removed:** legt fest, ob die dosya-Datei im Galerieordner bleibt oder in den wiederherstellbaren Papierkorb verschoben wird. In keinem der beiden Fälle wird die Datei endgültig gelöscht.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" alt="Vier Schritte: veröffentlichte Sammlung öffnen, Foto entfernen, Galerie abgemeldet testen und die behaltene oder in den Papierkorb verschobene Datei finden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: veröffentlichte Sammlung öffnen, Foto entfernen, Galerie abgemeldet testen und die behaltene oder in den Papierkorb verschobene Datei finden. <a class="workflow-map-full" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in Lightroom Classic **Library** und wählen Sie die veröffentlichte Sammlung unter **Publish Services → dosya.dev**.
2. Lesen Sie vor Änderungen in den Diensteinstellungen **When a photo is removed:**. Standard ist **Hide it from the gallery (keep the file)**. **Hide it and move the file to dosya trash** ergänzt eine Papierkorbanfrage.
3. Wählen Sie das gewünschte veröffentlichte Foto und entfernen Sie es aus dieser Sammlung. Lightroom stellt die Entfernung zur Veröffentlichung zurück.
4. Wählen Sie für die Sammlung **Publish**. Scheitert die Galerieentfernung mit einem anderen Fehler als nicht gefunden, bleibt die Entfernung ausstehend. Das Plugin meldet keinen Erfolg.
5. Öffnen Sie den Galerielink abgemeldet. Das Foto muss fehlen. Bei der serverseitigen Abmeldung werden auch bestehende Auswahlen für dieses Galerieelement entfernt.
6. Prüfen Sie je nach Einstellung dosya-**Dateien** oder **Gelöscht**. Eine gescheiterte Papierkorbaktion kann das Foto dennoch vor Kunden verbergen. Sie warnt, dass die Datei im Galerieordner blieb.

Die Galerieentfernung akzeptiert höchstens 1.000 Datei-IDs zugleich. Das Plugin bestätigt jede erfolgreiche Lightroom-Entfernung, bevor es optionale Papierkorbverschiebungen versucht. Eine gescheiterte Papierkorbanfrage registriert das Foto dadurch bei der nächsten Veröffentlichung nicht erneut.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum Entfernen eines Fotos aus einer Lightroom-Galerie: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Entfernen eines Fotos aus einer Lightroom-Galerie: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Foto verschwindet aus der öffentlichen Galerie. Standardmäßig bleibt seine dosya-Datei aktiv im Galerieordner. Bei Papierkorbwahl wird sie wiederherstellbar gelöscht, außer das Plugin meldet die gescheiterte Verschiebung. Dieser Vorgang löscht nichts endgültig.

Meldet das Plugin **photos were removed from the gallery but their files could not be moved to the dosya trash**, veröffentlichen Sie nicht wiederholt. Prüfen Sie die Entfernung aus Kundensicht. Beheben Sie dann den genannten Berechtigungs-, Sperr-, Speicher- oder Verbindungsfehler, bevor Sie die Datei separat verschieben.

## Weitere Anleitungen

- [Eine Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Galerieeinstellungen bearbeiten](/integrations/lightroom-edit-gallery-options)
