---
{
  "articleId": "hc-store-plan-manage",
  "locale": "de",
  "revision": 2,
  "title": "Im App Store oder bei Google Play gekauften Tarif verwalten",
  "summary": "Einen von Apple oder Google abgerechneten dosya-Speichertarif ändern, kündigen oder erstatten lassen, und wie er auf der Web-Seite Abrechnung erscheint.",
  "category": "account",
  "articleSlug": "store-plan-manage",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/web/src/pages/billing.tsx, apps/web/src/pages/billing.store.test.tsx, apps/web/src/components/billing/store-plan-card.tsx, apps/web/src/components/billing/store-conflict-card.tsx, apps/web/src/i18n/messages/en.json, apps/mobile/app/upgrade.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/delete-account.tsx, apps/mobile/src/i18n/messages/en.json, apps/api/src/lib/billing/store/guards.ts, apps/api/src/lib/billing/store/eligibility.ts, apps/api/src/lib/billing/store/status.ts, apps/api/src/lib/billing/store/conflicts.ts, apps/api/src/lib/billing/provider-entitlement.ts und apps/api/src/lib/email/billing-templates.ts. Für diese Anleitung wurde kein echter Kauf, keine Kündigung und keine Erstattung durchgeführt.",
  "related": [
    "hc-store-plan-buy-restore",
    "hc-plan-cancel-downgrade",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "App-Store-Abonnement kündigen",
    "Google-Play-Abonnement kündigen",
    "Erstattung für In-App-Abonnement",
    "über App Store verwaltet",
    "Abrechnung über den Store",
    "zur Abrechnung im Web wechseln"
  ],
  "sourceRevision": 2,
  "sourceHash": "50518d7e689a407c9b1b5bb1cbd5fdec1f5126cf7c1c50951e15d88b462010e1"
}
---
Einen Tarif, den Sie in der dosya-Mobil-App gekauft haben, rechnet Apple oder Google ab, nicht wir. Der Store verwaltet Zahlung, Verlängerung und Erstattung. Diese Anleitung zeigt, wo was erledigt wird. Für einen Tarif, den Sie im Browser bezahlen, nutzen Sie stattdessen die [Anleitung zum Kündigen oder Reduzieren](/account/cancel-or-downgrade).

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" alt="Vier Schritte: einen über den Store abgerechneten Tarif finden, Manage subscription öffnen, im Store kündigen und Erstattungen beim Store anfragen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apple oder Google rechnet den Tarif ab. Kündigung, Erstattungen und Kartenprobleme laufen deshalb über den Store. <a class="workflow-map-full" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wo Sie Ihren Tarif finden

**In der App.** Öffnen Sie den Tab **Einstellungen**. Rechnet der Store Ihren Tarif ab, erscheint eine Zeile **Manage subscription**. Sie öffnet die Abonnementseite des Stores.

**Im Web.** Öffnen Sie **Abrechnung**. Die Tarifkarte trägt die Überschrift **Managed in App Store** oder **Managed in Google Play**. Sie zeigt:

- den Tarifnamen und die Speichergröße
- **Renews on** mit dem nächsten Abbuchungsdatum oder **Ends on**, wenn die Verlängerung ausgeschaltet ist
- einen Link **Manage in App Store** oder **Manage in Google Play**

Unter der Karte sehen Sie weiterhin Ihre Speicheraufstellung und den Verbrauchsbalken. Preise, Rechnungen, **Tarif wechseln**, **Abonnement kündigen** und **Erstattung anfordern** sind ausgeblendet. All das regelt der Store.

## Schritte: auf iPhone oder iPad kündigen

1. Öffnen Sie in dosya **Einstellungen** und tippen Sie auf **Manage subscription**. Oder öffnen Sie auf dem iPhone die App **Einstellungen**, tippen auf Ihren Namen und dann auf **Subscriptions**.
2. Wählen Sie das dosya-Abonnement und tippen Sie auf **Abonnement kündigen**.

## Schritte: unter Android kündigen

1. Öffnen Sie in dosya **Einstellungen** und tippen Sie auf **Manage subscription**. Google Play öffnet sich beim dosya-Abonnement.
2. Tippen Sie auf **Abonnement kündigen** und folgen Sie den Hinweisen von Google.

## Erwartetes Ergebnis

Ihr Speicher bleibt bis zum bereits bezahlten Datum erhalten. Die Karte unter **Abrechnung** im Web zeigt dann **Ends on** mit diesem Datum. Danach wechselt das Konto zurück zum Tarif Kostenlos mit 5 GB.

