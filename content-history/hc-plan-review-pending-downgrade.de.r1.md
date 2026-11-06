---
{
  "articleId": "hc-plan-review-pending-downgrade",
  "locale": "de",
  "revision": 1,
  "title": "Bevorstehende Tarifabstufung prüfen",
  "summary": "Prüfen Sie den bestätigten kleineren Tarif, die sofortigen Speicherfolgen und die anteilige Verrechnung. Ändern Sie den Tarif rechtzeitig, bevor die Obergrenze neue Uploads wieder sperrt.",
  "category": "account",
  "articleSlug": "plan-review-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/subscription.ts und apps/api/src/pages/api/billing/cancel.ts geprüft. Produktive Abonnements wurden nicht geändert.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "bevorstehende Tarifabstufung prüfen",
    "Details zu Tarif- und Speicheränderungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "30a56a0c9176cff0cf6a1649e596d3035e0fc04ee0384412939f4dfeed213467"
}
---
Dosya bietet keine Warteschlange für spätere Tarifabstufungen. Ein über **Tarif wechseln** abgesendeter kleinerer Tarif ändert das bestehende Abonnement. Zum Periodenende wird nur die vollständige Kündigung vorgemerkt.


<figure class="help-screenshot"><a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp" alt="Abrechnungszustände: Tarifersatz über Change plan oder Abonnementkündigung mit Cancelling und Enddatum." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Eine Abstufung zeigt Plan updated. Eine vollständige Abonnementkündigung zeigt Cancelling, Ends und Resume subscription. <a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Abrechnung**, ob der neue Tarif oder der bernsteinfarbene Kündigungsstatus erscheint.
2. Lesen Sie bei einer Abstufung die Hinweise **Ersatz für Ihren Tarif [current]** und **[current] bietet [capacity]; [new] bietet [capacity].** Senden Sie die Änderung erst nach ausdrücklicher Bestätigung ab.
3. Prüfen Sie nach erfolgreicher Änderung **Tarif aktualisiert**, den neuen Tarif und das Intervall, **Nächste Rechnung** und **Gesamte Obergrenze**. Stripe berechnet die Positionsänderung anteilig.
4. Suchen Sie bei Kündigung dagegen nach **Wird gekündigt**, **Endet am [date]** und **Abonnement fortsetzen**. Der bezahlte Speicher bleibt bis zum Enddatum und anschließend für eine Übergangsfrist von 14 Tagen erhalten.
5. Vergleichen Sie Nutzung und wirksame neue Grenze. Korrigieren Sie den Tarif sofort, falls das Konto jetzt darüber liegt.

Von Admins vergebene individuelle Abonnementpositionen bleiben bei selbstständigen Tarifwechseln erhalten. Erweiterungsmengen stammen aus dem abgesendeten Warenkorb und können sich unabhängig vom Basistarif ändern.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage ledger mit neuem Basistarif und Total limit nach Wirksamwerden eines kleineren Tarifs." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie die aktuelle Nutzung des Kontos mit der wirksamen neuen Grenze. Stellen Sie bei Überschreitung die Kapazität umgehend wieder her. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Oberfläche unterscheidet klar zwischen dem bereits erfolgten Tarifwechsel und der vorgemerkten vollständigen Abonnementkündigung. Es gibt keinen mehrdeutigen Zustand „bevorstehende Abstufung“.

Ist der falsche Tarif aktiv, öffnen Sie erneut **Tarif wechseln** und stellen Sie den gewünschten Tarif wieder her. Dies kann eine zweite anteilige Verrechnung auslösen. Bewahren Sie beide Fassungen des Zahlungsbelegs zum Abgleich auf.

## Weitere Anleitungen

- [Kündigen oder Tarif reduzieren](/account/cancel-or-downgrade)
- [Tarifwechsel prüfen](/account/verify-plan-change)
