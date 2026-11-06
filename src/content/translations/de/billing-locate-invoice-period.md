---
{
  "articleId": "hc-billing-locate-invoice-period",
  "locale": "de",
  "revision": 1,
  "title": "Rechnung für einen Abrechnungszeitraum finden",
  "summary": "Ordnen Sie eine Dosya-Zahlung nach Stripe-Abrechnungszeitraum, Betrag und Status zu. Laden Sie das richtige PDF aus dem Verlauf mit 12 Rechnungen sicher herunter.",
  "category": "account",
  "articleSlug": "billing-locate-invoice-period",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx und apps/api/src/pages/api/billing/status.ts geprüft: 12-Rechnungen-Grenze, Statusfilter, PDF, nächste Rechnung und Zeitlimit von 10 Sekunden. Produktive Stripe-Datensätze wurden nicht geöffnet.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "Abrechnungszeitraum einer Rechnung finden",
    "Abrechnung, Rechnungs- und Zahlungsdetails",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "d4fcd4b2d14a9d3458feeaaddfb8ed2eef57569454528ffc5103e199337d3806"
}
---
Der Bereich **Rechnungen** unter **Abrechnung** zeigt Stripe-Zeiträume als Anfangsdatum **bis** Enddatum. Es folgen Betrag, Status und eine PDF-Aktion, falls Stripe ein PDF liefert.


<figure class="help-screenshot"><a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp" alt="Invoices-Liste mit Zeitraum, Betrag, Status und Download PDF für einen endgültigen Stripe-Datensatz." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gleichen Sie Zeitraum und Betrag mit der Zahlung ab. Wählen Sie dann Download PDF bei der richtigen endgültigen Rechnung. <a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung** im Konto des Abonnementinhabers. Workspace-Rollen gewähren keinen Zugriff auf fremde Abrechnungskonten.
2. Notieren Sie Datum, Betrag, Währung und Kartenabrechnungsreferenz der zuzuordnenden Zahlung.
3. Vergleichen Sie unter **Rechnungen** Zeitraum und Betrag. Die API ruft höchstens 12 Rechnungen ab und filtert Entwürfe und ungültige Rechnungen heraus.
4. Wählen Sie für eine frühere Belastung nicht **upcoming**. Diese Schätzung hat kein PDF und kann sich bis zur endgültigen Stripe-Rechnung ändern.
5. Öffnen Sie bei der passenden endgültigen Zeile **PDF herunterladen**. Prüfen Sie Rechnungsnummer und Status paid/open im Stripe-Dokument.

Der Listenbetrag ist Stripes `amount_paid`, ersatzweise `amount_due`. Er wird nicht aus dem heutigen Katalogpreis neu berechnet. Das ist für Rabatte, Altpreise, Steuern, Gutschriften und anteilige Verrechnungen relevant.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Abrechnungsansicht im kostenlosen Tarif zur Erkennung eines Kontos ohne passende Rechnungszeilen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sehen Sie diese Ansicht des kostenlosen Tarifs statt des erwarteten Verlaufs, prüfen Sie, ob **Abrechnung** im Konto des Abonnementinhabers geöffnet ist. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das gespeicherte PDF deckt den gewünschten Anfangs- und Endzeitpunkt ab und passt zur Kontobelastung. Das Öffnen und Herunterladen sind reine Lesezugriffe.

Liegt der Zeitraum vor den Zeiträumen der sichtbaren 12 Datensätze, wählen Sie **Stripe-Portal öffnen** für Stripes längeren Kundenverlauf. **Noch keine Rechnungen** bedeutet, dass die API keine passenden Einträge lieferte. Prüfen Sie das angemeldete Konto vor einer Anfrage beim Abrechnungssupport.

## Weitere Anleitungen

- [Rechnungsidentität prüfen](/account/billing-review-invoice-identity)
- [Rechnung und Tarif abgleichen](/account/billing-reconcile-invoice-plan)
