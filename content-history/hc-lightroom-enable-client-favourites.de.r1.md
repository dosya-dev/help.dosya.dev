---
{
  "articleId": "hc-lightroom-enable-client-favourites",
  "locale": "de",
  "revision": 1,
  "title": "Kundenfavoriten in einer Lightroom-Galerie aktivieren",
  "summary": "Aktivieren Sie Favoriten für eine Lightroom-Galerie und prüfen Sie die Besucherfunktionen. Bereiten Sie den Katalog für den späteren Import der Kundenauswahl vor.",
  "category": "integrations",
  "articleSlug": "lightroom-enable-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom Kundenfavoriten aktivieren",
    "Lightroom Galerieeinstellungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc7011f50d61fea20bf0e4bcfc61924dd2ac1f41d34748d2d901a7c93be8150b"
}
---
Favoriten werden je Galerie über **Let clients pick favourites** aktiviert. Das verändert die Kundenseite. Es importiert die Auswahl nicht automatisch in Lightroom und setzt weder Pick-Markierungen noch Farbmarkierungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Edit Gallery der richtigen Sammlung öffnen und den Titel prüfen. Favoriten speichern und eine Ablehnung beachten. Optionale Pick- oder Farbmarkierungen für die Synchronisierung wählen. Kundenauswahl synchronisieren und die Kundensammlung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Edit Gallery der richtigen Sammlung öffnen und den Titel prüfen“ und endet mit „Kundenauswahl synchronisieren und die Kundensammlung prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie unter Publish Services per Rechtsklick auf die richtige dosya-Sammlung **Edit Gallery**. Prüfen Sie den Titel, damit Sie keine andere Kundengalerie ändern.
2. Aktivieren Sie **Let clients pick favourites**. Bei einer unveröffentlichten Sammlung wartet dies bis zur ersten Veröffentlichung; eine bestehende Galerie wird beim Speichern sofort aktualisiert.
3. Speichern Sie. Lehnt der Server ab, meldet Lightroom `Gallery settings were not updated: <error>` und das bisherige Online-Verhalten bleibt bestehen.
4. Öffnen Sie die Galerie privat und geben Sie sich als Testkunde zu erkennen. Markieren Sie mindestens ein Foto. Lassen Sie die Auswahl offen oder senden Sie sie ab, um beide Zustände zu testen.
5. Bearbeiten Sie in Lightroom bei Bedarf **Client selections** in den Diensteinstellungen. **Set the Pick flag** und **Set color label** steuern Katalogmarkierungen bei der Synchronisierung.
6. Wählen Sie die Sammlung und **Library > Plug-in Extras > Sync client selections from dosya**. Prüfen Sie die Abschlussmeldung und die neue Kundensammlung.

**Bestehende Kunden.** Ausschalten entfernt die Auswahloberfläche, bereinigt aber nicht automatisch den Katalog. Führen Sie eine erfolgreiche Synchronisierung aus, solange Sie den gewünschten Zustand noch prüfen können. Entfernen Sie nicht mehr gewünschte lokale Pick- oder Farbmarkierungen von Hand.

**Bedeutung des Absende-Status.** Lightroom schreibt `in progress`, wenn der Kunde die Auswahl nicht gesendet hat, und `submitted`, wenn `submitted_at` vorhanden ist. In beiden Zuständen können gewählte Fotos in die Kundensammlung übernommen werden.

## Erwartetes Ergebnis

Besucher, die ihren Namen angegeben haben, können Fotos als Favoriten markieren. Eine spätere Lightroom-Synchronisierung ruft die Testauswahl mit dem richtigen Kunden und Absende-Status ab.

## Weitere Anleitungen

- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Eine Freigabe mit Passwort schützen](/sharing/password-link)
