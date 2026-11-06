---
{
  "articleId": "hc-lightroom-create-published-collection",
  "locale": "de",
  "revision": 1,
  "title": "Eine veröffentlichte Lightroom-Sammlung erstellen",
  "summary": "Erstellen Sie in Lightroom eine veröffentlichte dosya-Sammlung. Wählen Sie Galerieeinstellungen bewusst, ergänzen Sie geeignete Fotos und prüfen Sie die Warteschlange zur Erstveröffentlichung.",
  "category": "integrations",
  "articleSlug": "lightroom-create-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom veröffentlichte Sammlung erstellen",
    "Lightroom Galerien veröffentlichen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d0e1454dc3c64e106ffee8e0aa1569e2d44dcae9c8341343db1b796fc87bb487"
}
---
Eine veröffentlichte dosya-Sammlung wird beim ersten Veröffentlichen zu einem Cloud-Ordner, einer Kundengalerie und einem Freigabelink. Das Erstellen in Lightroom bereitet die Sammlung nur lokal vor. Erst ein erfolgreiches **Publish** erstellt die Online-Galerie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: eine neue veröffentlichte Gallery mit Standardnamen Client gallery erstellen. Vor Veröffentlichung Zugriff und Gültigkeit von 0 bis 365 wählen. New Photos to Publish, Reihenfolge und Titelbild prüfen. Vor Publish stoppen und Ordnerpfad sowie Kundenzugriff erneut prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Eine neue veröffentlichte Gallery mit Standardnamen Client gallery erstellen“ und endet mit „Vor Publish stoppen und Ordnerpfad sowie Kundenzugriff erneut prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Erstellen Sie unter dem eingerichteten **dosya.dev**-Dienst in Publish Services eine neue **Gallery**. Der Standardname in Lightroom ist **Client gallery**.
2. Wählen Sie einen klaren internen Sammlungsnamen. Setzen Sie **Gallery title** nur für einen abweichenden Kundentitel. Ein leerer Titel übernimmt den Sammlungsnamen.
3. Wählen Sie vor der ersten Veröffentlichung **Let clients pick favourites**, den Modus **Downloads**, **Link expires after** von 0 bis 365 Tagen, Metadatenentfernung und gegebenenfalls ein Passwort.
4. Fügen Sie die gewünschten Katalogfotos hinzu. Der Dienst erzeugt nur JPEG in sRGB, keine Videos. Unvereinbare Elemente ergeben keine gültigen Galerie-Ausgabedateien.
5. Prüfen Sie **New Photos to Publish** und die Reihenfolge. Eigene Sortierung wird unterstützt. Ohne gesetztes Titelbild wird das erste aktive Element zum Titelbild.
6. Stoppen Sie vor **Publish** bei falschem Ordnerpfad oder falschen Zugriffseinstellungen. Lokal lässt sich das Erstellen rückgängig machen. Die nächste Aktion erstellt entfernte Dateien und einen Freigabelink.

**Ordnerzuordnung.** Das Ziel beginnt mit **Folder in dosya**, standardmäßig `Lightroom`. Es folgen Sammlungssatznamen und Sammlungsname. Unsichere Pfadzeichen werden bereinigt. Gehört der Zielordner bereits zu einer anderen Galerie, versucht das Plugin kennungsbasierte Namenszusätze.

**Unterschied beim Löschen.** Löschen Sie die neue Sammlung vor der ersten Veröffentlichung, bleibt die Aktion lokal. Nach Veröffentlichung lässt das Löschen der Lightroom-Sammlung dosya-Galerie, Dateien und Link bewusst online.

## Erwartetes Ergebnis

Die neue Gallery erscheint unter dem dosya-Veröffentlichungsdienst. Ihre Einstellungen sind gespeichert. Alle geeigneten hinzugefügten Fotos warten unter **New Photos to Publish**; es gibt noch keinen Online-Link.

## Weitere Anleitungen

- [Einen Lightroom-Katalog verbinden](/integrations/lightroom-connect-catalog)
- [Einen Freigabelink erstellen](/sharing/create-link)
