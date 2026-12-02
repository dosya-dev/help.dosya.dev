---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "de",
  "revision": 2,
  "title": "Kündigen oder Tarif reduzieren und Dateien im Blick behalten",
  "summary": "Merken Sie die Kündigung vor oder bestätigen Sie den kleineren Tarif. Prüfen Sie anteilige Verrechnung und Speicherfolgen. Korrigieren Sie Änderungen, bevor Uploads erneut pausieren.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts und apps/api/src/pages/api/billing/cron.ts geprüft. Die Abrechnung in der Produktivumgebung wurde nicht geändert.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "Abonnement kündigen",
    "Tarif reduzieren",
    "Enddatum der Abrechnung",
    "Speichergrenze überschritten",
    "Abonnement fortsetzen",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "929bc3a82636a0bc3235e4b9cff8924884e78bf023604412553512d5a96b7f04"
}
---
Kündigen und auf einen kleineren Tarif wechseln sind zwei verschiedene Vorgänge. Mit **Abonnement kündigen** wird das Ende aller Abonnementpositionen vorgemerkt. **Tarif wechseln** stellt die Positionen sofort um, wobei Stripe anteilig verrechnet.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Entscheidungsübersicht zur Abrechnung: Cancel subscription und Change plan im Vergleich, mit den Folgen zum Periodenende und bei sofortiger Änderung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nach einer Kündigung erscheinen Cancelling und ein Enddatum. Ein bestätigter kleinerer Tarif ersetzt den aktiven Tarif durch eine Änderung des Abonnements. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Vergleichen Sie unter Abrechnung die Nutzung Ihrer eigenen Workspaces mit **Gesamte Obergrenze** und der Kapazität des Zieltarifs.
2. Um die Verlängerung zu beenden, wählen Sie **Abonnement kündigen**. Lesen Sie den Dialog **Abonnement kündigen?** und bestätigen Sie. **Abonnement beibehalten** schließt den Dialog, ohne die Abrechnung zu ändern.
3. Tarif und alle Erweiterungen bleiben bis zum Enddatum aktiv. Danach gilt die alte Obergrenze noch 14 Tage als Übergangsfrist, erst dann gelten die kostenlosen 5 GB.
4. Wählen Sie für einen kleineren bezahlten Tarif **Tarif wechseln**. dosya verlangt eine zweite Bestätigung mit genauen Angaben zum bisherigen und neuen Tarif samt Kapazität.
5. Laden Sie die Seite Abrechnung nach jeder der beiden Aktionen neu. Eine Kündigung zeigt **Wird gekündigt**, **Ends [date]** und **Abonnement fortsetzen**. Ein Tarifwechsel öffnet eine Bestätigungsseite und einen Zahlungsbeleg.

Dateien werden wegen einer Kündigung oder einer überschrittenen Obergrenze nie automatisch gelöscht. Übersteigt die Nutzung die geltende Grenze, pausieren Uploads in allen Workspaces, deren Inhaber Sie sind, bis Speicher freigegeben oder die Kapazität wiederhergestellt ist.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage ledger und Total limit: eigene Nutzung im Vergleich zur Kapazität nach Kündigung oder Tarifreduzierung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Notieren Sie jeden Posten der Kapazität und die fett gedruckte Summe, bevor Sie ein kleineres Kontingent wählen, das neue Uploads pausieren könnte. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Entweder ist eine Kündigung zum Ende des Abrechnungszeitraums vorgemerkt, die Sie noch aufheben können, oder der bestätigte kleinere Tarif ist aktiv. Vorhandene Dateien bleiben mit ihren üblichen Berechtigungen lesbar.

Heben Sie die Kündigung vor dem Enddatum mit **Abonnement fortsetzen** auf. Wenn Sie versehentlich einen kleineren Tarif gewählt haben, öffnen Sie erneut **Tarif wechseln** und wählen Sie den richtigen Tarif. Die Korrektur kann eine weitere anteilige Stripe-Verrechnung auslösen.

Haben Sie Ihren Tarif im App Store oder bei Google Play gekauft? Kündigen Sie ihn stattdessen dort, wie die [Anleitung zur Verwaltung von Store-Tarifen](/account/store-plan-manage) erklärt. Was nach dem Ende eines Tarifs mit Ihren Dateien passiert, lesen Sie unter [Was mit einem inaktiven Konto oder einem beendeten Tarif passiert](/account/inactive-account-ended-plan).

## Weitere Anleitungen

- [Konto über der Speicherobergrenze vorbereiten](/account/plan-prepare-over-quota)
- [Bevorstehende Tarifabstufung prüfen](/account/plan-review-pending-downgrade)
