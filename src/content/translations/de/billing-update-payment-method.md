---
{
  "articleId": "hc-billing-update-payment-method",
  "locale": "de",
  "revision": 1,
  "title": "Zahlungsart im Abrechnungsportal aktualisieren",
  "summary": "Öffnen Sie das geschützte Stripe-Portal über Dosyas Abrechnung. Ersetzen Sie die Zahlungsart für Ihr Abonnement und prüfen Sie danach die maskierten Kartendaten.",
  "category": "account",
  "articleSlug": "billing-update-payment-method",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts und apps/api/src/pages/api/billing/receipt.ts geprüft. Das produktive Stripe-Portalverhalten wurde nicht erprobt.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "Abrechnung: Zahlungsart aktualisieren",
    "Abrechnung, Rechnungs- und Zahlungsdetails",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "8df5b2aa3595271ad3faa50607c1ff290ea8af93ad2984c120963c79e94bb76b"
}
---
Zahlungsdetails werden im Stripe-Kundenportal verwaltet. Dosya erstellt die Portalsitzung nur für ein angemeldetes Konto mit bestehendem Stripe-Kundendatensatz.


<figure class="help-screenshot"><a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp" alt="Abrechnungsaktionen mit Manage payment method, Stripe-Portal-Anmeldung und aktualisierter maskierter Karte." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie Manage payment method und ändern Sie die Zahlungsart in Stripe. Prüfen Sie nach Ihrer Rückkehr die neue Kartenmarke und die letzten vier Ziffern. <a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung**. Prüfen Sie Abonnementtarif, Verlängerungsdatum und angezeigte Kartenmarke und die letzten vier Ziffern.
2. Wählen Sie **Zahlungsmethode verwalten**. Während Dosya eine kurzzeitig gültige Portal-URL anfordert, erscheint **Wird geöffnet…**.
3. Fügen Sie in Stripe eine Zahlungsart hinzu oder ersetzen Sie sie. Legen Sie sie bei Aufforderung als Standard für das Abonnement fest. Verlangt die Bank eine Authentifizierung, folgen Sie Stripes Schritten.
4. Kehren Sie über die Rückkehraktion des Portals zu Dosyas **Abrechnung** zurück. Laden Sie die Seite neu und prüfen Sie die maskierte Kartenzeile.

Dasselbe Portal erreichen Sie mit **Stripe-Portal öffnen** unter **Rechnungen**. Für Tarifwechsel und Kündigungen in Selbstbedienung nutzt Dosya eigene Abläufe mit Schutzprüfungen. Wählen Sie dafür **Tarif wechseln** oder **Abonnement kündigen** unter **Abrechnung**.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Kostenloser Tarif ohne verwaltbaren Stripe-Kunden oder verwaltbare Abonnementzahlungsart." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dieses Konto kann die Zahlungsartverwaltung erst öffnen, wenn dafür Stripe-Abrechnungsdaten zum Kundenkonto vorliegen. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Stripe speichert die neue Zahlungsart. Dosya zeigt danach Marke und letzte vier Ziffern. Kartennummern werden in Dosyas Oberfläche nicht offengelegt.

**No billing account found. Subscribe to a plan first.**: Es gibt keinen verwaltbaren Stripe-Kunden für das Konto. **Failed to create portal session**: Es wurde keine nutzbare Portal-URL geliefert. Laden Sie **Abrechnung** vor einem erneuten Versuch neu. Eine fehlende Kartenzeile kann auch bedeuten, dass Stripe trotz bestehendem Abonnement keine Standardkarte zurückgab.

## Weitere Anleitungen

- [Rechnungen und Zahlungsdetails finden](/account/invoices-and-payment)
- [Rechnungsidentität prüfen](/account/billing-review-invoice-identity)
