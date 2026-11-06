---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "de",
  "revision": 1,
  "title": "Kündigen oder Tarif reduzieren und Dateien im Blick behalten",
  "summary": "Merken Sie die Kündigung vor oder bestätigen Sie den kleineren Tarif. Prüfen Sie anteilige Verrechnung und Speicherfolgen. Korrigieren Sie Änderungen sicher vor einer erneuten Uploadpause.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts und apps/api/src/pages/api/billing/cron.ts geprüft. Die produktive Abrechnung wurde nicht geändert.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "Abonnement kündigen",
    "Tarif reduzieren",
    "Abrechnungsenddatum",
    "Speicherobergrenze überschritten",
    "Abonnement fortsetzen",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "962e14e231a155be0772ac8f64f875acc4038b1ca7759e45e8b6850e9f670170"
}
---
Eine Kündigung und ein kleinerer Tarif sind verschiedene Vorgänge. **Abonnement kündigen** merkt das Ende aller Abonnementpositionen vor. **Tarif wechseln** übermittelt sofort neue Positionen mit Stripes anteiliger Verrechnung.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Abrechnung: Cancel subscription zum Periodenende oder Change plan mit sofortiger Änderung unterscheiden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine Kündigung zeigt Cancelling und ein Enddatum. Ein bestätigter kleinerer Tarif ersetzt den aktiven Tarif über die Abonnementänderung. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Vergleichen Sie unter **Abrechnung** die Nutzung eigener Workspaces mit **Gesamte Obergrenze** und der Kapazität des Zieltarifs.
2. Wählen Sie zum Beenden der Verlängerung **Abonnement kündigen**. Lesen Sie **Abonnement kündigen?** und bestätigen Sie. **Abonnement beibehalten** schließt den Dialog ohne Abrechnungsänderung.
3. Tarif und alle Erweiterungen bleiben bis zum Enddatum aktiv. Danach gilt die alte Obergrenze weitere 14 Tage als Übergangsfrist, bevor die kostenlosen 5 GB gelten.
4. Wählen Sie für einen kleineren bezahlten Tarif **Tarif wechseln**. Dosya verlangt eine zweite Bestätigung mit genauen Angaben zum bisherigen und neuen Tarif samt Kapazität.
5. Laden Sie **Abrechnung** nach beiden Aktionen neu. Eine Kündigung zeigt **Wird gekündigt**, **Endet am [date]** und **Abonnement fortsetzen**. Ein Tarifwechsel öffnet eine Bestätigungsseite und einen Zahlungsbeleg.

Dateien werden wegen einer Kündigung oder einer überschrittenen Obergrenze nie automatisch gelöscht. Übersteigt die Nutzung die wirksame Grenze, pausieren Uploads in allen eigenen Workspaces, bis Speicher frei ist oder die Kapazität wiederhergestellt ist.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage ledger und Total limit zum Vergleich eigener Nutzung mit der Kapazität nach Kündigung oder Tarifreduzierung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Notieren Sie jeden Kapazitätsbeitrag und die fettgedruckte Summe vor Auswahl eines kleineren Kontingents, das neue Uploads pausieren könnte. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Für das Abonnement ist entweder eine aufhebbare Kündigung zum Periodenende vorgemerkt oder der bestätigte kleinere Tarif aktiv. Bestehende Dateien bleiben mit ihren üblichen Berechtigungen lesbar.

Heben Sie die Kündigung vor dem Enddatum mit **Abonnement fortsetzen** auf. Wenn Sie versehentlich einen kleineren Tarif gewählt haben, öffnen Sie erneut **Tarif wechseln** und wählen Sie den richtigen Tarif. Die Korrektur kann eine weitere anteilige Stripe-Verrechnung auslösen.

## Weitere Anleitungen

- [Konto über der Speicherobergrenze vorbereiten](/account/plan-prepare-over-quota)
- [Bevorstehende Tarifabstufung prüfen](/account/plan-review-pending-downgrade)
