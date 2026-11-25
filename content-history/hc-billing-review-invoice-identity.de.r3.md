---
{
  "articleId": "hc-billing-review-invoice-identity",
  "locale": "de",
  "revision": 3,
  "title": "Angaben zum Rechnungsempfänger prüfen",
  "summary": "Prüfen Sie Kundenangaben, Rechnungsadresse, Steuerfelder, Währung und Rechnungsnummer der Stripe-Rechnung, bevor Sie sie für die Buchhaltung oder Kostenerstattung speichern.",
  "category": "account",
  "articleSlug": "billing-review-invoice-identity",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts und apps/api/src/pages/api/billing/portal.ts geprüft. Produktive Rechnungen wurden nicht geöffnet.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "Abrechnung: Rechnungsidentität prüfen",
    "Abrechnung, Rechnungs- und Zahlungsdetails",
    "dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f5d6389f6b5f2f83efc38e6c71a3dcb3f55fa4cc1f1193dea20eaace40487e7"
}
---
Prüfen Sie die Angaben zum Rechnungsempfänger auf der Stripe-Rechnung. Die Liste von dosya unter **Abrechnung** zeigt Zeitraum, Betrag und Status, aber keine Felder für Kundenadresse oder Steuern.


<figure class="help-screenshot"><a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp" alt="Rechnungsprüfung von Billing und Download PDF zu Stripes Feldern für Kunde, Adresse, Steuern, Währung und Rechnungsnummer." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie das endgültige Stripe-Dokument. Prüfen Sie Kundenidentität und Steuerfelder vor der Ablage für die Buchhaltung. <a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung → Rechnungen** und laden Sie das PDF für den richtigen Zeitraum herunter. Alternativ wählen Sie nach einem abgeschlossenen Kauf **Rechnung ansehen**.
2. Prüfen Sie Rechnungsnummer, Ausstellungs-/Zahlungsdatum, Währung, Kundenname, E-Mail, Rechnungsadresse und etwaige Stripe-Steuerkennungen.
3. Gleichen Sie Beschreibung und Menge von Tarif oder Erweiterung mit der **Speicheraufstellung** von dosya ab. Vergleichen Sie den Rechnungsbetrag mit der Zeile unter **Abrechnung**.
4. Nutzen Sie die maskierten Kartendaten nur als Zusatzhinweis. Liefert Stripe eine Standardkarte, zeigt dosya die Kartenmarke und die letzten vier Ziffern.
5. Bei falschen Angaben zum Rechnungsempfänger notieren Sie die Rechnungsnummer und kontaktieren Sie den Abrechnungssupport vor der nächsten Rechnung. dosya bietet hier Zugriff auf Zahlungsarten und Rechnungen. Die Angaben zum Rechnungsempfänger lassen sich hier jedoch nicht bearbeiten.

Änderungen an den Angaben im Portal ändern eine endgültige Rechnung nicht automatisch. Bewahren Sie das Original und den korrigierten Datensatz gemäß Ihrem Buchhaltungsprozess auf. Fragen Sie den Abrechnungssupport nach einer Korrektur früherer Rechnungen.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Abrechnung in dosya im kostenlosen Tarif ohne Kundenadresse oder Steuerangaben in der Oberfläche." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Diese Seite in dosya zeigt keine Angaben zum Rechnungsempfänger. Prüfen Sie die Angaben in der gehosteten oder heruntergeladenen Stripe-Rechnung. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Rechnung benennt den richtigen Kunden und die Transaktion. Sie lässt sich eindeutig dem dosya-Abonnementzeitraum zuordnen und ablegen. Ihre Prüfung ändert nichts am Konto.

Fehlt das PDF-Symbol, ist die Zeile eventuell **upcoming** oder Stripe lieferte kein `invoice_pdf`. Öffnen Sie für die gehostete Rechnung das Portal oder warten Sie auf die endgültige Rechnung statt der Schätzung.

## Weitere Anleitungen

- [Zahlungsbelege und Rechnungen unterscheiden](/account/billing-distinguish-receipt-invoice)
- [Zahlungsart aktualisieren](/account/billing-update-payment-method)