Wenn ein Tarif endet, wird nichts gelöscht. Belegen Sie mehr als 5 GB, pausieren Uploads, bis Sie Speicher freigeben oder erneut Speicher kaufen. Lesen Sie vor dem Enddatum, [wie Sie ein Konto über der Obergrenze vorbereiten](/account/plan-prepare-over-quota).

Weder das Entfernen der App noch das Löschen Ihres dosya-Kontos beendet die Abbuchungen. Der Löschbildschirm warnt: **Cancel your App Store subscription first, or it keeps renewing after the account is gone.**

## Zu mehr oder weniger Speicher wechseln

Solange ein Store-Abonnement läuft, lässt sich die Größe in der App nicht wechseln. Haben Sie in diesem Store bereits ein Abonnement, zeigt **Get more space** statt der Größen **Manage subscription**.

- Auf iPhone oder iPad öffnen Sie die Abonnementseite von Apple über **Manage subscription**. Dort listet Apple die anderen dosya-Speichergrößen auf. Apple entscheidet, wann der Wechsel beginnt und wie der Preisunterschied verrechnet wird.
- Unter Android bietet Google Play keinen Wechsel zwischen dosya-Größen. Wenden Sie sich an uns, dann helfen wir Ihnen beim Wechsel zur passenden Größe.

## Erstattungen

Die 14-tägige Erstattung, die wir im Web bieten, gilt nicht für Store-Käufe. Wenden Sie sich an den Store, der abgebucht hat:

- Apple: Rufen Sie reportaproblem.apple.com auf und wählen Sie die dosya-Abbuchung.
- Google: Öffnen Sie Ihren Bestellverlauf bei Google Play oder die Erstattungshilfe von Google.

Erstattet Apple oder Google den Kauf, endet Ihr Tarif, sobald der Store uns die Erstattung meldet.

## Zahlungsprobleme

Kann der Store Ihre Karte nicht belasten, versucht er es eine Weile erneut. In dieser Zeit zeigt **Abrechnung** im Web **Payment problem: update your payment method in App Store by** mit einem Datum (oder Google Play). Ihr Speicher funktioniert bis dahin weiter. Korrigieren Sie die Karte in Ihrem Apple- oder Google-Konto, nicht bei uns.

## Von der Abrechnung über den Store zur Abrechnung im Web wechseln

Beide Zahlungswege gleichzeitig zu nutzen ist nicht möglich. Solange ein Store-Tarif aktiv ist, lässt **Abrechnung** im Web keinen Web-Tarif zu. So wechseln Sie:

1. Kündigen Sie das Store-Abonnement wie oben beschrieben.
2. Warten Sie, bis das Datum unter **Ends on** vorbei ist.
3. Öffnen Sie im Web **Abrechnung** und wählen Sie **Tarif wählen**.

Dieselbe Regel gilt umgekehrt. Bezahlen Sie im Web, meldet die App **Your plan is managed on the web.** und zeigt keine Preise.

## Wenn doppelt abgebucht wird

In seltenen Fällen hat ein Konto gleichzeitig einen Web-Tarif und einen Store-Tarif. **Abrechnung** zeigt dann **Two subscriptions on this account** oder **Two subscriptions are active** mit beiden Tarifen nebeneinander. Solange beide laufen, liefert der Web-Tarif Ihren Speicher, und seine Karte behält **Abonnement kündigen**.

- Kam der Web-Tarif als zweiter hinzu, kündigen wir ihn und erstatten die letzte Zahlung. Sie erhalten eine E-Mail dazu.
- Kam der Store-Tarif als zweiter hinzu, erklären wir Ihnen per E-Mail, wie Sie ihn kündigen. Erstatten können ihn nur Apple oder Google.

## Familientarife

Ein Familientarif ist ein Web-Tarif. Rechnet der Store Ihren Tarif ab, zeigt **Abrechnung** keine Karte für den Familientarif. Um Speicher mit der Familie zu teilen, wechseln Sie zuerst zur Abrechnung im Web und folgen dann der [Anleitung zum Familientarif](/account/family-plan).

## Weitere Anleitungen

- [Speichertarif in der Mobil-App kaufen oder wiederherstellen](/account/store-plan-buy-restore)
- [Kündigen oder Tarif reduzieren und Dateien im Blick behalten](/account/cancel-or-downgrade)
- [Erstattung anfordern und Folgen verstehen](/account/request-refund)