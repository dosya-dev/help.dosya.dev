---
{
  "articleId": "hc-billing-reconcile-invoice-plan",
  "locale": "de",
  "revision": 1,
  "title": "Rechnung mit dem aktiven Tarif abgleichen",
  "summary": "Vergleichen Sie die berechnete Abonnementposition, das Abrechnungsintervall, die Speicheraufstellung und anteilige Verrechnungen mit der Rechnung für denselben Zeitraum.",
  "category": "account",
  "articleSlug": "billing-reconcile-invoice-plan",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts und apps/api/src/pages/api/billing/receipt.ts geprüft. Produktive Stripe-Datensätze wurden nicht geöffnet.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "Abrechnung: Rechnung und Tarif abgleichen",
    "Abrechnung, Rechnungs- und Zahlungsdetails",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "73337a0d33d10f0d7e7badaa07e3cfae53c9629880019f40a28aeefddf9f9f77"
}
---
Gleichen Sie eine Rechnung mit dem Abonnementzustand ab, aus dem sie entstand. Die Preise im aktuellen öffentlichen Katalog können von Altpreisen, Aktionspreisen oder anteiligen Belastungen abweichen.


<figure class="help-screenshot"><a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp" alt="Abrechnung: Werte aus Subscription und Storage ledger mit Rechnungszeitraum und anteiliger Verrechnung abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie das Abonnementintervall und die Speicheraufstellung mit Rechnungspositionen, Rabatten, Steuern, Gutschriften und anteiligen Verrechnungen dieses Zeitraums. <a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung**. Notieren Sie unter **Abonnement** Preis, Intervall `/mo` oder `/yr`, Tarifname, Verlängerungsdatum und die maskierten Kartendaten.
2. Notieren Sie unter **Speicheraufstellung** Basistarif, jede Erweiterung, aktive eingelöste Speicherpakete und **Empfehlungsbonus**. Die fettgedruckte **Gesamte Obergrenze** ist die wirksame Kontogrenze.
3. Wählen Sie die Rechnung, deren Zeitraum die Zahlung umfasst. Laden Sie das PDF herunter und vergleichen Sie Beschreibungen, Mengen, Rabatte, Steuern, Gutschriften und Endsumme.
4. Prüfen Sie bei Tarifwechseln im Zahlungsbeleg **Nächste Rechnung** und **Rechnungsdatum**. Änderungen bestehender Abonnements nutzen Stripes anteilige Verrechnung. Sie können auf der nächsten Rechnung statt als sofortige Kaufbelastung erscheinen.
5. Maßgeblich ist bei Abweichung vom heutigen Katalogpreis der gespiegelte Stripe-Stückpreis der Tarifposition.

Die Nutzung eigener Workspaces wird kontoweit summiert. Erweiterungen, aktive Lizenzansprüche und Empfehlungsbonus kommen zum Basistarif hinzu. Eine Rechnungsposition erklärt daher nicht allein jedes Byte des Werts **Gesamte Obergrenze**.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Kostenloser Tarif ohne Abonnement als Ausgangspunkt zum Vergleich bezahlter Tarif- und Rechnungsdaten." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Hier gibt es keine bezahlte Abonnementposition. Eine Belastung deutet auf ein anderes Konto oder einen nicht zugeordneten Stripe-Datensatz hin. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede berechnete Position lässt sich durch Abonnementposition, anteilige Verrechnung, Steuer oder Rabatt erklären. Die Speicheraufstellung unter **Abrechnung** erklärt den daraus folgenden Speicheranspruch.

Weichen Aufstellung und Summe kurz voneinander ab, laden Sie nach einigen Sekunden neu. Die Oberfläche nennt **Gesamte Obergrenze** ausdrücklich als maßgeblich. Bewahren Sie Rechnungsnummer und Kaufreferenz auf, bevor Sie eine unerklärte Differenz melden.

## Weitere Anleitungen

- [Rechnungszeitraum finden](/account/billing-locate-invoice-period)
- [Tarifwechsel prüfen](/account/verify-plan-change)
