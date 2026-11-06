---
{
  "articleId": "hc-billing-download-receipt",
  "locale": "de",
  "revision": 1,
  "title": "Zahlungsbeleg herunterladen",
  "summary": "Laden Sie die Stripe-Rechnung einer abgeschlossenen Zahlung als PDF herunter. Gleichen Sie vor der Ablage Abrechnungszeitraum, Betrag und Status mit der Dosya-Zeile ab.",
  "category": "account",
  "articleSlug": "billing-download-receipt",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts und apps/web/src/pages/checkout-success.tsx geprüft und abgeglichen. Keine Rechnung wurde bei Stripe oder aus einem Produktivkonto abgerufen.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "Zahlungsbeleg herunterladen",
    "Stripe-Rechnung als PDF",
    "Dosya-Abrechnungsrechnung",
    "Zahlungsbeleg für Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "97dfe2b1bb491d6fea248fea1d2257a33e73938101bdfa34cbc3699ccda8c11e"
}
---
Unter **Rechnungen** werden die neuesten **12** Stripe-Rechnungen des angemeldeten Kontos abgerufen; Entwürfe und ungültige Rechnungen werden ausgelassen. Jede übrige Zeile zeigt Beginn und Ende des Abrechnungszeitraums, Betrag, Status und ein PDF-Downloadsymbol, falls Stripe eine Rechnungs-PDF-URL liefert.

**upcoming** ist eine Prognose ohne PDF-Link. Nutzen Sie für einen Zahlungsnachweis eine abgeschlossene Zeile, üblicherweise mit **paid**. Die Datei ist das Rechnungs-PDF des Anbieters. Dosya erzeugt oder verändert dessen Inhalt nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" alt="Bereich Invoices: bezahlten Abrechnungszeitraum wählen und verfügbaren Stripe-PDF-Download öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie eine abgeschlossene Rechnungszeile mit Downloadsymbol. Die Schätzung <strong>upcoming</strong> liefert kein Zahlungsbeleg-PDF. <a class="workflow-map-full" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung** im Konto, das die Zahlung getätigt hat.
2. Suchen Sie unter **Rechnungen** die Zeile mit dem passenden Zeitraum und Betrag.
3. Prüfen Sie den Status. Nutzen Sie **upcoming** nicht als Zahlungsnachweis.
4. Wählen Sie bei einer Zeile mit PDF-URL das Downloadsymbol **PDF herunterladen**. Das Dokument öffnet sich in einem neuen Tab oder wird entsprechend der PDF-Downloadeinstellung des Browsers heruntergeladen.
5. Enthält das PDF Abrechnungsdaten, speichern Sie es an einem zugelassenen Speicherort.
6. Gleichen Sie PDF und Dosya-Zeile ab: Abrechnungszeitraum, belasteter Betrag, Dokumentwährung, Rechnungsstatus und abgerechneter Kunde müssen zur gewünschten Zahlung passen.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Dosya-Tarifübersicht: Konto und Abonnement vor Auswahl einer abgeschlossenen Rechnung bestimmen." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie das Abonnement unter **Abrechnung**, bevor Sie eine abgeschlossene Rechnung zuordnen. Rechnungszugriff gehört zum angemeldeten Konto, nicht zur Workspace-Rolle. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wenn das PDF-Symbol fehlt

Liefert Stripe keine `invoice_pdf`-URL, bleibt der Symbolplatz leer. Für die künstlich erzeugte Schätzung **upcoming** ist das zu erwarten. Entwürfe und ungültige Rechnungen fehlen vollständig in der Liste.

Wählen Sie **Stripe-Portal öffnen** in der Kopfzeile von **Rechnungen**, um den Rechnungsverlauf bei Stripe zu prüfen. Nutzen Sie das Portal auch, wenn eine abgeschlossene Zahlung existiert, aber ihr PDF-Link in der Dosya-Zeile fehlt.

Liefert Stripe die Daten, zeigt die Kaufbestätigungsseite den bezahlten Betrag, die Währung, die Rechnungsnummer, den Zahlungszeitpunkt, die Abrechnungs-E-Mail sowie die Kartenmarke und die letzten vier Ziffern. Dies sind Bestätigungsdetails. Das aufzubewahrende Dokument bleibt das Rechnungs-PDF oder die gehostete Rechnung bei Stripe.

## Fehlerbehebung

Meldet **Abrechnung** **Die Abrechnungsdaten ließen sich nicht laden.**, prüfen Sie die angemeldete E-Mail und laden Sie neu. Die Anbieterabfrage für Rechnungen ist auf 10 Sekunden begrenzt. Ein vorübergehender Anbieterfehler kann die Liste leer lassen, ohne das Abonnement zu ändern.

Bei falschem Kunden oder Betrag brechen Sie ab und kehren Sie zu Dosya zurück, statt Anbieterdaten zu bearbeiten. Prüfen Sie das angemeldete Dosya-Konto erneut. **Abrechnung** wechselt nicht mit dem aktiven Workspace.

## Erwartetes Ergebnis

Sie haben das PDF zur gewünschten abgeschlossenen Zahlung. Zeitraum, Betrag, Status, Währung und Kundendaten stimmen mit dem Abrechnungsdatensatz überein.

## Weitere Anleitungen

- [Rechnungen und Zahlungen prüfen](/account/invoices-and-payment)
- [Tarif wählen oder wechseln](/account/choose-plan)
