---
{
  "articleId": "hc-lightroom-gallery-downloads",
  "locale": "de",
  "revision": 1,
  "title": "Downloads in voller Größe aus einer Lightroom-Galerie steuern",
  "summary": "Wählen Sie für eine Lightroom-Galerie zwischen Downloads in voller Größe und reinem Ansehen. Prüfen Sie die Metadatenentfernung und den vollständigen Zugriff aus Empfängersicht.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-downloads",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/visibility.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom Galerie Downloads steuern",
    "Lightroom Galerieeinstellungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "5353921e2e10ee33043933ab792a5684c70927d568512eeda8a957a3d7195a01"
}
---
Das Menü **Downloads** legt fest, ob über den Galerie-Freigabelink Downloads möglich sind. **Clients can download full size** nutzt `none`. **View only, no downloads** nutzt `view_only`: Die öffentliche Vorschau bleibt möglich, Downloads werden gesperrt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Edit Gallery für die richtige Sammlung öffnen und den Kundenlink notieren. Metadatenentfernung nur für geeignete Downloads wählen. Die Galerie privat testen und Vorschau von Download unterscheiden. Fehler beim Speichern lesen und erst nach Beheben der Ursache erneut versuchen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Edit Gallery für die richtige Sammlung öffnen und den Kundenlink notieren“ und endet mit „Fehler beim Speichern lesen und erst nach Beheben der Ursache erneut versuchen“. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie per Rechtsklick auf die richtige veröffentlichte Sammlung **Edit Gallery**. Prüfen Sie Galerietitel und bestehenden Kundenlink.
2. Wählen Sie unter **Downloads** entweder **Clients can download full size**, wenn Empfänger die Originale speichern dürfen, oder **View only, no downloads** für reine Vorschau.
3. Bleiben Downloads erlaubt, wählen Sie bei Bedarf **Remove photo metadata from downloads**. Das verändert die Download-Ausgabe, soweit der Server das Format sicher umschreiben kann.
4. Speichern Sie die Galerieeinstellungen. Bestehende Galerien werden sofort aktualisiert; eine unveröffentlichte Sammlung übernimmt die Wahl bei der ersten Veröffentlichung.
5. Öffnen Sie den Link privat und testen Sie die sichtbaren Empfängerfunktionen. Reines Ansehen soll Vorschauen erhalten, aber keine Dateidownloads erlauben.
6. Bleibt das Verhalten unverändert, prüfen Sie Lightroom auf `Gallery settings were not updated: <error>`. Beheben Sie die Workspace- oder Verbindungsablehnung und speichern Sie erneut.

**Was volle Größe bedeutet.** Der Download ist die vollständige für die Galerie gespeicherte Datei. Mit den Standardwerten des Veröffentlichungsdienstes ist das ein JPEG mit Qualität 85 und höchstens 2560 Pixeln an der langen Seite, kein Kameraoriginal.

**Keine vollständige Sperre.** Das Lightroom-Menü mit zwei Auswahlwerten setzt kein `full_lock`. Ein Galeriepasswort richten Sie separat über **Set password...** ein. Der normale Vergleich des Downloadmodus stuft bestehende Links mit vollständiger Sperre nicht herab.

**Metadatenumfang.** Metadaten werden aus Downloads entfernt, nicht aus dem Lightroom-Katalog oder dem bereits gerenderten Cloud-Datensatz. Kann der Dienst ein Format nicht sicher umschreiben, kann er es ablehnen, statt eine falsche Datenschutzgarantie zu geben.

## Erwartetes Ergebnis

Die aktive Galerie zeigt weiterhin Fotovorschauen. Sie bietet entweder Downloads in voller Größe oder nur Ansichtszugriff. Die gewählte Metadatenregel gilt für geeignete Downloads.

## Weitere Anleitungen

- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Eine Freigabe mit Passwort schützen](/sharing/password-link)
