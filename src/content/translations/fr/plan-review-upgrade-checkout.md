---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "fr",
  "revision": 2,
  "title": "Vérifiez l’augmentation du stockage avant de payer",
  "summary": "Vérifiez le forfait, la période de facturation, les quantités d’options, la promotion et le total Stripe actualisé avant d’autoriser l’achat et de payer en toute sécurité.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Vérifié localement à partir de apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts et apps/api/src/pages/api/billing/subscription.ts le 2026-10-14. Le parcours de paiement en production n’a pas été testé. Les prix, les tailles de forfait et l’arrêt de la vente des options de stockage aux nouveaux clients ont été vérifiés dans les sources le 2026-11-02 à partir de apps/api/src/lib/plans.ts et apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "vérification forfait augmentation stockage paiement",
    "Détails du changement de forfait et de stockage",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "290e15be94901d721d0151b2e67788e506f1e811418f05b3f7f49593502b0699"
}
---
Vérifiez le panier avant de quitter dosya pour Stripe, surtout la taille du forfait, la période et les lignes d’options.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Panier : forfait, période, quantité d’options de 100 Go, résultat de la promotion et total Stripe actualisé." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez chaque quantité du panier et le montant au prorata ou à payer avant de quitter dosya pour autoriser l’achat de stockage. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez la facturation, puis **Changer de forfait**. Pour obtenir plus d’espace, choisissez désormais une taille de forfait supérieure, car les options de stockage ne sont plus vendues aux nouveaux clients.
2. Vérifiez le forfait, la période mensuelle/annuelle et chaque quantité d’options. Les tailles vont jusqu’à 20 To.
3. Avant d’appliquer une promotion, vérifiez son montant/pourcentage, sa durée, la période de facturation autorisée et sa disponibilité. Le serveur la valide à nouveau.
4. Comparez le montant à payer actualisé et la capacité obtenue à votre utilisation actuelle. Pour un abonnement existant, consultez l’aperçu du prorata plutôt que de vous attendre à un nouveau paiement.
5. Continuez une seule fois. Gardez l’onglet Stripe ouvert pendant l’authentification et jusqu’à la redirection vers dosya.

Le catalogue chargé par le sélecteur fait foi. Les capacités de repli vont de 100 Go pour Starter à 20 To, mais les tarifs actifs et la disponibilité peuvent être modifiés côté serveur.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Détail du stockage pour comparer la capacité actuelle au total attendu dans le parcours de paiement examiné." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le forfait de base prévu et les quantités d’options doivent correspondre à ce relevé une fois l’opération terminée sur Stripe et la synchronisation effectuée par dosya. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’achat autorisé comprend le forfait, la période et la quantité de stockage prévus. Le navigateur revient sur dosya avec une confirmation d’achat, sans second parcours de paiement.

Un refus du serveur citant l’ancien et le nouveau forfait bloque le passage à un forfait inférieur, pas l’augmentation. Si la promotion est invalide, retirez le code ou choisissez une période de facturation admissible avant de renvoyer la demande.

## Guides associés

- [Estimez le stockage nécessaire](/account/plan-estimate-storage-upgrade)
- [Vérifiez le changement effectué](/account/verify-plan-change)
