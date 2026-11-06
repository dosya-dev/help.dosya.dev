---
{
  "articleId": "hc-license-redeem",
  "locale": "de",
  "revision": 1,
  "title": "Speicherlizenz oder Gutschein einlösen",
  "summary": "Lösen Sie eine Gumroad-Lizenz oder einen Dosya-Gutschein sicher ein. Prüfen Sie das Speicherpaket, seine Laufzeit und seinen Beitrag in der Speicheraufstellung des Kontos.",
  "category": "account",
  "articleSlug": "redeem-license",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/redeem.tsx, apps/api/src/pages/api/licenses/redemption-intents.ts, apps/api/src/pages/api/licenses/redemption-claims/[claim].ts und apps/api/src/pages/api/licenses/redemption-claims/[claim]/activate.ts geprüft. Produktives Einlösen wurde nicht versucht.",
  "related": [
    "hc-license-manage",
    "hc-checkout-verify",
    "hc-storage-usage",
    "hc-contact-support"
  ],
  "keywords": [
    "Lizenz einlösen",
    "Gumroad-Lizenz",
    "Gutscheincode",
    "Speicherpaket",
    "Code einlösen",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d60b77eae70f48d9c7414a801c7fea75b4a5540917693df4bda5f2a4e1b34ea"
}
---
Die Seite nimmt eine **Gumroad-Lizenz** oder einen **Gutscheincode** an. Sie ersetzt den geheimen Code durch einen einmaligen Einlösenachweis, der ihn nicht preisgibt. Nur dieser bleibt während der Anmeldung erhalten.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/redeem-license-workflow-map-2026-10-14.webp" alt="Einlösen: Gumroad license oder Coupon code, gesicherter Nachweis, Kontobestätigung und Storage live." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geben Sie den geheimen Code einmal ein. Fahren Sie mit dem Einlösenachweis fort, aktivieren Sie das geprüfte Speicherpaket und prüfen Sie Storage live im richtigen Konto. <a class="workflow-map-full" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie `/redeem`, wählen Sie die richtige Bezugsquelle und geben Sie den Code ein. Gumroad-Eingaben sind auf 128 Zeichen, Gutscheine auf 64 begrenzt. Steuerzeichen werden in beiden Fällen abgewiesen. Gutscheine folgen `DOSYA-…`.
2. Fahren Sie bei **Ihr Lizenzcode wird gesichert** fort. Laut Seite ersetzt ein Einlösenachweis den Code. Der Code wird nicht im Browser gespeichert.
3. Melden Sie sich im richtigen Dosya-Konto an oder erstellen Sie es. Bestätigen Sie die E-Mail. Unbestätigte Adressen werden mit **Verify your dosya.dev email before redeeming a license.** abgewiesen.
4. Prüfen Sie Paketname, Speicherbeitrag, Bezugsquelle, Intervall/Enddatum und aktuelle Gesamtsumme. Bestätigen Sie die Aktivierung einmal.
5. Prüfen Sie **Speicher aktiv**. Öffnen Sie dann **Abrechnung** → **Eingelöste Speicherpakete** und gleichen Sie den Beitrag mit **Gesamte Obergrenze** ab.

Der Einlösenachweis verrät den Code nicht und gilt 15 Minuten. Nach fünf Versuchen mit unbekannten Gutscheinen gilt eine Sperre für 15 Minuten. Pro IP-Adresse sind höchstens 10 Nachweiserstellungen pro Stunde erlaubt. Bei Ausfall der Bezugsquelle erscheint **We could not verify this license right now. Please try again.** Der Nachweis bleibt für einen neuen Versuch erhalten. Die API erlaubt erneute Versuche bei vorübergehenden Reservierungskonflikten oder **This redemption is already in progress. Please try again shortly.** Bei fremd reserviertem Nachweis oder verwendetem, nicht mehr gültigem, ungültigem oder unverfügbarem Code brauchen Sie das zugehörige Konto oder einen anderen gültigen Nachweis.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage ledger mit Beitrag des eingelösten Speicherpakets und Wirkung auf die fettgedruckte Total limit." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gleichen Sie Adds mit der Speicheraufstellung ab, damit eine doppelte oder veraltete Einlösung nicht als neue Kapazität gilt. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Speicherpaket fügt die angegebene Bytezahl einmal hinzu. Der Browser setzt den Vorgang ohne Rohcode fort. **Abrechnung** dokumentiert die Laufzeit des Speicheranspruchs.

Bei **This coupon code was already used** oder **Dieser Einlösungslink ist nicht mehr gültig** besorgen Sie einen neuen gültigen Code. Nutzen Sie **Weiteren Code einlösen** nur für ein anderes Speicherpaket.

## Weitere Anleitungen

- [Eingelöste Speicherpakete verwalten](/account/manage-license-storage)
- [Speicher nach einem Upgrade prüfen](/account/plan-verify-storage-upgrade)
