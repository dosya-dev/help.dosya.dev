---
{
  "articleId": "hc-billing-invoices",
  "locale": "fr",
  "revision": 1,
  "title": "Trouver vos factures et mettre à jour vos informations de paiement",
  "summary": "Retrouvez les factures Stripe récentes et à venir, téléchargez les PDF disponibles en toute sécurité, vérifiez la carte débitée et ouvrez le portail pour modifier le moyen de paiement.",
  "category": "account",
  "articleSlug": "invoices-and-payment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts et apps/api/src/pages/api/billing/receipt.ts le 2026-10-14. Les données Stripe de production n’ont pas été consultées.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot",
    "hc-profile-settings",
    "hc-contact-support"
  ],
  "keywords": [
    "facture et facturation",
    "télécharger une facture",
    "moyen de paiement",
    "portail Stripe",
    "facture à venir",
    "informations de facturation",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "908f13a7f23c41f98bdc6166d585f50e924fb75ec3d8c0a03e5e11daaf35e8e5"
}
---
La facturation regroupe l’abonnement actif, un aperçu de la carte par défaut, les factures récentes et les liens vers le portail sécurisé de Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" alt="Vue de facturation : abonnement, prochaine facture, factures, accès au portail Stripe et gestion du moyen de paiement. Commandes en anglais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La page regroupe l’estimation de l’abonnement en cours, les dernières factures finalisées et des accès sécurisés aux outils de facturation Stripe. <a class="workflow-map-full" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation**. Dans **Abonnement**, consultez le prix, la période de facturation, la date de renouvellement ou de fin, le badge de statut et, si elle est affichée, la carte masquée.
2. Si la résiliation n’est pas prévue, consultez **Next invoice [amount] on [date]**. Cette estimation Stripe peut changer.
3. Dans **Factures**, repérez la période, le montant et le statut. dosya demande 12 factures à Stripe, exclut les brouillons et les factures annulées, et propose **Télécharger le PDF** uniquement si Stripe renvoie une URL de PDF.
4. Sélectionnez **Ouvrir le portail Stripe** pour accéder aux documents de facturation hébergés par Stripe, ou **Gérer le moyen de paiement** pour remplacer la carte par défaut.
5. Revenez à la page de facturation et rechargez-la avant de vous fier à une carte modifiée ou à une facture nouvellement finalisée.

L’accès à la facturation dépend du compte connecté, pas du rôle dans un espace de travail. Il est refusé en cas d’authentification par clé API. L’URL du portail suffit à y accéder : ne la partagez pas et ne la copiez pas dans les messages à l’assistance.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Compte au forfait gratuit sans abonnement, carte par défaut, prélèvement à venir ni ligne de facture téléchargeable." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Si cet état s’affiche alors que vous cherchez à retrouver un paiement effectué, vous êtes généralement connecté au mauvais compte. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La facture voulue se télécharge depuis Stripe. Le montant à venir reste une estimation. Tout changement de moyen de paiement est visible dans la marque et les quatre derniers chiffres de la carte.

Le message **Impossible de charger les informations de facturation.** indique que le statut n’a pas pu être récupéré. Si seules les factures ne se chargent pas, la page de facturation peut afficher un historique vide. Essayez le portail Stripe avant de conclure à l’absence de factures.

## Guides associés

- [Retrouver la période d’une facture](/account/billing-locate-invoice-period)
- [Mettre à jour un moyen de paiement](/account/billing-update-payment-method)
