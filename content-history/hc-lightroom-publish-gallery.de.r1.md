---
{
  "articleId": "hc-lightroom-publish-gallery",
  "locale": "de",
  "revision": 1,
  "title": "Eine Lightroom-Sammlung als dosya-Galerie veröffentlichen",
  "summary": "Veröffentlichen Sie eine Lightroom-Sammlung als dosya-Ordner und Kundengalerie. Verfolgen Sie den Fortschritt und gleichen Sie das Ergebnis mit den Wiederholungswarteschlangen ab.",
  "category": "integrations",
  "articleSlug": "lightroom-publish-gallery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom Galerie veröffentlichen",
    "Lightroom Galerien veröffentlichen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "02bca18885d48a4ae9b753943861ae4ad24a83447e99847677596b10bdce4cb7"
}
---
Beim Veröffentlichen entstehen JPEGs, der Galerieordner und der Freigabelink werden bereitgestellt, neue Bytes oder Dateiversionen hochgeladen und Galerieelemente registriert. Eine erfolgreiche Bearbeitung wird zur neuen dosya-Dateiversion statt zum Duplikat, wenn die gespeicherte entfernte Datei noch im Galerieordner besteht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" alt="Vier Schritte: beide Lightroom-Veröffentlichungswarteschlangen und den Workspace prüfen. Publish wählen und Fortschritt bei 1 bis 4 parallelen Uploads verfolgen. Veröffentlichte und zu wiederholende Fotos abgleichen, Fehler in der Warteschlange lassen. Galerie privat öffnen und Reihenfolge, Titelbild sowie Zugriff vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Beide Lightroom-Veröffentlichungswarteschlangen und den Workspace prüfen“ und endet mit „Galerie privat öffnen und Reihenfolge, Titelbild sowie Zugriff vergleichen“. <a class="workflow-map-full" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie die veröffentlichte dosya-Sammlung. Prüfen Sie **New Photos to Publish** und **Modified Photos to Re-Publish**. Der aktive Dienst muss zum gewünschten Workspace führen.
2. Öffnen Sie **Edit Gallery** und prüfen Sie Titel, Favoriten, Downloads, Gültigkeit, Metadatenentfernung und Passwort. Die erste Veröffentlichung wendet diese Werte beim Erstellen des Links an.
3. Wählen Sie **Publish**. Lightroom zeigt **Publishing N photos to dosya** und aktualisiert `Uploading X of N (Y in flight)`, während bis zu den eingestellten 1–4 Uploads laufen.
4. Lassen Sie Lightroom und den Katalog bis zum Ende von Bildausgabe, Upload und Galerieregistrierung offen. Abbrechen kann fertige Uploads online zurücklassen, während spätere Ausgabedateien noch keinen Verarbeitungsversuch hatten.
5. Lesen Sie jede `Published N, failed N, not attempted N.`-Zusammenfassung und die gruppierten Gründe. Gescheiterte oder nicht versuchte Fotos bleiben für späteres **Publish** in den Warteschlangen.
6. Öffnen Sie die Galerie im privaten Browser. Vergleichen Sie Titel, Reihenfolge, Titelbild, Fotoanzahl, Zugriff und Downloads. Ohne Titelbild wird das erste aktive Element zum Titelbild.

**Teilweise Registrierung.** Konnten hochgeladene Dateien noch nicht als Galerieelemente ergänzt werden, meldet Lightroom den fertigen Upload. Die nächste Veröffentlichung fügt sie hinzu. Bei erfolgreichem Katalog-Schreibzugriff werden sie unter **Modified Photos to Re-Publish** markiert.

**Wiederherstellung nach Löschen.** Wurde eine gemerkte Cloud-Datei gelöscht oder aus dem Galerieordner verschoben, wird eine neue Datei im richtigen Ordner hochgeladen. Der fehlende oder verschobene Datensatz erhält keine neue Version.

## Erwartetes Ergebnis

Erfolgreiche Fotos gelten als veröffentlicht. dosya-Ordner und Galerie enthalten die gewünschten aktiven Elemente. Jedes gescheiterte oder nicht versuchte Foto bleibt für einen neuen Versuch sichtbar in der Warteschlange.

## Weitere Anleitungen

- [Einen Lightroom-Katalog verbinden](/integrations/lightroom-connect-catalog)
- [Einen Freigabelink erstellen](/sharing/create-link)
