---
{
  "articleId": "hc-lightroom-copy-gallery-link",
  "locale": "de",
  "revision": 1,
  "title": "Einen Lightroom-Galerielink kopieren und weitergeben",
  "summary": "Kopieren Sie die entfernte URL einer veröffentlichten Lightroom-Sammlung. Nutzen Sie bei Bedarf das Ersatzfeld zum Kopieren und prüfen Sie vor Weitergabe genau die richtige Kundengalerie.",
  "category": "integrations",
  "articleSlug": "lightroom-copy-gallery-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/Info.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom Galerielink kopieren",
    "Lightroom Kundenauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "344ae3d92359902a001755c6014716f6906350c9feef9d76f9a4ea7e84d5ef17"
}
---
**Copy gallery link** liest die entfernte URL der aktiven veröffentlichten dosya-Sammlung. Es erstellt keinen Link. Die erste Veröffentlichung muss abgeschlossen und im Bereich Publish Services die richtige Sammlung gewählt sein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: eine veröffentlichte dosya-Sammlung wählen, keine normale Sammlung. Gallery link copied und die HTTPS-URL im Ergebnis prüfen. URL privat öffnen und richtige Galerie bestätigen. Geprüfte Adresse senden und nach Neuverknüpfung ersetzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Eine veröffentlichte dosya-Sammlung wählen, keine normale Sammlung“ und endet mit „Geprüfte Adresse senden und nach Neuverknüpfung ersetzen“. <a class="workflow-map-full" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie in Publish Services genau die veröffentlichte dosya-Sammlung zur Weitergabe. Eine normale Sammlung oder die eines anderen Plugins wird nicht akzeptiert.
2. Wählen Sie **Library > Plug-in Extras > Copy gallery link**. Ohne entfernte URL meldet Lightroom `Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.`
3. Warten Sie unter macOS oder Windows auf **Gallery link copied** und die URL. Über den Systembefehl kopiert der Befehl nur eindeutig sichere HTTPS-URLs.
4. Ist Kopieren nicht verfügbar oder scheitert es, öffnet Lightroom **Gallery link** mit wählbarem URL-Feld. Markieren und kopieren Sie es von Hand.
5. Öffnen Sie die URL vor dem Senden privat. Prüfen Sie Titel, Titelbild, Fotos, Passwortabfrage, Gültigkeit, Favoriten und Downloads für den richtigen Kunden.
6. Senden Sie diese geprüfte URL über Ihren gewählten Kanal. Meldet eine spätere Veröffentlichung den widerrufenen oder ungültigen alten Link und eine neue URL, ersetzen Sie die gespeicherte Nachricht oder Vorlage.

**Zugriff bleibt beschränkt.** Kopieren umgeht weder Passwort, Empfängerregel, reinen Ansichtsmodus noch Gültigkeit. Empfänger erhalten dieselbe öffentliche Galerieroute wie bei **Open dosya gallery**.

**Zwischenablage.** Nach URL-Prüfung nutzt das Plugin unter macOS `pbcopy` und unter Windows `clip`. Andere Umgebungen erhalten das wählbare Feld statt einer falschen Erfolgsmeldung.

## Erwartetes Ergebnis

Die kopierte oder von Hand gewählte HTTPS-URL öffnet die richtige aktive Galerie mit ihren aktuellen Zugriffsregeln. Die weitergegebene Nachricht enthält genau diese geprüfte Adresse.

## Weitere Anleitungen

- [Kundenfavoriten aktivieren](/integrations/lightroom-enable-client-favourites)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
