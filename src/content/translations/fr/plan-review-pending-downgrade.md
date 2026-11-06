---
{
  "articleId": "hc-plan-review-pending-downgrade",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un passage à un forfait inférieur en attente",
  "summary": "Vérifiez le passage confirmé à un forfait inférieur, son effet immédiat sur le stockage et le prorata, puis corrigez-le avant que le quota ne bloque à nouveau les importations.",
  "category": "account",
  "articleSlug": "plan-review-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/subscription.ts et apps/api/src/pages/api/billing/cancel.ts le 2026-10-14. Les abonnements en production n’ont pas été modifiés.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "vérification du passage à un forfait inférieur en attente",
    "détails du changement de forfait et de stockage",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "30a56a0c9176cff0cf6a1649e596d3035e0fc04ee0384412939f4dfeed213467"
}
---
dosya ne propose pas de passage différé à un forfait inférieur. Via **Changer de forfait**, ce changement modifie l’abonnement existant. Seule la résiliation complète peut être programmée pour la fin de la période.


<figure class="help-screenshot"><a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp" alt="Facturation : changement de forfait appliqué, ou abonnement en cours de résiliation avec sa date de fin, sur l’interface en anglais." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le passage à un forfait inférieur affiche **Forfait mis à jour**. La résiliation de l’abonnement complet affiche **Résiliation en cours**, **Ends** et **Reprendre l’abonnement**. <a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Billing** et vérifiez si le nouveau forfait ou l’état de résiliation en orange s’affiche.
2. Pour passer à un forfait inférieur, lisez l’avertissement obligatoire : **This replaces your [current] plan ([capacity]) with [new] ([capacity]).** Validez uniquement après cette confirmation explicite.
3. Une fois le changement effectué, vérifiez **Forfait mis à jour**, le nouveau forfait et sa période de facturation, **Prochaine facture** et **Limite totale**. Stripe calcule les proratas liés au changement d’élément.
4. Pour une résiliation, recherchez plutôt **Résiliation en cours**, **Ends [date]** et **Reprendre l’abonnement**. Le stockage payant reste disponible jusqu’à la date de fin, plus 14 jours de grâce.
5. Comparez l’utilisation actuelle à la limite effective après le changement. Corrigez immédiatement le forfait si le compte dépasse désormais son quota.

Les éléments d’abonnement spécifiques accordés par un administrateur sont conservés lors des changements en libre-service. Les quantités d’options viennent du panier validé et peuvent varier indépendamment du forfait de base.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registre de stockage : nouveau forfait de base et limite totale après le passage à un forfait inférieur." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comparez l’utilisation actuelle à cette limite effective après le changement. Rétablissez rapidement la capacité nécessaire si le compte dépasse désormais son quota. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’interface distingue clairement le changement de forfait déjà appliqué de la résiliation programmée de l’abonnement complet. Aucun état ambigu de « passage à un forfait inférieur en attente » n’est affiché.

Si le mauvais forfait est actif, rouvrez **Changer de forfait** et rétablissez le forfait voulu. Cela peut entraîner un second calcul au prorata. Conservez donc les deux états du reçu pour le rapprochement.

## Guides associés

- [Résilier ou passer au forfait inférieur](/account/cancel-or-downgrade)
- [Vérifier un changement de forfait](/account/verify-plan-change)
