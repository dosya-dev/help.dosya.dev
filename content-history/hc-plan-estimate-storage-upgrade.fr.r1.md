---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "fr",
  "revision": 1,
  "title": "Estimer le stockage nécessaire avant de mettre à niveau",
  "summary": "Avant de choisir un forfait ou du stockage, calculez précisément vos besoins : usage des espaces de travail dont vous êtes propriétaire, forfait de base, options, licences et parrainages.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement par rapport à apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts et apps/api/migrations/0062_billing_v2_seed.sql le 14/10/2026. La capacité de production n’a pas été modifiée.",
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
  "sourceRevision": 5,
  "sourceHash": "fff1a24f275138e466698ba8a290ff23d38e51dd203f11c47665bb46590d895c"
}
---
Basez l’estimation sur tous vos espaces de travail : le numérateur affiché dans la facturation cumule le stockage de ceux dont vous êtes propriétaire.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Processus d’estimation de la capacité selon le stockage utilisé, Total limit, la croissance prévue et les options du catalogue Add storage." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Soustrayez le plafond actuel de l’utilisation prévue, prévoyez une marge suffisante, puis modélisez les choix disponibles de 100 Go, 1 To ou 5 To. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Relevez **[used] used** et **Limite totale** dans la facturation. Soustrayez la limite du nombre d’octets utilisés pour trouver le déficit existant.
2. Ajoutez les importations prévues et une marge à l’utilisation actuelle. Les espaces de travail partagés appartenant à autrui comptent pour leur propriétaire, pas pour votre compte.
3. Dressez l’inventaire du registre : forfait de base, quantité de chaque option, offres utilisées actives et bonus de parrainage.
4. Comparez les prévisions aux capacités actuelles du catalogue. Références statiques : 5 Go pour le forfait gratuit, 100 Go pour Starter, 500 Go pour Plus, 1 To pour Pro et 2 To pour Business.
5. Si seule la capacité manque, comparez les choix actuels de **Ajouter du stockage**. Le catalogue initial définit `+100 GB` avec un maximum de 50 unités, `+1 TB` avec un maximum de 20 unités et `+5 TB` avec un maximum de 10 unités. Utilisez **Changer de forfait** lorsque les fonctionnalités du forfait ou le stockage de base doivent changer.

Le sélecteur effectue ses calculs avec des gigaoctets binaires (1 Go = 1 073 741 824 octets). Les options actives proviennent de la base de données, avec un cache de cinq minutes. Le catalogue affiché détermine donc la disponibilité et les prix ; aucune solution de repli statique n’est prévue pour les options. Prévoyez une marge pour les importations actives et la conservation des sauvegardes au lieu de sélectionner un total égal à l’affichage arrondi actuel.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Répartition du stockage indiquant le forfait de base, les quantités d’options, les offres utilisées, le stockage par parrainage et le total effectif." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dressez l’inventaire de chaque composant du registre avant de calculer la capacité supplémentaire nécessaire pour l’ensemble des espaces de travail dont le compte est propriétaire. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La capacité du forfait et des options couvre l’usage actuel et prévu de vos propres espaces de travail, avec une marge documentée évitant un dépassement immédiat du quota.

Si la somme des lignes visibles du registre diffère momentanément de **Limite totale**, utilisez le total comme plafond effectif et rechargez la page après la synchronisation. Vérifiez séparément les plafonds propres à chaque espace de travail.

## Guides associés

- [Choisir un forfait](/account/choose-plan)
- [Consulter le récapitulatif de la mise à niveau](/account/plan-review-upgrade-checkout)
