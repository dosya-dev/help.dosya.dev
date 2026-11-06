---
{
  "articleId": "hc-billing-invoices",
  "locale": "de",
  "revision": 1,
  "title": "Rechnungen finden und Zahlungsdetails aktualisieren",
  "summary": "Finden Sie die letzten und kommenden Stripe-Rechnungen, laden Sie verfügbare PDFs sicher herunter, prüfen Sie die belastete Karte und öffnen Sie das Portal für Zahlungsänderungen.",
  "category": "account",
  "articleSlug": "invoices-and-payment",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts und apps/api/src/pages/api/billing/receipt.ts geprüft. Produktive Stripe-Datensätze wurden nicht geöffnet.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot",
    "hc-profile-settings",
    "hc-contact-support"
  ],
  "keywords": [
    "Abrechnungsrechnung",
    "Rechnung herunterladen",
    "Zahlungsart",
    "Stripe-Portal",
    "kommende Rechnung",
    "Abrechnungsdetails",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "908f13a7f23c41f98bdc6166d585f50e924fb75ec3d8c0a03e5e11daaf35e8e5"
}
---
**Abrechnung** bündelt das aktive Abonnement, Hinweise zur Standardkarte, den jüngsten Rechnungsverlauf und Links zum geschützten Stripe-Portal.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" alt="Abrechnungsübersicht mit Subscription, Next invoice, Invoices, Open Stripe portal und Manage payment method." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Seite bündelt die aktuelle Abonnementschätzung, die letzten endgültigen Rechnungen und sichere Zugänge zu Stripes Abrechnungswerkzeugen. <a class="workflow-map-full" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung**. Lesen Sie unter **Abonnement** Preis, Intervall, Verlängerungs-/Enddatum, Statusmarkierung und gegebenenfalls die maskierte Karte.
2. Prüfen Sie bei einem nicht gekündigten Abonnement **Nächste Rechnung: [amount] am [date]**. Stripes Schätzung kann sich noch ändern.
3. Gleichen Sie unter **Rechnungen** Zeitraum, Betrag und Status ab. Dosya fordert 12 Stripe-Rechnungen an, lässt Entwürfe und ungültige Einträge weg und zeigt **PDF herunterladen** nur bei gelieferter PDF-URL.
4. Wählen Sie **Stripe-Portal öffnen** für gehostete Stripe-Abrechnungsdaten oder **Zahlungsmethode verwalten** zum Ersetzen der Standardkarte.
5. Kehren Sie zu **Abrechnung** zurück und laden Sie die Seite neu, bevor Sie sich auf die geänderte Karte oder eine neue endgültige Rechnung verlassen.

**Abrechnung** gehört zum angemeldeten Konto, nicht zur Workspace-Rolle. API-Schlüssel gewähren keinen Zugriff. Behandeln Sie die Portal-URL wie Zugangsdaten: Wer sie hat, kann zugreifen. Teilen Sie sie nicht und kopieren Sie sie nicht in Supportnachrichten.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Konto im kostenlosen Tarif ohne Abonnement, Standardkarte, kommende Belastung oder herunterladbare Rechnungszeilen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wenn Sie beim Zuordnen einer bezahlten Belastung diesen Zustand sehen, ist meist das falsche Konto angemeldet. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die gewünschte Rechnung wird von Stripe heruntergeladen. Der kommende Betrag gilt als Schätzung. Änderungen der Zahlungsart sind an Kartenmarke und letzten vier Ziffern erkennbar.

**Die Abrechnungsdaten ließen sich nicht laden.** bedeutet, dass die Statusabfrage scheiterte. Scheitert nur der Rechnungsabruf, kann **Abrechnung** ansonsten mit einem leeren Verlauf geladen werden. Prüfen Sie das Stripe-Portal, bevor Sie daraus schließen, dass es keine Rechnungen gibt.

## Weitere Anleitungen

- [Rechnungszeitraum finden](/account/billing-locate-invoice-period)
- [Zahlungsart aktualisieren](/account/billing-update-payment-method)
