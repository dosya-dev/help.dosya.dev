---
{
  "articleId": "hc-lightroom-republish-edits",
  "locale": "de",
  "revision": 1,
  "title": "Lightroom-Bearbeitungen ohne doppelte Galerieelemente veröffentlichen",
  "summary": "Veröffentlichen Sie ein geändertes Lightroom-Foto als neue Version seiner dosya-Datei. Behalten Sie die Galerieposition und prüfen Sie, dass kein doppeltes Element erscheint.",
  "category": "integrations",
  "articleSlug": "lightroom-republish-edits",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/tests/publish_test.lua quellengeprüft. Die Neuveröffentlichung wurde in Repository-Tests geprüft. Es lief keine Veröffentlichung in Produktion.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom Bearbeitungen erneut veröffentlichen",
    "Lightroom Galerien veröffentlichen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "373b43e4e0cc2d760d49df796b2cc519d01d5b182dddb97628fdd6dcd5cc62ae"
}
---
Eine Lightroom-Neuveröffentlichung sendet die gerenderte Bearbeitung an die bestehende dosya-`file_id`. dosya erfasst eine weitere Dateiversion, behält den serverseitigen Namen und das Galerieelement bei und fügt kein Duplikat ein.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" alt="Vier Schritte: Sammlung öffnen, geändertes Foto veröffentlichen, genau ein Galerieelement prüfen und die Zusammenfassung der Veröffentlichung lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Sammlung öffnen, geändertes Foto veröffentlichen, genau ein Galerieelement prüfen und die Zusammenfassung der Veröffentlichung lesen. <a class="workflow-map-full" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in Lightroom Classic die veröffentlichte Sammlung. Das bearbeitete Foto muss unter **Modified Photos to Re-Publish** erscheinen.
2. Prüfen Sie die entfernte Galerie-ID der Sammlung und den Verweis des Fotos auf seine veröffentlichte entfernte Datei. Fehlt die Datei oder wurde sie verschoben, gilt der Wiederherstellungsweg mit neuem Upload.
3. Wählen Sie das bearbeitete Foto und **Publish**. Lassen Sie Lightroom offen, während **Publishing … photos to dosya** gerenderte und laufende Arbeit meldet.
4. Warten Sie, bis das Foto **Modified Photos to Re-Publish** verlässt. Schöpfen drei aufeinanderfolgende Fotos ihre Netzwerkversuche aus, werden spätere Fotos gestoppt und als nicht versucht gemeldet.
5. Prüfen Sie in der Galerie, dass das Foto genau einmal an seiner bisherigen Position steht. Prüfen Sie in dosya **Versionen** für dieselbe Datei-ID und die Bearbeitung in den neuesten Bytes.
6. Lesen Sie jede **dosya**-Zusammenfassung. Gescheiterte oder nicht versuchte Fotos bleiben unter **Modified Photos to Re-Publish** oder **New Photos to Publish** und können mit weiterem Publish erneut versucht werden.

Neuveröffentlichung überschreibt nicht ohne Verlauf. Die Datei erhält eine neue Version und behält ihren gespeicherten Namen, auch wenn eine Exportnamensvorlage nun einen anderen vorschlägt. Wurde das dosya-Original gelöscht oder aus dem Galerieordner verschoben, lädt das Plugin dort eine neue Datei hoch und ersetzt den veralteten Elementverweis.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum erneuten Veröffentlichen von Lightroom-Bearbeitungen ohne doppelte Galerieelemente: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum erneuten Veröffentlichen von Lightroom-Bearbeitungen ohne doppelte Galerieelemente: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein Galerieelement steht für das Lightroom-Foto. Seine dosya-Datei behält bei weiterer Verfügbarkeit dieselbe ID. Ihre aktuelle Version enthält die neue Bildausgabe. Frühere aufbewahrte Versionen unterliegen weiter den Workspace-Verlaufsregeln und belegen weiterhin Speicher.

Prüfen Sie bei **A file with this name already exists in this folder**, ob eine sichtbare oder verborgene Datei den Namen belegt. Das Plugin vermeidet eine neue Version einer fremden Datei für ein neues Foto. Nur ein tatsächlich neuer Upload kann einen Namenszusatz nutzen.

## Weitere Anleitungen

- [Einen Lightroom-Katalog verbinden](/integrations/lightroom-connect-catalog)
- [Einen Freigabelink erstellen](/sharing/create-link)
