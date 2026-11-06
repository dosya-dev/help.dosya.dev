---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "fr",
  "revision": 2,
  "title": "Estimer le stockage nécessaire avant de mettre à niveau",
  "summary": "Avant de choisir un forfait ou du stockage, calculez précisément vos besoins : usage des espaces de travail dont vous êtes propriétaire, forfait de base, options, licences et parrainages.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Vérifié localement par rapport à apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts et apps/api/migrations/0062_billing_v2_seed.sql le 14/10/2026. La capacité de production n’a pas été modifiée. Les prix, les tailles de forfait et l’arrêt de la vente des options de stockage aux nouveaux clients ont été vérifiés dans les sources le 02/11/2026 à partir de apps/api/src/lib/plans.ts et apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "estimation du stockage pour mettre à niveau un forfait",
    "détails du changement de forfait et de stockage",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "fed3c3aedea16ecd361ec8657a4d6af2e9270db5b9b1c2c8a0f215e19f6686ca"
}
---
Basez l’estimation sur tous vos espaces de travail : le numérateur affiché dans la facturation cumule le stockage de ceux dont vous êtes propriétaire.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Processus d’estimation de la capacité selon le stockage utilisé, Total limit, la croissance prévue et les options du catalogue Add storage." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Soustrayez le plafond actuel de l’utilisation prévue, prévoyez une marge suffisante, puis comparez les tailles de forfait du catalogue actuel. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Relevez **[used] used** et **Limite totale** dans la facturation. Soustrayez la limite du nombre d’octets utilisés pour trouver le déficit existant.
2. Ajoutez les importations prévues et une marge à l’utilisation actuelle. Les espaces de travail partagés appartenant à autrui comptent pour leur propriétaire, pas pour votre compte.
3. Dressez l’inventaire du registre : forfait de base, quantité de chaque option, offres utilisées actives et bonus de parrainage.
4. Comparez les prévisions aux capacités actuelles du catalogue. Références statiques : 5 Go pour le forfait gratuit, 100 Go pour Starter, 500 Go pour Plus, 1 To pour Pro, 2 To pour Business, puis 4 To, 6 To, 8 To, 10 To et 20 To.
5. Si seule la capacité manque, utilisez **Changer de forfait** et choisissez la plus petite taille qui couvre vos prévisions et votre marge. Les options de stockage ne sont plus vendues aux nouveaux clients. Celle que vous avez déjà reste sur votre compte.

Le sélecteur effectue ses calculs avec des gigaoctets binaires (1 Go = 1 073 741 824 octets). Le catalogue affiché détermine la disponibilité et les prix. Prévoyez une marge pour les importations actives et la conservation des sauvegardes au lieu de sélectionner un total égal à l’affichage arrondi actuel.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Répartition du stockage indiquant le forfait de base, les quantités d’options, les offres utilisées, le stockage par parrainage et le total effectif." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dressez l’inventaire de chaque composant du registre avant de calculer la capacité supplémentaire nécessaire pour l’ensemble des espaces de travail dont le compte est propriétaire. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La capacité du forfait et des options couvre l’usage actuel et prévu de vos propres espaces de travail, avec une marge documentée évitant un dépassement immédiat du quota.

Si la somme des lignes visibles du registre diffère momentanément de **Limite totale**, utilisez le total comme plafond effectif et rechargez la page après la synchronisation. Vérifiez séparément les plafonds propres à chaque espace de travail.

## Guides associés

- [Choisir un forfait](/account/choose-plan)
- [Consulter le récapitulatif de la mise à niveau](/account/plan-review-upgrade-checkout)
