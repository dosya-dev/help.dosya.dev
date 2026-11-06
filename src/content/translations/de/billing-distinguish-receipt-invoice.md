---
{
  "articleId": "hc-billing-distinguish-receipt-invoice",
  "locale": "de",
  "revision": 1,
  "title": "Zahlungsbeleg und Rechnung unterscheiden",
  "summary": "Nutzen Sie Dosyas Zahlungsbeleg als Nachweis der Zahlung. Prüfen Sie vor der Ablage Abrechnungsdaten, Datum, Status und Summen in der Stripe-Rechnung als PDF.",
  "category": "account",
  "articleSlug": "billing-distinguish-receipt-invoice",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/receipt.ts und apps/api/src/pages/api/billing/status.ts geprüft. Produktive Stripe-Datensätze wurden nicht geöffnet.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "Abrechnung: Zahlungsbeleg und Rechnung unterscheiden",
    "Abrechnung, Rechnungs- und Zahlungsdetails",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "06e76308029297cdfc3abad46f285ccb43d46fa14e29e5923eee69383fa90ad5"
}
---
Nach dem Stripe-Kauf zeigt Dosya zwei zusammengehörige Nachweise. **Bestellbeleg · Stripe** bestätigt die abgeschlossene Transaktion. Die verlinkte Stripe-Rechnung ist das zur Aufbewahrung bestimmte Abrechnungsdokument.


<figure class="help-screenshot"><a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp" alt="Zahlungsbeleg nach dem Kauf mit Payment received, View invoice und Details der Stripe-Transaktion." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bestätigen Sie den Kauf anhand des Zahlungsbelegs. Öffnen Sie dann die Stripe-Rechnung, um Nummer, Identität, Steuern, Währung und endgültige Summen zu prüfen. <a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie auf der Kaufbestätigungsseite **Bestellbeleg · Stripe**. Dort können **Rechnung**, **Datum**, **Tarif**, **Betrag**, **Karte**, **E-Mail** und **Speicher** stehen.
2. Prüfen Sie den Status **Zahlung eingegangen**. Bei **Zahlung wird verarbeitet** hat Stripe den Kauf noch nicht als bezahlt markiert. Speicher wird nach Zahlungsabschluss bereitgestellt.
3. Wählen Sie **Rechnung ansehen**, falls eine Rechnungs-URL verfügbar ist. Nutzen Sie das gehostete Dokument oder die PDF-Datei, wenn die Buchhaltung Rechnungsnummer, die Identität des Anbieters und des Kunden, Steuerdaten, Währung, Positionen und formalen Zahlungsstatus benötigt.
4. Öffnen Sie für ältere Transaktionen **Abrechnung → Rechnungen**. Gleichen Sie Zeitraum und Betrag ab und nutzen Sie das Symbol **PDF herunterladen**.

Der Zahlungsbeleg auf der Bestätigungsseite ist eine praktische Bildschirmübersicht. Zeilen können fehlen, wenn Stripe keine Daten liefert. **Abrechnung** zeigt bis zu 12 Stripe-Rechnungen ohne Entwürfe oder ungültige Rechnungen. Eine mit **upcoming** gekennzeichnete Schätzung ohne PDF kann davor stehen.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Abrechnungsseite im kostenlosen Tarif ohne bezahlte Rechnungen oder Stripe-Zahlungsbeleg." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ein kostenloses Konto ohne Stripe-Abrechnungsdaten liefert keine PDF-Rechnung für eine Zahlung als Buchhaltungsbeleg. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Bewahren Sie das Rechnungs-PDF für die Buchhaltung auf. Prüfen Sie im Zahlungsbeleg den dazugehörigen Kauf. Das Herunterladen eines der Dokumente ändert weder das Abonnement noch den Speicheranspruch.

Lassen sich die Belegdetails laut Meldung nicht laden, öffnen Sie **Abrechnung** und nutzen Sie die Rechnungsliste oder **Stripe-Portal öffnen**. Eine Schätzung für die nächste Rechnung belegt keine Zahlung. Warten Sie auf eine bezahlte Rechnung für den abgeschlossenen Zeitraum.

## Weitere Anleitungen

- [Rechnungen und Zahlungsdetails finden](/account/invoices-and-payment)
- [Rechnungszeitraum finden](/account/billing-locate-invoice-period)
