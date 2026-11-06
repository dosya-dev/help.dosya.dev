---
{
  "articleId": "hc-lightroom-export-to-dosya",
  "locale": "de",
  "revision": 1,
  "title": "Fotos aus Lightroom direkt nach dosya exportieren",
  "summary": "Exportieren Sie gerenderte Lightroom-Fotos in einen dosya-Ordner. Wählen Sie Parallelität und Freigabe und prüfen Sie die Abschlussmeldung sowie die Cloud-Dateien.",
  "category": "integrations",
  "articleSlug": "lightroom-export-to-dosya",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom nach dosya exportieren",
    "Lightroom Export und Archivierung",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "864e01bcd51401e93bc35a26cb7fcd6632ed9ef1581db760a6fe6a96bd16b6ca"
}
---
Der Exportdienst **dosya.dev** lädt gerenderte JPEGs in einen Cloud-Ordner, ohne eine beständige veröffentlichte Lightroom-Sammlung anzulegen. Ist die Erstellung einer Kundengalerie ausgeschaltet, können Sie optional einen Freigabelink für den Ordner anfordern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Export mit dosya.dev öffnen und den Workspace prüfen. Nur in einen Ordner hochladen; Freigabelink nur bei Bedarf anfordern. Uploading X of N verfolgen und Lightroom bis zum Ende offen lassen. Abschlusszahlen mit Dateinamen und Größen im Cloud-Ordner abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Export mit dosya.dev öffnen und den Workspace prüfen“ und endet mit „Abschlusszahlen mit Dateinamen und Größen im Cloud-Ordner abgleichen“. <a class="workflow-map-full" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie die Fotos in Lightroom und öffnen Sie Export mit dem Dienst **dosya.dev**. Prüfen Sie vor der Bildausgabe das verbundene Konto und den Workspace.
2. Legen Sie unter **dosya options** das Ziel **Upload to folder** fest. Beim Standard `Lightroom Exports/<date>` wird der Datumstoken beim Exportstart ersetzt.
3. Lassen Sie **Create a client gallery from this export** für einen reinen Ordnerupload aus. Aktivieren Sie **Otherwise, create a share link for the folder** nur, wenn Empfänger einen Link brauchen.
4. Prüfen Sie JPEG, sRGB, Bildgröße und Metadatenausgabe. Wählen Sie unter **Uploads at once** 1 bis 4; Standard ist 3.
5. Wählen Sie **Export** und verfolgen Sie `Uploading X of N (Y in flight)`. Vorhandene Zielnamen werden geprüft, damit keine fremde gleichnamige Datei unbemerkt eine neue Version erhält.
6. Lesen Sie gegebenenfalls `Uploaded N, failed N, not attempted N.`. Öffnen Sie den Zielordner in dosya und gleichen Sie Namen, Größen und Anzahl mit der Exportauswahl ab.

**Namensprüfung.** Scheitert das Auflisten des Ziels, ohne dass der Fehler den ganzen Durchlauf stoppt, warnt Lightroom: Namen konnten nur gegen den aktuellen Durchlauf und bekannte Galeriefotos geprüft werden. Eine gleichnamige Cloud-Datei könnte eine neue Version erhalten haben.

**Erneut versuchen.** Ein reiner Export hat keine Warteschlange **New Photos to Publish**. Beheben Sie bei gescheiterten oder nicht versuchten Elementen die Ursache und exportieren Sie diese Originale erneut. Prüfen Sie zuvor den Cloud-Ordner, um nichts doppelt hochzuladen.

## Erwartetes Ergebnis

Jede erfolgreiche Ausgabedatei erscheint im ermittelten dosya-Ordner. Eine optionale Freigabe erzeugt einen Link. Die Abschlusszahlen zeigen, welche Elemente Sie separat erneut versuchen müssen.

## Weitere Anleitungen

- [Lightroom-Veröffentlichungen einrichten](/integrations/lightroom-configure-publish-service)
- [Einen unterbrochenen Upload fortsetzen](/uploading/progress-and-states)
