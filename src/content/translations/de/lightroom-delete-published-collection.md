---
{
  "articleId": "hc-lightroom-delete-published-collection",
  "locale": "de",
  "revision": 1,
  "title": "Löschen einer veröffentlichten Lightroom-Sammlung verstehen",
  "summary": "Löschen Sie eine veröffentlichte Lightroom-Sammlung mit klarem Überblick über online bleibende Inhalte. Widerrufen oder entfernen Sie dosya-Ressourcen bei Bedarf separat.",
  "category": "integrations",
  "articleSlug": "lightroom-delete-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/README.md, apps/web/src/pages/shared.tsx, apps/api/src/pages/api/shares/[id]/revoke.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom veröffentlichte Sammlung löschen",
    "Lightroom Galerie verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "96485e37cac7e9f6b8f6ad472e2c313c089afa9207d70a14e39e7231f3458bc4"
}
---
Löschen einer veröffentlichten Sammlung entfernt nur die lokale Veröffentlichungsbeziehung in Lightroom. Das Plugin lässt dosya-Galerie, Ordner, Dateien und Freigabelink bewusst online. Ein Katalogfehler soll die Kundenlieferung nicht zerstören.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" alt="Vier Schritte beim Löschen einer veröffentlichten Lightroom-Sammlung: Galerielink notieren, fortbestehende Online-Galerie bestätigen, gespeicherten Link unter Freigaben → Von mir widerrufen und behaltene Dateien bei Bedarf separat entfernen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm trennt Löschen der Lightroom-Sammlung vom Widerruf ihres gespeicherten Links unter <strong>Freigaben → Von mir</strong> und vom Löschen behaltener Cloud-Dateien. <a class="workflow-map-full" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie vor dem Löschen die Sammlung und **Library > Plug-in Extras > Copy gallery link**. Notieren Sie URL, Sammlungsnamen und dosya-Ordner zur Zuordnung der bleibenden Ressourcen.
2. Prüfen Sie, ob Sie nur die Lightroom-Sammlung entfernen möchten. Dies widerruft keinen Empfängerzugriff und gibt keinen Cloud-Speicher frei.
3. Löschen Sie die veröffentlichte Sammlung in Lightroom. Lesen Sie **The dosya gallery stays online**: Galerie, Fotos und Link bleiben unverändert.
4. Öffnen Sie die gespeicherte URL privat. Weitere Erreichbarkeit ist zu erwarten, abhängig von bestehendem Passwort, Gültigkeit oder Empfängerprüfung.
5. Soll der Zugriff enden, öffnen Sie **Freigaben → Von mir** in dosya. Ordnen Sie die gespeicherte Galerie-URL oder den Namen zu, wählen Sie **Widerrufen** und bestätigen Sie den endgültigen Linkwiderruf. Die Lightroom-Integrationsseite zeigt nur den Galeriestatus und bietet diese Widerrufsfunktion nicht.
6. Soll auch Speicher frei werden, prüfen und löschen Sie behaltene Dateien in dosya separat oder verschieben Sie sie in den Papierkorb. Linkwiderruf allein lässt die Ordnerbytes im Cloud-Speicher.

**Endgültige Grenze.** Löschen in Lightroom trennt die gespeicherte entfernte Sammlungsbeziehung des Katalogs. Eine neu erstellte ähnlich benannte Sammlung ist ein neues lokales Objekt. Nehmen Sie nicht an, dass sie die alte Galerie übernimmt.

**Einzelne Fotos entfernen.** Entfernen aus einer aktiven veröffentlichten Sammlung verbirgt das Foto in der Galerie. Die Diensteinstellung entscheidet über Behalten der Cloud-Datei oder wiederherstellbaren dosya-Papierkorb. Das Plugin löscht sie nie endgültig.

## Erwartetes Ergebnis

Die Lightroom-Sammlung ist entfernt. Die notierte dosya-URL und Dateien bleiben verfügbar, bis Sie den Link ausdrücklich widerrufen oder die Cloud-Inhalte in dosya entfernen.

## Weitere Anleitungen

- [Eine Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Galerieeinstellungen bearbeiten](/integrations/lightroom-edit-gallery-options)
