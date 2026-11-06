---
{
  "articleId": "hc-lightroom-configure-publish-service",
  "locale": "de",
  "revision": 1,
  "title": "Den dosya-Lightroom-Veröffentlichungsdienst einrichten",
  "summary": "Prüfen Sie Bildausgabe, Ziel, Entfernen von Fotos, Kundenauswahl und Parallelität des dosya-Veröffentlichungsdienstes, bevor Sie eine Galerie veröffentlichen.",
  "category": "integrations",
  "articleSlug": "lightroom-configure-publish-service",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom Veröffentlichungsdienst einrichten",
    "Lightroom Galerien veröffentlichen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e55173f9fc61a5aca3dc6a95acbe1c849176548c2cf79b18f21442506b086be"
}
---
Der **dosya.dev**-Veröffentlichungsdienst in Lightroom Classic steuert die erzeugten JPEGs und die Zuordnung von Sammlungen in dosya. Seine Standardwerte eignen sich für Webgalerien. Das Entfernen von Fotos und die Kundenauswahl haben jedoch bleibende Folgen. Prüfen Sie diese Einstellungen vor der ersten Veröffentlichung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" alt="Vier Schritte: den dosya.dev-Veröffentlichungsdienst in Lightroom öffnen und Konto sowie Workspace prüfen. Beim Entfernen die Datei behalten oder in dosyas Papierkorb verschieben. Uploads at once auf 1 bis 4 setzen; Standard ist 3. JPEG-Einstellungen speichern und Qualität 85 sowie lange Kante 2560 prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Den dosya.dev-Veröffentlichungsdienst öffnen und Konto sowie Workspace prüfen“ und endet mit „JPEG-Einstellungen speichern und Qualität 85 sowie lange Kante 2560 prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie den Publishing Manager von Lightroom. Fügen Sie den **dosya.dev**-Veröffentlichungsdienst hinzu oder bearbeiten Sie ihn. Die Kontozeile muss Konto und Workspace nennen.
2. Setzen Sie unter **dosya options** **Folder in dosya**. Der Standardstamm ist `Lightroom`. Jede veröffentlichte Sammlung wird ein Unterordner. Sammlungssätze ergänzen übergeordnete Pfadsegmente.
3. Wählen Sie unter **When a photo is removed** zwischen **Hide it from the gallery (keep the file)** und **Hide it and move the file to dosya trash**. Keine Wahl löscht die Datei endgültig.
4. Entscheiden Sie, ob die Synchronisierung **Set the Pick flag** oder **Set color label** ausführen soll. Farbwerte sind Red, Yellow, Green, Blue, and Purple.
5. Setzen Sie **Uploads at once** auf 1 bis 4, Standard 3. Senken Sie es bei langsamer oder instabiler Verbindung, statt zur Netzwerkdiagnose die Bildqualität zu ändern.
6. Prüfen und speichern Sie die Ausgabeeinstellungen von Lightroom. Erstnutzungswerte: JPEG-Qualität 85, sRGB, lange Kante 2560 Pixel, kein Vergrößern, nur Copyright-Metadaten, geografische Angaben entfernt.

**Unterstützte Ausgabe.** Dieser Veröffentlichungsdienst akzeptiert JPEG in sRGB, keine Videos. Er braucht Lightroom Classic ab Version 10. Die Lightroom-Cloud-App kann das Plugin nicht laden.

**Zugangsdatenumfang.** Verbinden erstellt einen API-Schlüssel mit Vollzugriff, fest an den gewählten Workspace gebunden. Das zustimmende Mitglied darf keine Ordnerbeschränkung haben und muss Dateien hochladen, Ordner und Freigabelinks erstellen dürfen.

## Erwartetes Ergebnis

Der Veröffentlichungsdienst bleibt unter Publish Services mit dem gewählten dosya-Stamm, den Regeln zum Entfernen, Auswahlmarkierungen, der Parallelität und der Bildausgabe für neue oder geänderte Fotos bereit.

## Weitere Anleitungen

- [Einen Lightroom-Katalog verbinden](/integrations/lightroom-connect-catalog)
- [Einen Freigabelink erstellen](/sharing/create-link)
