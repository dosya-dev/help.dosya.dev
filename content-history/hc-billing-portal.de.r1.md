---
{
  "articleId": "hc-billing-portal",
  "locale": "de",
  "revision": 1,
  "title": "Portal zur Abrechnungsverwaltung öffnen",
  "summary": "Öffnen Sie in Dosya das Stripe-Kundenportal, um die gespeicherte Zahlungsart oder den Rechnungsverlauf zu verwalten. Kehren Sie ohne Tarifwechsel zu Abrechnung zurück.",
  "category": "account",
  "articleSlug": "billing-portal",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts und apps/api/src/lib/stripe.ts geprüft. Dabei wurden weder eine Portalsitzung noch ein produktiver Stripe-Kunde geöffnet.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "Stripe-Abrechnungsportal",
    "Zahlungsart verwalten",
    "Dosya-Rechnungen",
    "Cloud-Speicher-Abrechnung"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea1138b8afae486f3a871af2a0d427f81aa89a98152e34dbeee1aaafb2a1a333"
}
---
Dosya öffnet das Stripe-Kundenportal des zum angemeldeten Konto gehörenden Abrechnungskunden. Verwalten Sie dort die gespeicherte Zahlungsart und den Stripe-Rechnungsverlauf. Tarifwechsel und Abonnementkündigung erfolgen in Dosya unter **Abrechnung**, damit Speicher-, Erweiterungs- und Abstufungsprüfungen greifen.

Zwei Dosya-Aktionen erzeugen dieselbe Art Portalsitzung: **Zahlungsmethode verwalten** unter **Abonnement** und **Stripe-Portal öffnen** in der Kopfzeile von **Rechnungen**. Die Sitzung ist vorübergehend. Beim Verlassen kehren Sie zu `/billing` zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-portal-workflow-map-2026-10-14.webp" alt="Dosya-Abrechnung: Stripe-Kundenportal für Zahlungsart oder Rechnungsverwaltung öffnen und zu Abrechnung zurückkehren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie das Portal unter **Abrechnung** Ihres Kontos. Prüfen Sie dort die Kundendaten und kehren Sie danach zu Dosya zurück. <a class="workflow-map-full" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich im Dosya-Konto des zu verwaltenden Abonnements an und öffnen Sie **Abrechnung**. Ein Workspace-Wechsel ändert den Abrechnungskunden nicht.
2. Prüfen Sie unter **Abonnement** Tarif, Status, Verlängerungs- oder Enddatum sowie, falls vorhanden, Kartenmarke und letzte vier Ziffern.
3. Wählen Sie für Zahlungsarten **Zahlungsmethode verwalten**, für den Stripe-Rechnungsverlauf **Stripe-Portal öffnen** über **Rechnungen**.
4. Warten Sie bei **Wird geöffnet…**. Dosya fordert eine Kundenportal-URL an und leitet den Browser dorthin weiter.
5. Prüfen Sie bei Stripe den Kunden oder die Abrechnungs-E-Mail sowie die Abonnementzuordnung, bevor Sie Zahlungsdetails ändern oder ein Dokument herunterladen.
6. Führen Sie die Aktion bei Stripe aus. Kehren Sie über dessen Rückkehraktion zu Dosyas **Abrechnung** zurück.
7. Laden Sie **Abrechnung** neu und prüfen Sie die Kartenzusammenfassung oder die Rechnungsliste. Änderungen bei Stripe erscheinen eventuell erst nach kurzer Zeit im gespiegelten Dosya-Status.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Dosya-Abonnementübersicht zur Prüfung von Konto und Tarif vor dem Öffnen des externen Abrechnungsportals." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie vor dem Wechsel ins externe Kundenportal die Tarif- und Zahlungsübersicht in Dosya als Referenz. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugriff und Umfang

Der Portalzugriff erfordert eine authentifizierte Kontositzung und eine bestehende Stripe-Kunden-ID. API-Schlüssel sind Zugangsdaten für Dateien und können keine Abrechnungsportalsitzung erstellen. Workspace-Rollen gewähren keinen Zugriff auf fremde Abrechnungskunden.

Hatte das Konto noch nie ein Abonnement, meldet der Server **No billing account found. Subscribe to a plan first.** Schließen Sie stattdessen über **Tarif wählen** ein Abonnement ab.

Wer die Portal-URL hat, kann damit zugreifen. Fügen Sie sie nicht in Supportnachrichten, Screenshots oder geteilte Dokumente ein. Ist ein alter Link nicht mehr gültig, öffnen Sie unter **Abrechnung** eine neue Portalsitzung.

## Fehlerbehebung

Bei einem Portalfehler bleiben Sie in **Abrechnung** und versuchen Sie es nach dem Neuladen erneut. **Failed to create portal session** bedeutet, dass keine nutzbare Stripe-URL zurückkam. Bei falschem Kunden schließen Sie die Stripe-Seite ohne Änderungen, melden Sie sich aus dem falschen Dosya-Konto ab und beginnen Sie im richtigen erneut.

Kehren Sie für Tarifwechsel, Erweiterungen oder Kündigung zu Dosya zurück. Nutzen Sie **Tarif wechseln**, **Speicher hinzufügen** oder **Abonnement kündigen** statt der Zahlungsartverwaltung.

## Erwartetes Ergebnis

Das Portal öffnet sich für den richtigen Dosya-Abrechnungskunden. Die gewünschte Zahlungs- oder Rechnungsaktion wird abgeschlossen. Der Browser kehrt zu **Abrechnung** zurück.

## Weitere Anleitungen

- [Rechnungen und Zahlungen prüfen](/account/invoices-and-payment)
- [Tarif wählen oder wechseln](/account/choose-plan)
