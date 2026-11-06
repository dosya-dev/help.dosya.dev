---
{
  "articleId": "hc-plan-choose",
  "locale": "fr",
  "revision": 2,
  "title": "Choisissez un forfait adapté à vos besoins de stockage",
  "summary": "Comparez les capacités, les prix et les limites des forfaits dosya, puis choisissez une période de facturation dans le catalogue à jour avant de passer au paiement.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Vérification locale effectuée à partir de apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts et apps/api/src/lib/addons.ts le 2026-10-14. Le catalogue de production et le parcours de paiement n’ont pas été testés. Les prix, les tailles de forfait et l’arrêt de la vente des options de stockage aux nouveaux clients ont été vérifiés dans les sources le 2026-11-02 à partir de apps/api/src/lib/plans.ts et apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "choisir un forfait",
    "forfait de stockage",
    "facturation des forfaits",
    "marge de stockage disponible",
    "comparaison des forfaits",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "2836559e07d09b06f7d4a382bcd7966d0510060b0a9e357664598e39129f1c6f"
}
---
Utilisez le sélecteur à jour : dosya charge les forfaits actifs et leurs prix depuis le catalogue de facturation. Les capacités de repli sont Free 5 Go, Starter 100 Go, Plus 500 Go, Pro 1 To, Business 2 To, puis 4 To, 6 To, 8 To, 10 To et 20 To.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Sélecteur de forfaits actifs, période mensuelle ou annuelle, stockage inclus et accès à la vérification du panier." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comparez les fiches des forfaits à jour et leurs limites de fonctionnement, puis vérifiez la période choisie et le montant avant l’autorisation de paiement via Stripe. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation** et consultez l’utilisation des espaces de travail dont vous êtes propriétaire ainsi que **Limite totale**.
2. Sélectionnez **Choisir un forfait** sans abonnement, ou **Changer de forfait** avec un abonnement. Comparez les fiches et le stockage inclus.
3. Passez au mois ou à l’année uniquement si l’article du catalogue choisi le permet. Le panier applique la période affichée au forfait et aux options.
4. Tenez compte des limites de fonctionnement propres au forfait, en plus du stockage. De Free à Business, les valeurs de repli autorisent 1/3/10/25/un nombre illimité de sites WordPress, avec une conservation maximale des sauvegardes de 7/30/90/180/365 jours. Les tailles de 4 To à 20 To ont les mêmes limites que Business.
5. Vérifiez le panier, l’effet de la promotion et le montant à jour avant de poursuivre vers Stripe ou d’appliquer une modification à l’abonnement existant.

Prix mensuels de repli actuels : Starter 1,49 $, Plus 2,49 $, Pro 4,49 $, Business 6,99 $, 4 To 12,99 $, 6 To 19,49 $, 8 To 25,99 $, 10 To 32,49 $, 20 To 64,99 $. À l’année : 14,99 $, 24,99 $, 44,99 $, 64,99 $, 129,99 $, 194,99 $, 259,99 $, 324,99 $ et 649,99 $, respectivement. Dans l’UE, le paiement se fait en euros : 1,49 €, 2,49 €, 3,99 €, 6,49 €, 11,99 €, 17,99 €, 23,99 €, 29,99 € et 59,99 € par mois, ou 14,99 €, 24,99 €, 39,99 €, 59,99 €, 119,99 €, 179,99 €, 239,99 €, 299,99 € et 599,99 € par an. La facturation annuelle fait économiser 16 % par rapport au paiement mensuel, et 22 % sur Business. Les abonnements existants passent au nouveau prix, plus bas, à leur prochain renouvellement, sans prorata. Fiez-vous au sélecteur : les administrateurs peuvent modifier les valeurs du catalogue actif.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Détail du stockage : forfait de base, suppléments, stockage obtenu par parrainage et limite totale pour prévoir la capacité." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>À partir du détail du stockage, calculez la capacité de base que le nouveau forfait doit fournir une fois les autres sources de stockage prises en compte. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le forfait choisi couvre l’utilisation actuelle et la croissance prévue. Le parcours de paiement indique clairement la période et le montant avant l’autorisation de paiement.

Si le stockage du forfait est inférieur à l’utilisation actuelle, aucune donnée n’est supprimée, mais les importations sont bloquées. Les options de stockage ne sont plus vendues aux nouveaux clients : choisissez une taille supérieure si vous avez besoin de plus d’espace.

## Guides associés

- [Estimez le stockage avant la mise à niveau](/account/plan-estimate-storage-upgrade)
- [Mettez à niveau un forfait ou ajoutez du stockage](/account/upgrade-storage)
