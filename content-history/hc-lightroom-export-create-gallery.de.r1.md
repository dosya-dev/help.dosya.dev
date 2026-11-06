---
{
  "articleId": "hc-lightroom-export-create-gallery",
  "locale": "de",
  "revision": 1,
  "title": "Beim Lightroom-Export eine Kundengalerie erstellen",
  "summary": "Erstellen Sie beim Lightroom-Export eine Kundengalerie. Beachten Sie Datumsordner und Namenskonflikte und prüfen Sie nach dem Upload den angezeigten Link.",
  "category": "integrations",
  "articleSlug": "lightroom-export-create-gallery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom Export Kundengalerie erstellen",
    "Lightroom Export und Archivierung",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "672776fbe7ff20b4d83b33838baf3746dfd2789bfd0cc1391a287c6f8055aa95"
}
---
Der normale Exportdienst **dosya.dev** kann eine einmalige Kundengalerie ohne veröffentlichte Sammlung erstellen. Mit dem Standardziel lädt er nach `Lightroom Exports/<date>/<title>` hoch und gibt am Ende den öffentlichen Link aus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Exportdienst dosya.dev wählen und Ziel-Workspace prüfen. Create a client gallery aktivieren und einen eindeutigen Titel eingeben. Gerenderte Fotos exportieren und Namenszusätze bei Ordnerkonflikten zulassen. Your dosya link öffnen und Titel sowie vollständige Fotoanzahl prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Exportdienst dosya.dev wählen und Ziel-Workspace prüfen“ und endet mit „Your dosya link öffnen und Titel sowie vollständige Fotoanzahl prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie den Exportdialog in Lightroom und wählen Sie **dosya.dev**. Der Kontobereich muss den gewünschten Workspace nennen.
2. Lassen Sie **Upload to folder** auf `Lightroom Exports/<date>` oder geben Sie einen anderen Pfad ein. `<date>` wird durch das aktuelle Datum im Format `YYYY-MM-DD` ersetzt.
3. Aktivieren Sie **Create a client gallery from this export, titled:** und geben Sie den Kundentitel ein. Ein leerer Titel wird zu `Gallery YYYY-MM-DD`.
4. Prüfen Sie die JPEG-Ausgabe und wählen Sie unter **Uploads at once** 1 bis 4. Die Galerieerstellung aktiviert standardmäßig Kundenauswahl und Downloads in voller Größe.
5. Wählen Sie **Export** und lassen Sie Lightroom während Bildausgabe und Upload laufen. Gehört der Standard-Titelordner schon zu einer anderen Galerie, versucht dosya die Zusätze `(2)` bis `(5)`.
6. Lesen Sie **Your dosya link** und öffnen Sie ihn privat. Prüfen Sie Titel, Fotoanzahl, Reihenfolge und Downloads, bevor Sie den Link an den Kunden geben.

**Grenze bei Namenskonflikten.** Der Galerieexport versucht höchstens fünf Zielordner. Besteht danach weiter `folder_in_use`, wird die Galerieerstellung gestoppt. Wählen Sie einen eindeutigeren Titel oder ein anderes Ziel und exportieren Sie erneut.

**Ergebnis prüfen.** Ein Durchlauf mit Fehlern meldet `Uploaded N, failed N, not attempted N.` Drei Netzwerkfehler in Folge stoppen die übrige Arbeit. Prüfen Sie daher den angezeigten Link und den Cloud-Ordner, bevor Sie die gesamte Auswahl als angekommen ansehen.

## Erwartetes Ergebnis

dosya erstellt eine Galerie im ermittelten Exportordner. Lightroom lädt die gerenderten Fotos hoch. Der Abschlussdialog liefert einen Kundenlink zu dieser Galerie.

## Weitere Anleitungen

- [Lightroom-Veröffentlichungen einrichten](/integrations/lightroom-configure-publish-service)
- [Einen unterbrochenen Upload fortsetzen](/uploading/progress-and-states)
