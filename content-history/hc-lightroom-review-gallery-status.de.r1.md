---
{
  "articleId": "hc-lightroom-review-gallery-status",
  "locale": "de",
  "revision": 1,
  "title": "Den Lightroom-Galeriestatus in dosya prüfen",
  "summary": "Lesen Sie in der Galeriezeile des aktiven Workspaces die Angaben zu Fotos, Kunden, Auswahl und Linkstatus. Öffnen Sie den Link und prüfen Sie die veröffentlichte Sammlung.",
  "category": "integrations",
  "articleSlug": "lightroom-review-gallery-status",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/galleries/index.ts, apps/api/src/lib/galleries/store.ts, apps/api/src/lib/galleries/limits.ts, apps/api/src/lib/galleries/access.ts quellengeprüft. Galeriedaten aus der Produktion wurden nicht angefordert.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom Galeriestatus prüfen",
    "Lightroom Galerie verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d16d27b08133cfb73b042ff76a4ddfd7e54b3e5f84d039436064527cb9669ddd"
}
---
Die Tabelle **Galerien** unter **Integrationen → Lightroom Classic** gilt für den aktiven dosya-Workspace. Sie zeigt den Status nur lesend. Veröffentlichen und Bearbeiten der Galerie bleiben in Lightroom Classic.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" alt="Vier Schritte: aktiven Workspace wählen, Fotoanzahl der Galerie prüfen, Linkstatus verstehen und die Galerie abgemeldet testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: aktiven Workspace wählen, Fotoanzahl der Galerie prüfen, Linkstatus verstehen und die Galerie abgemeldet testen. <a class="workflow-map-full" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wechseln Sie in dosya zum Workspace der veröffentlichten Sammlung. Öffnen Sie **Integrationen → Lightroom Classic**.
2. Suchen Sie den Galerietitel und lesen Sie die Fotoanzahl darunter. Der Server erlaubt höchstens 10.000 registrierte Galerieelemente.
3. Prüfen Sie **Kunden**. Bei aktiven Favoriten erscheinen Anzahlen benannter Kunden und Auswahlen, sonst **Auswahl deaktiviert**.
4. Lesen Sie **Link** genau: **Veröffentlicht**, **Passwortgeschützt**, **Link nicht mehr gültig**, **Freigabelink widerrufen** oder **Link entfernt**. Eine gespeicherte URL macht widerrufene oder ungültige Links nicht nutzbar.
5. Nutzen Sie **Kopieren** nur bei vorhandenem Link oder wählen Sie das Öffnungssymbol. Bei fehlender Zwischenablage meldet dosya **Der Link ließ sich nicht kopieren.** und verweist auf Kopieren aus der Adressleiste.
6. Öffnen Sie den Link abgemeldet. Vergleichen Sie Titel und sichtbare Fotos mit der gewünschten Lightroom-Sammlung, bevor Sie ihn an einen Kunden senden.

Die Seite lädt neueste Galerie-API-Seiten zuerst, derzeit höchstens 20. Serverseiten haben standardmäßig 50 Zeilen, höchstens 100. Galerien anderer Mitglieder sehen Sie nur, wenn Ihre Rolle alle Freigaben ansehen darf und der Galerieordner in Ihrem erlaubten Zugriffsbereich liegt.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum Prüfen des Lightroom-Galeriestatus in dosya: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Prüfen des Lightroom-Galeriestatus in dosya: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die aktive Workspace-Zeile zeigt gewünschten Titel, registrierte Fotoanzahl, Kunden-/Auswahlstatus und aktuellen Linkzustand. Die geöffnete öffentliche Galerie entspricht der veröffentlichten Sammlung, keiner ähnlich benannten Zeile anderswo.

Bei **Noch keine Galerien. Veröffentlichen Sie eine Sammlung über Lightroom Classic, damit sie hier erscheint.** prüfen Sie Workspace und Konto. **Ihre Galerien ließen sich nicht laden. Versuchen Sie es erneut.** ist ein Abruffehler, kein Ergebnis einer leeren Galerie.

## Weitere Anleitungen

- [Eine Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Galerieeinstellungen bearbeiten](/integrations/lightroom-edit-gallery-options)
