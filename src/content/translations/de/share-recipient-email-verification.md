---
{
  "articleId": "hc-share-recipient-email-verification",
  "locale": "de",
  "revision": 1,
  "title": "E-Mail eines eingeladenen Empfängers bestätigen",
  "summary": "Nutzen Sie die eingeladene Adresse und einen sechsstelligen Code innerhalb von 15 Minuten und fünf Versuchen. Beheben Sie Fehler, ohne die Empfängerliste offenzulegen.",
  "category": "sharing",
  "articleSlug": "share-recipient-email-verification",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "Freigabe-E-Mail als Empfänger bestätigen",
    "Empfängerzugriff auf Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e6fb91b394e963b827416aa80191b8e30214574a71901a977905d0bab3434f8"
}
---
Private Freigaben verlangen Zugriff auf ein eingeladenes Postfach. Die Antwort beim Codeversand ist immer gleich und verrät nicht, ob eine Adresse zur Empfängerliste gehört.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" alt="Vier Schritte: eingeladene Adresse eingeben, neutrale Antwort lesen, binnen 15 Minuten/fünf Versuchen bestätigen und 30-Minuten-Freigabe erhalten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie eingeladenes Postfach und neuesten sechsstelligen Code. Verify lädt die eingeschränkte Freigabe mit vorübergehendem Browserzugriff neu. <a class="workflow-map-full" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Geben Sie bei **This file was shared privately** die genau eingeladene E-Mail ein und wählen Sie **Send code**.
2. Die Antwort ist immer **If address was invited, a 6-digit code is on its way. It expires in 15 minutes.** Nicht eingeladene Adressen sehen denselben Text, erhalten aber keine E-Mail.
3. Öffnen Sie die neueste **Your dosya.dev access code**-Nachricht. Prüfen Sie erwarteten Absender oder Inhalt. Ein neuer Code ersetzt den offenen alten.
4. Geben Sie sechs Ziffern ein und wählen Sie **Verify** binnen 15 Minuten. Nach fünf falschen Versuchen ist ein neuer Code nötig.
5. Nutzen Sie bei **That code has expired. Request a new one.** **Use a different email** und fordern Sie erneut an. Bei **That code is not correct** leeren Sie das Feld und nutzen nur die neueste Nachricht.
6. Lassen Sie nach Erfolg neu laden. Der Browser erhält 30 Minuten Empfängerfreigabe. Der Absender sieht die bestätigte Adresse; einzelne Aufruf-/Downloadzeilen bleiben anonym.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Empfängerseite mit Zugriffsprüfung vor einer geschützten Freigabe." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Die erste Prüfung eines privaten Links heißt **This file was shared privately**. Nutzen Sie eingeladenes Postfach und aktuellen sechsstelligen Code vor einem möglichen Passwort. <a href="/screenshots/password-recipient-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die eingeladene Adresse erreicht den Inhalt mit 30-Minuten-Browserfreigabe. Weder Anfrageantwort noch Zugriffsprotokoll legen die Empfängerliste offen.

**Codeanforderungen sind auf fünf je Link/IP in 15 Minuten begrenzt; Codeprüfungen auf zehn Anfragen im selben Fenster.**
**Der Code gilt nur für diesen Zweck. Senden Sie ihn nie an Absender oder Support.**

## Weitere Anleitungen

- [Nicht verfügbaren Link prüfen](/sharing/unavailable-link)
- [Empfängerbestätigung verwenden](/sharing/share-recipient-verification)
