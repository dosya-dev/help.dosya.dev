---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "de",
  "revision": 2,
  "title": "Speicherupgrade vor der Zahlung prüfen",
  "summary": "Prüfen Sie Tarif, Intervall, Erweiterungsmengen, Rabattaktion und aktuellen Stripe-Gesamtbetrag, bevor Sie das Speicherupgrade autorisieren und bezahlen.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts und apps/api/src/pages/api/billing/subscription.ts geprüft. Der produktive Zahlungsvorgang wurde nicht durchlaufen. Preise, Tarifgrößen und das Ende des Verkaufs von Speichererweiterungen an Neukunden wurden am 2026-11-02 anhand von apps/api/src/lib/plans.ts und apps/api/migrations/0495_pricing_2026_11.sql quelltextgeprüft.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "Tarifupgrade vor Zahlung prüfen",
    "Details zu Tarif- und Speicheränderungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "290e15be94901d721d0151b2e67788e506f1e811418f05b3f7f49593502b0699"
}
---
Prüfen Sie den Warenkorb vor dem Wechsel von Dosya zu Stripe, besonders Tarifgröße, Intervall und alle Zeilen für Erweiterungen.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Upgrade-Warenkorb mit Tarif, Intervall, Menge der 100-GB-Erweiterung, Rabattergebnis und aktuellem Stripe-Gesamtbetrag." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Menge jedes Warenkorbeintrags und den Betrag der anteiligen Verrechnung oder Zahlung, bevor Sie Dosya verlassen und den Speicherkauf autorisieren. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung** und wählen Sie **Tarif wechseln**. Mehr Speicher gibt es jetzt über eine größere Tarifgröße, da Speichererweiterungen an Neukunden nicht mehr verkauft werden.
2. Prüfen Sie Tarif, monatliches/jährliches Intervall und jede Erweiterungsmenge. Die Größen reichen bis 20 TB.
3. Prüfen Sie vor dem Anwenden einer Rabattaktion Betrag oder Prozentsatz, Dauer, Intervallbeschränkung und Verfügbarkeit. Der Server validiert sie erneut.
4. Vergleichen Sie den aktuellen Zahlungsbetrag und die neue Kapazität mit der aktuellen Nutzung. Prüfen Sie bei bestehendem Abonnement die Vorschau der anteiligen Verrechnung. Erwarten Sie keine neue Zahlung im Bezahlvorgang.
5. Fahren Sie einmal fort. Lassen Sie den Stripe-Tab während der Authentifizierung und bis zur Rückleitung zu Dosya geöffnet.

Maßgeblich ist der im Auswahldialog geladene Katalog. Die als Ersatzwerte hinterlegten Tarifkapazitäten reichen von 100 GB für Starter bis 20 TB. Aktive Preise und Verfügbarkeit können serverseitig geändert werden.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Speicheraufstellung zum Vergleich der aktuellen Kapazität mit dem erwarteten Gesamtwert des geprüften Kaufs." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Nach Abschluss bei Stripe und Synchronisierung in Dosya sollten Basistarif und Erweiterungsmengen mit dieser Speicheraufstellung übereinstimmen. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der autorisierte Kauf enthält den gewünschten Tarif, das Intervall und die Speichermenge. Der Browser kehrt ohne zweiten Zahlungsvorgang zu einer Erfolgsmeldung in Dosya zurück.

Eine Serverablehnung mit altem und neuem Tarif schützt vor einer Abstufung und bedeutet kein gescheitertes Upgrade. Entfernen Sie bei ungültiger Rabattaktion den Code oder wählen Sie vor dem erneuten Absenden ein zulässiges Abrechnungsintervall.

## Weitere Anleitungen

- [Benötigten Speicher abschätzen](/account/plan-estimate-storage-upgrade)
- [Abgeschlossene Änderung prüfen](/account/verify-plan-change)
