---
{
  "articleId": "hc-lightroom-edit-gallery-options",
  "locale": "de",
  "revision": 1,
  "title": "Einstellungen einer Lightroom-Kundengalerie bearbeiten",
  "summary": "Ändern Sie Titel, Favoriten, Downloads, Gültigkeit, Metadaten oder Passwort einer Lightroom-Galerie. Prüfen Sie den aktiven Link direkt nach dem Speichern.",
  "category": "integrations",
  "articleSlug": "lightroom-edit-gallery-options",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom Galerieeinstellungen bearbeiten",
    "Lightroom Galerieeinstellungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "bac00c1d022e38f5b69e87c5da23e24df477094af037a327332a2e30aff5ff90"
}
---
**Edit Gallery** kann eine veröffentlichte Galerie ohne Neuveröffentlichung der Fotos ändern. Speichern einer bestehenden Sammlung aktualisiert die Galerie sofort. Einstellungen einer unveröffentlichten Sammlung gelten erst bei ihrer ersten Veröffentlichung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Edit Gallery für die Zielsammlung öffnen und ihren aktiven Link prüfen. Volle Downloads oder reines Ansehen und Metadatenentfernung wählen. Passwort setzen oder entfernen; nach Kürzen von Rand-Leerzeichen mindestens acht Zeichen. Speichern, Kundenlink testen und Einstellungsfehler lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Edit Gallery für die Zielsammlung öffnen und ihren aktiven Link prüfen“ und endet mit „Speichern, Kundenlink testen und Einstellungsfehler lesen“. <a class="workflow-map-full" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Klicken Sie in Publish Services mit rechts auf die dosya-Zielsammlung und wählen Sie **Edit Gallery**. Sie muss bereits den zu ändernden Kundenlink haben.
2. Ändern Sie **Gallery title** oder **Let clients pick favourites**. Ein leerer Titel folgt dem Lightroom-Sammlungsnamen. Favoriten aktivieren die Kundenauswahl.
3. Wählen Sie **Clients can download full size** oder **View only, no downloads**. Entscheiden Sie über **Remove photo metadata from downloads**.
4. Setzen Sie **Link expires after** auf eine ganze Zahl von 0 bis 365. 0 fordert keine Gültigkeitsgrenze an. Workspace- oder Tarifgrenzen können sie verkürzen.
5. Nutzen Sie **Set password...** für mindestens acht Zeichen nach Entfernen von Rand-Leerzeichen oder **Remove password**. Bestätigen Sie vor dem Speichern beide Passwortfelder.
6. Speichern Sie und öffnen Sie den Kundenlink privat. Bei `Gallery settings were not updated: ...` kann die Fotoveröffentlichung weiterlaufen. Diese Änderungen kamen aber nicht alle in dosya an.

**Gleicher Link.** Normale Änderungen aktualisieren den bestehenden Freigabedatensatz statt einer neuen URL. Wurde er widerrufen oder ist er nicht mehr gültig, kann die nächste Veröffentlichung die Galerie neu verknüpfen und die neue URL melden.

**Workspace-Regeln gelten.** Ein Workspace kann Passwörter verlangen oder die Gültigkeit begrenzen. Lightroom meldet, wenn dosya ein früheres Gültigkeitsende setzt. Eine verweigerte Änderung ist eine Warnung. Nehmen Sie nicht an, dass dadurch die alte Zugriffsregel geändert wurde.

## Erwartetes Ergebnis

Bei normaler Änderung behält die aktive Galerie ihre URL. Titel, Auswahl, Download, Metadaten, Gültigkeit und Passwort verhalten sich nach den gespeicherten, von der Workspace-Richtlinie erlaubten Werten.

## Weitere Anleitungen

- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Eine Freigabe mit Passwort versehen](/sharing/password-link)
