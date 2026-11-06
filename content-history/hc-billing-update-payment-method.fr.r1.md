---
{
  "articleId": "hc-billing-update-payment-method",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier un moyen de paiement dans le portail de facturation",
  "summary": "Ouvrez le portail sécurisé Stripe depuis la facturation de dosya, remplacez le moyen de paiement de l’abonnement, puis revenez vérifier la carte masquée en toute sécurité.",
  "category": "account",
  "articleSlug": "billing-update-payment-method",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts et apps/api/src/pages/api/billing/receipt.ts le 2026-10-14. Le fonctionnement du portail Stripe en production n’a pas été testé.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "facturation modifier le moyen de paiement",
    "facturation factures et informations de paiement",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "8df5b2aa3595271ad3faa50607c1ff290ea8af93ad2984c120963c79e94bb76b"
}
---
Les informations de paiement se gèrent dans le portail client Stripe. dosya ne crée une session de portail que pour un compte connecté disposant déjà d’un compte client Stripe.


<figure class="help-screenshot"><a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp" alt="Facturation : Manage payment method (moyen de paiement), authentification au portail Stripe et carte masquée actualisée." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sélectionnez **Gérer le moyen de paiement**, effectuez la modification dans Stripe, puis revenez vérifier la marque et les quatre derniers chiffres de la nouvelle carte. <a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation** et vérifiez le forfait, la date de renouvellement, la marque et les quatre derniers chiffres de la carte affichée.
2. Sélectionnez **Gérer le moyen de paiement**. Le bouton affiche **Ouverture…** pendant que dosya demande une URL de portail à durée de validité limitée.
3. Dans Stripe, ajoutez ou remplacez le moyen de paiement et définissez-le par défaut pour l’abonnement lorsque Stripe vous le propose. Effectuez l’authentification Stripe si la banque l’exige.
4. Revenez à la page de facturation de dosya avec la commande du portail prévue à cet effet, puis rechargez-la et vérifiez la ligne de la carte masquée.

Le même portail s’ouvre depuis **Ouvrir le portail Stripe**, au-dessus des factures. dosya gère le changement de forfait et la résiliation en libre-service via ses propres parcours protégés. Pour ces actions, utilisez **Changer de forfait** ou **Résilier l’abonnement** sur la page de facturation.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="État du forfait gratuit lorsqu’aucun compte client Stripe ni moyen de paiement d’abonnement ne peut être géré." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dans cet état, le compte ne peut pas ouvrir la gestion des moyens de paiement tant qu’aucun compte de facturation Stripe ne lui est associé. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Stripe enregistre le nouveau moyen de paiement. dosya affiche ensuite sa marque et ses quatre derniers chiffres. L’interface de dosya ne révèle pas les numéros de carte.

**No billing account found. Subscribe to a plan first.** indique l’absence de compte client Stripe à gérer. **Failed to create portal session** indique qu’aucune URL de portail utilisable n’a été renvoyée. Rechargez la page de facturation avant de réessayer. Si la carte n’apparaît pas, Stripe n’a peut-être pas renvoyé de carte par défaut, même si l’abonnement existe.

## Guides associés

- [Retrouver les factures et les informations de paiement](/account/invoices-and-payment)
- [Vérifier l’identité de facturation](/account/billing-review-invoice-identity)
