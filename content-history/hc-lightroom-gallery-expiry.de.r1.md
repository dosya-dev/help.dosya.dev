---
{
  "articleId": "hc-lightroom-gallery-expiry",
  "locale": "de",
  "revision": 1,
  "title": "Die Gültigkeit eines Lightroom-Galerielinks festlegen",
  "summary": "Legen Sie die Gültigkeit eines Lightroom-Galerielinks auf null bis 365 Tage fest. Beachten Sie Workspace-Obergrenzen und prüfen Sie nach dem Speichern das tatsächliche Serverdatum.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-expiry",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/settings.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom Galerielink Gültigkeit",
    "Lightroom Galerieeinstellungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "70a5102f6c214d8c2fbe38e18575ab3d83ed67bc80d2610d05e1268618e9a70c"
}
---
**Link expires after** nimmt ganze Zahlen von 0 bis 365 an. Null fordert einen unbegrenzt gültigen Link an. Eine Workspace- oder Tarifobergrenze kann stattdessen ein früheres Serverdatum vorgeben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Edit Gallery öffnen und die aktuelle URL vor Änderungen notieren. Die Gültigkeit speichern; nur geänderte Werte werden übertragen. Eine durch Richtlinien verkürzte Frist als maßgeblich notieren. Die tatsächliche Gültigkeit in dosya prüfen und eine ersetzte URL austauschen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Edit Gallery öffnen und die aktuelle URL vor Änderungen notieren“ und endet mit „Die tatsächliche Gültigkeit in dosya prüfen und eine ersetzte URL austauschen“. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Edit Gallery** für die richtige dosya-Sammlung und notieren Sie vor der Gültigkeitsänderung den aktuellen Link.
2. Geben Sie 1 bis 365 für diese Anzahl Tage oder 0 für **never** ein. Lightroom begrenzt den Sammlungswert auf diesen Bereich.
3. Speichern Sie. Bei einer bestehenden Galerie sendet das Plugin den neuen relativen Tageswert nur, wenn er vom zuletzt angewandten Wert abweicht.
4. Lesen Sie Warnungen: `dosya set the link to expire on YYYY-MM-DD instead of never (your plan's limit).` bedeutet, dass der Server die Null-Tage-Anfrage ersetzt hat.
5. Notieren Sie bei verkürzter endlicher Gültigkeit das gemeldete `YYYY-MM-DD` aus `sooner than the N days asked for (your plan's limit)` als maßgebliche Frist.
6. Öffnen oder prüfen Sie den Link in dosya und bestätigen Sie dieses Datum. Danach sollte die alte URL nicht mehr funktionieren. Eine spätere Veröffentlichung kann einen neuen Link erstellen und melden.

**Zeitpunkt.** Der Server berechnet die relative Gültigkeit ab Annahme der Änderung. Wenn Sie denselben bereits angewandten Wert erneut speichern, verlängert das den Link nicht bei anderen Änderungen an der Sammlung.

**Neuer Link, neue Adresse.** Fehlt die Freigabe, ist sie widerrufen oder nicht mehr gültig, kann eine Veröffentlichung Ersatz erstellen. Sie meldet `The gallery's old link was revoked or had expired, so it has a new link: <url>`. Aktualisieren Sie Nachrichten an Empfänger entsprechend.

## Erwartetes Ergebnis

Die Galerie meldet die nach Richtlinien erlaubte Gültigkeit. Der aktuelle Link funktioniert bis zu dieser Frist. Ein vom Server verkürztes Datum haben Sie aus der Lightroom-Warnung übernommen.

## Weitere Anleitungen

- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)
- [Eine Freigabe mit Passwort schützen](/sharing/password-link)
