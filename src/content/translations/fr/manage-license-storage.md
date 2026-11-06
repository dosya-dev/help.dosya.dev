---
{
  "articleId": "hc-license-manage",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les offres de stockage utilisées",
  "summary": "Consultez le fournisseur, l’apport et les informations de fin ou de renouvellement de chaque offre utilisée, puis vérifiez son effet exact sur la limite totale de stockage du compte.",
  "category": "account",
  "articleSlug": "manage-license-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/web/src/pages/billing.tsx, apps/web/src/lib/license-timeline.ts, apps/api/src/pages/api/billing/status.ts et apps/api/src/lib/billing/provider-entitlement.ts le 2026-10-14. Les abonnements auprès des fournisseurs en production n’ont pas été modifiés.",
  "related": [
    "hc-license-redeem",
    "hc-storage-usage",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "offre utilisée",
    "stockage sous licence",
    "stockage Gumroad",
    "expiration d’une offre",
    "droit de stockage",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "11dd01d24a9ad704eeb1c79aaa6a72aed4dbc629cb86b1407949be282392fde0"
}
---
La facturation distingue le stockage activé par des licences Gumroad et des coupons dosya de celui de l’abonnement Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" alt="Processus des offres utilisées : fournisseur, état, volume « Adds » et contribution au registre de stockage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comptez les lignes correspondant aux offres actives, comparez leurs valeurs **Adds** au détail du stockage et utilisez **Gérer sur Gumroad** pour gérer les abonnements externes. <a class="workflow-map-full" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation → Offres activées**. Chaque ligne indique le nom de l’offre, le fournisseur, la période si elle est connue, la date d’utilisation, l’état et **Adds [size]**.
2. Comptez uniquement les lignes actives. Les droits terminés ou révoqués restent dans l’historique, mais n’ajoutent aucun octet.
3. Comparez l’apport des offres actives à leur ligne dans **Détail du stockage** et à la valeur en gras **Limite totale**.
4. Pour les offres Gumroad, sélectionnez **Gérer sur Gumroad** pour gérer l’abonnement externe. La date du prochain renouvellement affichée est estimée à partir de la date d’achat. Gumroad fixe la date exacte du prélèvement.
5. Pour un coupon à durée limitée, notez la date de fin affichée. Son stockage cesse de compter à cette date, sans supprimer les fichiers existants.

La capacité des offres utilisées s’ajoute au forfait de base, aux options Stripe et aux bonus de parrainage. Si la perte d’un droit fait dépasser la nouvelle limite, les importations sont suspendues. Les fichiers stockés restent intacts.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Détail du stockage : les offres utilisées actives s’ajoutent au forfait de base, aux options et aux parrainages dans « Total limit »." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Seuls les droits actifs augmentent ce total. Les offres terminées ou révoquées restent dans l’historique, mais n’ajoutent aucun octet. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque offre a un état clair : active, arrivant à échéance ou terminée. Seuls les apports actifs comptent dans la limite de stockage effective du compte.

Si l’abonnement est actif mais que sa ligne n’est pas à jour, vérifiez son état dans Gumroad et rechargez la page de facturation. Ne réutilisez pas le même code en boucle. Un refus définitif indique que le lien ou le code est déjà utilisé, expiré ou indisponible.

## Guides associés

- [Utiliser une licence de stockage](/account/redeem-license)
- [Vérifier le stockage après une mise à niveau](/account/plan-verify-storage-upgrade)
