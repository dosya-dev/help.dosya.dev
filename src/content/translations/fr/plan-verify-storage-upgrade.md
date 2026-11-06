---
{
  "articleId": "hc-plan-verify-storage-upgrade",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le stockage après une mise à niveau",
  "summary": "Avant de relancer une importation, vérifiez la confirmation de mise à niveau, le détail du stockage, la limite totale, la période d’abonnement et le reçu Stripe.",
  "category": "account",
  "articleSlug": "plan-verify-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts et apps/api/src/pages/api/billing/receipt.ts le 2026-10-14. Le paiement en production n’a pas été testé.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "forfait vérifier stockage mise à niveau",
    "Détails des changements de forfait et de stockage",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "9aa88eeb5cf53cce6527a9214bca752accb86a8965c941f2d0635f65342ac0a5"
}
---
Vérifiez la capacité dans Billing après validation du paiement par Stripe. La confirmation d’achat seule ne prouve pas que les droits du compte sont synchronisés.


<figure class="help-screenshot"><a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp" alt="Page affichant Purchase complete ou Plan updated avant que Billing n’affiche les nouveaux droits de stockage." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Attendez la fin de la synchronisation, puis comparez la capacité indiquée sur la page de confirmation avec la nouvelle ligne du détail du stockage et la limite totale dans Billing. <a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Attendez **Achat terminé** ou **Forfait mis à jour** sur la page de confirmation.
2. Vérifiez l’ajout et le total dans l’encadré de capacité, puis les lignes du forfait, de la période et du reçu.
3. La page synchronise aussitôt la facturation. Si aucun abonnement n’est visible, elle réessaie jusqu’à huit fois, toutes les 2,5 secondes.
4. Ouvrez Billing. Vérifiez la nouvelle ligne du forfait de base ou de l’option dans **Détail du stockage**, puis **Limite totale**, en gras.
5. Comparez le montant du reçu, le numéro de facture si disponible, le numéro de carte masqué et l’adresse e-mail de facturation. Ne relancez une importation bloquée qu’une fois la nouvelle limite affichée.

Une licence active ou un parrainage peut porter le total au-delà de la capacité achetée. Les plafonds propres à l’espace de travail peuvent encore bloquer une importation même si la capacité du compte suffit.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Détail du stockage confirmant le forfait de base ou l’option achetés, les licences, les parrainages et le total obtenu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez la capacité effective dans ce détail avant de relancer une importation précédemment bloquée par le quota. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La page de confirmation et Billing indiquent le même forfait, la même période et le même stockage total. La facture ou le reçu identifie la transaction à l’origine du changement.

Si le suivi du statut s’arrête, utilisez son bouton de relance ou revenez dans Billing et rechargez la page. Si **Traitement du paiement** reste affiché, attendez la confirmation de Stripe sans lancer un nouvel achat.

## Guides associés

- [Vérifier le paiement d’une mise à niveau](/account/plan-review-upgrade-checkout)
- [Rapprocher une facture du forfait](/account/billing-reconcile-invoice-plan)
