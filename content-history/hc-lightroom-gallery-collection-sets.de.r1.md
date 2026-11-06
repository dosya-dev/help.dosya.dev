---
{
  "articleId": "hc-lightroom-gallery-collection-sets",
  "locale": "de",
  "revision": 1,
  "title": "Lightroom-Galerien mit Sammlungssätzen ordnen",
  "summary": "Ordnen Sie Lightroom-Sammlungssätze einer klaren dosya-Ordnerhierarchie zu. Halten Sie die Grenze von vier Ebenen ein und prüfen Sie den veröffentlichten Galeriepfad.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-collection-sets",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUtil.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom Galerie Sammlungssätze",
    "Lightroom Galerien veröffentlichen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fbcbfb67660b1657e5ad91575e57f079cc11eb697a149c2dd354ad755417e04"
}
---
Sammlungssätze werden übergeordnete Ordner unter dem Stamm **Folder in dosya** des Veröffentlichungsdienstes. Die abschließende veröffentlichte Sammlung wird zum Galerieordner. Lightroom erlaubt diesem Plugin höchstens vier verschachtelte Sammlungssatzebenen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" alt="Vier Schritte: Folder in dosya prüfen; Lightroom ist der Standardstamm. Sammlungssätze höchstens vier Ebenen tief verschachteln. Die untergeordnete Gallery veröffentlichen und unsichere Pfadsegmente von dosya bereinigen lassen. Die ganze Ordnerhierarchie und mögliche Namenszusätze bei Kollisionen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Folder in dosya prüfen; Lightroom ist der Standardstamm“ und endet mit „Die ganze Ordnerhierarchie und mögliche Namenszusätze bei Kollisionen prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Bearbeiten Sie den dosya-Veröffentlichungsdienst. Prüfen Sie **Folder in dosya** mit Standard `Lightroom`. Dies ist der erste Teil jedes Sammlungspfads.
2. Erstellen Sie einen Sammlungssatz **Gallery folder** mit beständigem Projekt- oder Kundennamen. Verschachteln Sie nur, wenn jede Ebene Empfängern oder Verantwortlichen beim Finden hilft.
3. Bleiben Sie bei höchstens vier Sammlungssatzebenen. Der Dienst deklariert `maxCollectionSetDepth = 4`. Tiefere Hierarchien sind nicht unterstützt.
4. Erstellen Sie eine untergeordnete **Gallery**. Setzen Sie Sammlungsnamen und optionalen Kundentitel **Gallery title**. Der Titel ersetzt keine Ordnerpfadsegmente.
5. Fügen Sie geeignete Fotos hinzu und wählen Sie **Publish**. dosya bereinigt clientübergreifend unsichere Pfadzeichen, bevor es die Ordnerhierarchie bereitstellt.
6. Prüfen Sie in dosya `<root>/<set>/<nested set>/<collection>` und den Galerielink. Gehört der Ordner einer anderen Galerie, erwarten Sie einen Kennungszusatz statt Übernahme.

**Umbenennen.** Ein neuer Sammlungsname kann ohne eigenen Galerietitel auch den Galerietitel ändern. Er verschiebt aber nicht den bestehenden dosya-Ordner. Planen Sie die Hierarchie vor der ersten Veröffentlichung, wenn der Cloud-Pfad wichtig ist.

**Identität schützen.** Eine Quellreferenz je Katalog, Dienst und Sammlung verhindert, dass ein anderer Katalog die Galerie nur wegen gleicher Ordner und Namen unbemerkt übernimmt.

## Erwartetes Ergebnis

Die untergeordnete Sammlung wird unter dem eingestellten Stamm in einen bereinigten Ordnerpfad veröffentlicht. Sammlungssatzebenen erscheinen in der richtigen Reihenfolge. Ihre Kundengalerie lässt sich separat öffnen.

## Weitere Anleitungen

- [Einen Lightroom-Katalog verbinden](/integrations/lightroom-connect-catalog)
- [Einen Freigabelink erstellen](/sharing/create-link)
