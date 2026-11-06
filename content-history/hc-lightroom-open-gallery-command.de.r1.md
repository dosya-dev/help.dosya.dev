---
{
  "articleId": "hc-lightroom-open-gallery-command",
  "locale": "de",
  "revision": 1,
  "title": "Eine dosya-Galerie aus Lightroom öffnen",
  "summary": "Wählen Sie die richtige veröffentlichte Sammlung und den Lightroom-Befehl Open dosya gallery. Prüfen Sie eine fehlende URL, ohne die Galerie zu ändern.",
  "category": "integrations",
  "articleSlug": "lightroom-open-gallery-command",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft; Befehl nicht mit einer Produktionsgalerie ausgeführt. Angaben anhand von apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua; apps/lightroom/dosya.lrdevplugin/DosyaMenuOpenGallery.lua; apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua; apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua; apps/lightroom/README.md geprüft. Ablauf- und Übersichtsbilder sind erklärende Darstellungen.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom Befehl Galerie öffnen",
    "Lightroom Galerie verwalten",
    "dosya-Galerie öffnen",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "bcfa44098563ba93d8f68e3932b103ca425834ab3556c91876c464916f5cb665"
}
---
Öffnen Sie die öffentliche, in einer veröffentlichten dosya-Sammlung gespeicherte Galerie-URL ohne Kopieren und Einfügen. Der Befehl startet den Systembrowser. Er ändert weder Galerie, Datei noch Katalog.

<figure class="help-screenshot"><a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp" alt="Lightroom Classic: von einer gewählten veröffentlichten dosya-Sammlung über Plug-in Extras zur Galerie im Browser." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie die veröffentlichte Sammlung selbst und dann **Open dosya gallery**. Lightroom nutzt so die dort gespeicherte entfernte URL. <a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Nutzen Sie Lightroom Classic ab Version 10 mit installiertem Plugin `dosya.dev`. Das aktuelle Plugin deklariert SDK 14 und Version 0.1.0.
- Die Sammlung muss zum **dosya.dev**-Veröffentlichungsdienst gehören und mindestens einmal veröffentlicht sein. Normale Sammlungen, fremde Dienste und unveröffentlichte dosya-Sammlungen haben keine nutzbare Galerie-URL.
- Zum Öffnen des gespeicherten Links muss der Lightroom-API-Schlüssel nicht gültig sein. Der Browserzugriff folgt weiterhin Passwort, Gültigkeit und Widerruf der Galerie.

Das Repository prüft Auswahl- und URL-Logik dieses Befehls mit Lua-Tests. Es dokumentiert keinen abgeschlossenen Test in Lightroom selbst. Testen Sie eine unkritische veröffentlichte Sammlung, bevor Sie den Befehl in eine Auslieferungsprüfung aufnehmen.

## Schritte

1. Suchen Sie in Lightroom Classic unter **Library** **Publish Services → dosya.dev**.
2. Wählen Sie genau die veröffentlichte Sammlung mit Ihrer Galerie. Ein Foto allein oder übergeordneter Sammlungssatz genügt der Sammlungsprüfung nicht.
3. Wählen Sie **Library → Plug-in Extras → Open dosya gallery**.
4. **Open dosya gallery** gilt erst als erfolgreich, wenn der Standardbrowser die auf dieser Sammlung gespeicherte entfernte URL lädt.
5. Vergleichen Sie Galerietitel und sichtbare Fotos mit der gewählten Lightroom-Sammlung, bevor Sie die Browser-URL weitergeben.

Sie können auch per Rechtsklick auf eine veröffentlichte dosya-Sammlung **Open gallery in browser** wählen. Für einzelne veröffentlichte Fotos gibt es **Show in dosya gallery**. Beide Wege nutzen die von Lightroom gelieferte URL des veröffentlichten Elements.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Lightroom Classic-Integrationsübersicht zum dosya-Veröffentlichungsdienst des Galerie-Öffnungsbefehls." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Befehl gehört zur Lightroom Classic-Veröffentlichungsintegration. Sie finden ihn in Lightroom-Menüs, nicht in der Navigation der dosya-Web-App. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Lightroom übergibt die vorhandene entfernte URL der gewählten Sammlung an das Betriebssystem. Der Standardbrowser öffnet die Galerie. Keine API-Anfrage für einen neuen Link ist nötig. Der Befehl veröffentlicht keine ausstehenden Fotos.

## Wenn sich die Galerie nicht öffnet

- Das Plugin zeigt **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.** Wählen Sie die Sammlungszeile und beenden Sie deren erstes **Publish**.
- Erscheint kein Browserfenster, testen Sie einen anderen gewöhnlichen Weblink aus Lightroom oder dem Betriebssystem. Der Befehl nutzt Lightrooms Browser-API.
- Meldet die Seite einen nicht verfügbaren Link, kehren Sie zu den Sammlungseinstellungen zurück. Ein widerrufener oder ungültiger Galerielink muss neu veröffentlicht oder verknüpft werden, bevor diese gespeicherte URL wieder funktioniert.
- Bei ausstehenden Änderungen öffnet der Link die derzeit aktive Galerie. Wählen Sie separat **Publish**, um die Änderungen hochzuladen.

## Weitere Anleitungen

- [Eine Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Galerieeinstellungen bearbeiten](/integrations/lightroom-edit-gallery-options)
