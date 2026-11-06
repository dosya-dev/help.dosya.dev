---
{
  "articleId": "hc-lightroom-gallery-password",
  "locale": "de",
  "revision": 1,
  "title": "Eine Lightroom-Galerie mit Passwort schützen",
  "summary": "Setzen Sie ein Lightroom-Galeriepasswort, das nach Entfernen äußerer Leerzeichen mindestens acht Zeichen lang ist. Prüfen Sie die sofortige Anwendung und die Workspace-Vorgaben.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-password",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom Galerie Passwort",
    "Lightroom Galerieeinstellungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "61a5e5e8148d314dfcf8054131be8161da2e5d6619c227e79c2a11df22e0d832"
}
---
Ein Galeriepasswort schützt den bestehenden Kundenlink. Lightroom entfernt führende und nachgestellte Leerzeichen, bevor es beide Eingaben und die Mindestlänge prüft. Das gespeicherte Passwort muss danach mindestens acht Zeichen enthalten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Edit Gallery öffnen und die Passwortfunktionen der Sammlung suchen. Zu kurze oder unterschiedliche Eingaben auf mindestens acht Zeichen nach Entfernen äußerer Leerzeichen korrigieren. Das Passwort privat ohne gespeicherte Sitzung testen. Geheimnis separat senden und Entfernen in neuer Sitzung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Edit Gallery öffnen und die Passwortfunktionen der Sammlung suchen“ und endet mit „Geheimnis separat senden und Entfernen in neuer Sitzung prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie per Rechtsklick auf die veröffentlichte dosya-Sammlung **Edit Gallery**. Suchen Sie unter **dosya gallery** die Zeile **Password**.
2. Wählen Sie **Set password...**. Geben Sie unter **Password:** und **Confirm:** denselben Wert ein: mindestens acht Zeichen ohne führende und nachgestellte Leerzeichen.
3. Beheben Sie `The password needs at least 8 characters.` oder `The two passwords do not match.`, bevor Sie zum Sammlungsdialog zurückkehren.
4. Prüfen Sie den Status `Password set. Applied right away when you save (or on the first publish).` und speichern Sie **Edit Gallery**.
5. Öffnen Sie die Galerie privat und geben Sie das bereinigte Passwort ein. Bereits authentifizierte Sitzungen können die Abfrage verbergen; entscheidend ist eine neue Sitzung.
6. Geben Sie das Passwort separat weiter. Zum späteren Entfernen wählen Sie **Remove password**, speichern und prüfen Status sowie eine neue private Sitzung.

**Umgang mit dem Geheimnis.** Der ausstehende Klartext liegt im Lightroom-Passwortspeicher. Die Sammlungseinstellungen halten nur eine nicht geheime Referenz und Seriennummer. Nach Annahme durch dosya markiert das Plugin die Seriennummer als angewandt und leert den ausstehenden Passwortwert.

**Workspace-Richtlinie.** Erzwingt der Workspace Passwörter für Freigaben, lehnt er das Entfernen mit `This workspace requires a password on all share links` ab. Ein gescheitertes Update meldet `Gallery settings were not updated: ...`. Maßgeblich bleibt der bisherige Schutz.

## Erwartetes Ergebnis

Eine neue private Sitzung kann die Galerie ohne das angenommene Passwort nicht öffnen. Nach richtiger Eingabe öffnet sich derselbe Link. Nach Anwendung hält Lightroom keinen ausstehenden Passwortwert mehr.

## Weitere Anleitungen

- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Eine Freigabe mit Passwort schützen](/sharing/password-link)
