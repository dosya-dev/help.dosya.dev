---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "fr",
  "revision": 1,
  "title": "Mettre à niveau un forfait ou ajouter du stockage",
  "summary": "Choisissez un forfait ou des options de stockage de 100 Go, 1 To ou 5 To, consultez les tarifs actuels et vérifiez la capacité du compte après la finalisation du paiement par Stripe.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts et apps/api/src/pages/api/billing/subscription.ts le 2026-10-14. Le parcours de paiement en production n’a pas été testé.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "Mettre à niveau un forfait",
    "ajouter du stockage",
    "option de stockage",
    "paiement et facturation",
    "augmenter le quota",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "017bfbc1c727d4894710c777712f82855a2c6f29347227e56c96a48270992604"
}
---
Utilisez **Changer de forfait** pour remplacer le forfait de base et **Ajouter du stockage** pour le conserver en ajustant les options de capacité.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Processus de facturation : Change plan, Add storage, quantités de stockage du catalogue actuel, vérification Stripe et synchronisation de Total limit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez un nouveau forfait de base ou une option provenant de la base de données, autorisez l’opération une seule fois et attendez l’écriture correspondante dans le registre de stockage. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Notez dans **Billing** le stockage utilisé, le forfait de base, les suppléments et **Limite totale**.
2. Sélectionnez **Changer de forfait** pour modifier la capacité de base ou les plafonds des fonctionnalités, ou **Ajouter du stockage** pour choisir uniquement des options.
3. Choisissez la période de facturation et la quantité dans le catalogue actuel. Choix préconfigurés : `+100 GB`, jusqu’à 50 unités ; `+1 TB`, jusqu’à 20 ; `+5 TB`, jusqu’à 10.
4. Vérifiez le montant à payer via Stripe ou le prorata de l’abonnement existant, puis validez une seule fois.
5. Attendez **Achat terminé** ou **Forfait mis à jour**, puis vérifiez l’écriture du registre et le total avant de reprendre les importations volumineuses.

Les options et leurs prix proviennent de la base de données et d’un cache de cinq minutes, sans repli sur des options statiques. Un changement de forfait conserve les offres personnalisées actives. Les quantités d’options sont remplacées par celles du panier envoyé. Si le forfait choisi est inférieur au forfait actuel, dosya exige une confirmation distincte du passage à un forfait inférieur.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Erreur de quota de stockage quand l’importation demandée dépasse la capacité actuellement disponible du compte ou de l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Après la mise à niveau, ne relancez l’importation que lorsque **Billing** affiche une **Limite totale** suffisante et que l’importation respecte aussi tout plafond propre à l’espace de travail. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

**Billing** affiche le forfait de base ou la quantité d’options prévus. La limite de stockage effective augmente de la quantité prévue.

Si la page de confirmation affiche encore **Ajout de votre stockage**, attendez les huit vérifications d’état espacées de 2,5 secondes et utilisez Retry s’il est proposé. Si le paiement par carte est effectué mais que Billing n’est pas à jour, signalez-le avec la référence de facture. Ne payez pas à nouveau.

## Guides associés

- [Choisir un forfait](/account/choose-plan)
- [Vérifier un changement de forfait](/account/verify-plan-change)
