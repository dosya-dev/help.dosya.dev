---
{
  "articleId": "hc-lightroom-set-gallery-cover",
  "locale": "de",
  "revision": 1,
  "title": "Ein Titelbild für eine Lightroom-Galerie festlegen",
  "summary": "Wählen Sie ein bereits veröffentlichtes Foto und Set as gallery cover. Prüfen Sie die Erfolgsmeldung und das Titelbild in der öffentlichen Galerie.",
  "category": "integrations",
  "articleSlug": "lightroom-set-gallery-cover",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/api/src/pages/api/galleries/[id].ts, apps/api/src/lib/galleries/store.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom Galerie Titelbild",
    "Lightroom Galerie verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "aa99c762c3b3bba43ca17177af073e68e450f46ae8e35cb96f5c99a5787c4480"
}
---
Der Befehl zum Festlegen des Titelbilds nimmt das aktuelle Lightroom-Zielfoto nur an, wenn es bereits in der gewählten dosya-Sammlung veröffentlicht ist. Ein unveröffentlichtes Foto oder ein Foto aus einer anderen Galerie kann er nicht nutzen.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: veröffentlichte Sammlung und Foto wählen, Set as gallery cover ausführen und Erfolg von der Fehlermeldung für unveröffentlichte Fotos unterscheiden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte in Lightroom: veröffentlichte Sammlung und Foto wählen, Set as gallery cover ausführen und Erfolg von der Fehlermeldung für unveröffentlichte Fotos unterscheiden. <a class="workflow-map-full" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie im Modul **Library** unter **Publish Services** die richtige veröffentlichte dosya-Sammlung.
2. Veröffentlichen Sie die Sammlung mindestens einmal. Ohne entfernte Galerie-ID meldet das Plugin **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.**
3. Machen Sie ein bereits veröffentlichtes Foto zum Zielfoto. Nur ein unveröffentlichtes lokales Bild zu markieren genügt nicht.
4. Wählen Sie **Library → Plug-in Extras → Set as gallery cover**.
5. Warten Sie auf **Gallery cover updated**. **This photo is not published in this gallery yet. Publish first.** bedeutet, dass kein Veröffentlichungsdatensatz für dieses Foto in der Sammlung gefunden wurde.
6. Öffnen Sie den Galerielink in einem abgemeldeten Browser. Prüfen Sie das gewünschte Titelbild, ohne die Reihenfolge der Galerieelemente zu verändern.

Die API nimmt `cover_file_id` nur an, wenn die Datei in derselben Galerie registriert ist. Ein neues Titelbild ändert Galeriemetadaten. Es kopiert, rendert, versioniert oder löscht das Foto nicht.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum Festlegen eines Lightroom-Galerietitelbilds: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Festlegen eines Lightroom-Galerietitelbilds: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Erfolgsdialog erscheint und die öffentliche Galerie nutzt das gewählte veröffentlichte Foto als Titelbild. Die Datei bleibt im selben dosya-Ordner. Es entsteht kein zusätzliches Galerieelement.

Eine Verbindungswarnung bedeutet, dass nutzbare Konto-Zugangsdaten fehlen. Eine API-Ablehnung kann auch heißen: Die Galerie liegt außerhalb des Schlüssel-Workspaces, gehört einem anderen Mitglied ohne `view_all_shares` oder enthält das Foto nicht mehr.

## Weitere Anleitungen

- [Eine Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Galerieeinstellungen bearbeiten](/integrations/lightroom-edit-gallery-options)
