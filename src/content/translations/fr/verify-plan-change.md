---
{
  "articleId": "hc-checkout-verify",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un changement de forfait ou de stockage après paiement",
  "summary": "Vérifiez l’achat d’un forfait ou de stockage sur la page de confirmation, le reçu et le registre de facturation, sans lancer un second paiement.",
  "category": "account",
  "articleSlug": "verify-plan-change",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement avec apps/web/src/pages/checkout-success.tsx, apps/web/src/lib/checkout-return.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts et apps/api/src/pages/api/billing/receipt.ts le 2026-10-14. Le parcours de paiement en production n’a pas été testé.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot",
    "hc-storage-usage"
  ],
  "keywords": [
    "paiement confirmé",
    "vérifier la mise à niveau",
    "stockage en attente",
    "synchronisation de la facturation",
    "reçu d’achat",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a772641e252eb3a05420c05ce21c9299bd2f1ddb0c4315f1e5d9cc838a12be9"
}
---
La page de confirmation synchronise aussitôt les données Stripe. Elle distingue le reçu d’achat des droits du compte effectivement appliqués par la facturation.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" alt="Page de confirmation : Purchase complete ou Plan updated, détails du reçu Stripe, synchronisation et vérification dans Billing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comparez le badge de confirmation, le reçu, la période du forfait et la capacité avec les informations de **Billing** avant de considérer l’achat comme entièrement pris en compte. <a class="workflow-map-full" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez que le badge affiche **Achat terminé** après un achat ou **Forfait mis à jour** après un changement d’abonnement dans l’application.
2. Vérifiez la capacité, la barre du stockage total, le nom du forfait et la mention mensuelle ou annuelle.
3. Sous **Order receipt · Stripe** ou **Plan change · Stripe**, comparez les détails de la facture ou de la prochaine facture, le montant, la carte, l’adresse e-mail et le stockage.
4. Si Stripe indique que l’achat n’est pas payé, **Traitement du paiement** s’affiche. Attendez la confirmation du paiement et du stockage.
5. Ouvrez **Billing** et vérifiez le statut, le registre de stockage, **Limite totale** et la facture correspondante. Ne lancez pas d’autre paiement tant que le rapprochement est en cours.

La page synchronise aussitôt les données, puis vérifie le statut toutes les 2,5 secondes, jusqu’à huit fois si l’abonnement n’apparaît pas. Une URL de confirmation saisie ou périmée, sans session de paiement valide ni marqueur de changement récent, redirige vers **Billing**.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Erreur de quota de stockage : ultime vérification après l’apparition de la capacité achetée dans Total limit." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Réessayez l’opération bloquée avec le nouveau plafond. Un nouveau refus lié au quota peut signaler un plafond distinct pour l’espace de travail. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les données du reçu, l’état de l’abonnement et la capacité effective concordent. Vous pouvez réessayer toute opération bloquée par le quota avec le nouveau plafond.

Si le reçu ne se charge pas, les factures restent accessibles dans **Billing**. Si les vérifications cessent, relancez la synchronisation depuis la page ou rechargez **Billing**. Gardez le numéro de facture Stripe pour l’assistance.

## Guides associés

- [Vérifiez le stockage après une mise à niveau](/account/plan-verify-storage-upgrade)
- [Retrouvez les factures et les détails de paiement](/account/invoices-and-payment)
