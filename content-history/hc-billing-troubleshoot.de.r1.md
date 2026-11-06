---
{
  "articleId": "hc-billing-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Zahlungsfehler oder unerwartete Rechnung klären",
  "summary": "Gleichen Sie Abonnement, Speicheraufstellung, nächste Rechnung und Zahlungsstatus ab, bevor Sie den Kauf wiederholen oder eine unerwartete persönliche Belastung melden.",
  "category": "troubleshooting",
  "articleSlug": "billing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts, apps/api/src/pages/api/billing/checkout.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/receipt.ts, apps/api/src/lib/billing/cart.ts, apps/api/src/lib/billing/sync-items.ts geprüft. Produktivverhalten zu „Zahlungsfehler oder unerwartete Rechnung klären“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade",
    "hc-contact-support"
  ],
  "keywords": [
    "Zahlungsfehler",
    "unerwartete Rechnung",
    "Abrechnungsfehler",
    "doppelte Belastung",
    "Kauf noch offen",
    "Abonnementfehler",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "f030d88340ee3545b152277156cdbcf2fb81550d6e73537cc6eada13c5ceb1dc"
}
---
**Abrechnung** trennt Abonnementstatus, Speicheranspruch, nächste und abgeschlossene Rechnungen. Gleichen Sie diese Nachweise ab, bevor Sie einen Kauf erneut versuchen oder eine Belastung melden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-workflow-map-2026-10-14.webp" alt="Vier Felder: Billing-Ladestatus festhalten, Storage ledger abgleichen, Next invoice mit Invoices vergleichen und sichere Referenzen weitergeben." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ermitteln Sie anhand der Abrechnungsnachweise den betroffenen Anspruch oder die Rechnung, bevor Sie Zahlungsdetails ändern oder vertraulich den Support kontaktieren. <a class="workflow-map-full" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung**. Bei **Die Abrechnungsdaten ließen sich nicht laden.** laden Sie einmal neu und notieren Sie die Uhrzeit. Schließen Sie nicht daraus, dass das Abonnement verschwunden ist.
2. Lesen Sie **Abonnement**, Status, Intervall, Kündigungsdatum und **Gesamte Obergrenze**. **Limit überschritten** bedeutet pausierte Uploads in allen Workspaces, keine gelöschten Dateien.
3. Gleichen Sie unter **Speicheraufstellung** Basistarif, Abonnementerweiterungen oder individuellen Speicher, aktive externe Lizenzpakete und **Empfehlungsbonus** ab. Änderungen können in den Zeilen erst einige Sekunden später erscheinen.
4. Vergleichen Sie **Nächste Rechnung** mit **Rechnungen**. Der Verlauf enthält höchstens 12 Rechnungen ohne Entwürfe oder ungültige Rechnungen. Fehlende Daten zur nächsten Rechnung belegen keine fehlende Belastung.
5. Wählen Sie bei Kartenproblemen **Zahlungsmethode verwalten** und warten Sie bei **Wird geöffnet…**. Beheben Sie dort die Zahlungsprobleme eines überfälligen Abonnements. Ein neuer Kauf wird abgelehnt, um einen zweiten Abonnementversuch zu verhindern.
6. Bei weiteren Abweichungen kontaktieren Sie vertraulich den Support. Nennen Sie Rechnungs-ID, Betrag, Datum, Status, erwartete Änderung und nur die Kartenmarke sowie die letzten vier Ziffern. Senden Sie weder vollständige Kartennummer noch private Portal-URL.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Dosya-Speicheraufteilung mit getrennten Quellen für Tarif und Zusatzspeicher." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Ordnen Sie jede Anspruchsquelle der Speicheraufstellung unter **Abrechnung** zu, bevor Sie die Summe als unerwartete Belastung deuten. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Fehler ist eingegrenzt: Laden, verzögerter Speicheranspruch, nächste oder abgeschlossene Rechnung, unbezahltes Abonnement oder Stripe-Portal. Ein sicher weitergebbarer Nachweis hilft bei der Klärung.

Bei bestehendem Abonnement meldet der Kauf **You already have an active subscription. Use 'Update subscription' to change it.** Bei überfälligem Abonnement erscheint **Your subscription has an unpaid invoice. Fix the payment via 'Manage billing' instead of starting a new subscription.**

Bei der älteren Rückkehr nach dem Kauf über `?success` wird synchronisiert und nach etwa 2,5 Sekunden erneut geprüft. Das garantiert nicht, dass jede Änderung bei Stripe innerhalb von 2,5 Sekunden verarbeitet ist.

## Weitere Anleitungen

- [Rechnungen und Zahlungsdetails finden](/account/invoices-and-payment)
- [Tarif erweitern oder Speicher hinzufügen](/account/upgrade-storage)
- [Kündigen oder Tarif reduzieren](/account/cancel-or-downgrade)
- [Support vertraulich kontaktieren](/troubleshooting/contact-support)
