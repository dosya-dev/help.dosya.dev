---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "fr",
  "revision": 2,
  "title": "Mettre à niveau un forfait ou ajouter du stockage",
  "summary": "Choisissez une taille de forfait supérieure, jusqu’à 20 To, consultez les tarifs actuels et vérifiez la capacité du compte après le paiement par Stripe. Les options de stockage ne sont plus vendues.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Vérifié localement à partir de apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts et apps/api/src/pages/api/billing/subscription.ts le 2026-10-14. Le parcours de paiement en production n’a pas été testé. Les prix, les tailles de forfait et l’arrêt de la vente des options de stockage aux nouveaux clients ont été vérifiés dans les sources le 2026-11-02 à partir de apps/api/src/lib/plans.ts et apps/api/migrations/0495_pricing_2026_11.sql.",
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
  "sourceRevision": 7,
  "sourceHash": "a3fb3d0842e6f2aaaf225e091521d998361152a76925be8b6f7ad2b90bd69de3"
}
---
Utilisez **Changer de forfait** et choisissez une taille supérieure, jusqu’à 20 To, si vous avez besoin de plus d’espace. Les options de stockage ne sont plus vendues aux nouveaux clients. Si vous en payez déjà une, elle reste sur votre compte et elle est facturée comme avant.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Processus de facturation : Change plan, Add storage, quantités de stockage du catalogue actuel, vérification Stripe et synchronisation de Total limit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez la taille de forfait supérieure, autorisez l’opération une seule fois et attendez l’écriture correspondante dans le registre de stockage. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Notez dans **Billing** le stockage utilisé, le forfait de base, les suppléments et **Limite totale**.
2. Sélectionnez **Changer de forfait** pour modifier la capacité de base ou les plafonds des fonctionnalités. **Ajouter du stockage** ne propose plus d’options de stockage.
3. Choisissez la période de facturation et la taille dans le catalogue actuel. Les tailles vont de 100 Go, 500 Go, 1 To et 2 To jusqu’à 4 To, 6 To, 8 To, 10 To et 20 To.
4. Vérifiez le montant à payer via Stripe ou le prorata de l’abonnement existant, puis validez une seule fois.
5. Attendez **Achat terminé** ou **Forfait mis à jour**, puis vérifiez l’écriture du registre et le total avant de reprendre les importations volumineuses.

Le sélecteur affiche le catalogue des forfaits et les prix actuels. Un changement de forfait conserve les offres personnalisées actives. Si le forfait choisi est inférieur au forfait actuel, dosya exige une confirmation distincte du passage à un forfait inférieur.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Erreur de quota de stockage quand l’importation demandée dépasse la capacité actuellement disponible du compte ou de l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Après la mise à niveau, ne relancez l’importation que lorsque **Billing** affiche une **Limite totale** suffisante et que l’importation respecte aussi tout plafond propre à l’espace de travail. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

**Billing** affiche le forfait de base prévu. La limite de stockage effective augmente de la quantité prévue.

Si la page de confirmation affiche encore **Ajout de votre stockage**, attendez les huit vérifications d’état espacées de 2,5 secondes et utilisez Retry s’il est proposé. Si le paiement par carte est effectué mais que Billing n’est pas à jour, signalez-le avec la référence de facture. Ne payez pas à nouveau.

## Guides associés

- [Choisir un forfait](/account/choose-plan)
- [Vérifier un changement de forfait](/account/verify-plan-change)
