---
{
  "articleId": "hc-billing-pending-downgrade",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre un passage à un forfait inférieur programmé",
  "summary": "Comprenez l’état Résiliation en cours, confirmez la fin de la période payée et le délai de grâce de 14 jours pour le stockage, puis repérez quand les limites du forfait gratuit s’appliquent.",
  "category": "account",
  "articleSlug": "billing-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification à partir de apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/cancel.ts et apps/api/src/pages/api/billing/status.ts. Aucune session Stripe, aucun abonnement en production ni aucune requête externe n’ont été créés.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "passage à un forfait inférieur programmé",
    "résiliation de l’abonnement dosya",
    "limite de stockage du forfait gratuit",
    "facturation du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "95481dab64a8b1c664e820199f31731ba52dece08cf551acd147488a5dcaefb5"
}
---
Sur la page Facturation de dosya, un passage à un forfait inférieur programmé signifie que l’abonnement prendra fin au terme de la période payée en cours. La page affiche **Résiliation en cours** et **Ends [date]**. Votre forfait et toutes ses options restent actifs jusqu’à cette date. Le passage au forfait inférieur n’est pas immédiat.

Après la période payée, dosya maintient l’ancienne limite de stockage pendant un **délai de grâce de 14 jours**. Ensuite, la limite de **5 Go** du forfait gratuit s’applique. Aucun fichier n’est supprimé automatiquement. Si l’utilisation totale dépasse la limite disponible, les nouvelles importations sont bloquées jusqu’à ce que vous libériez du stockage ou rétablissiez du stockage payant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" alt="Chronologie de la résiliation, de la fin du forfait payant à la limite du forfait gratuit, avec un délai de grâce de 14 jours pour le stockage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Consultez d’abord la date <strong>Ends</strong>, puis prévoyez le délai de grâce distinct de 14 jours pour le stockage avant l’application de la limite du forfait gratuit. <a class="workflow-map-full" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation** avec le compte propriétaire de l’abonnement. La facturation dépend du compte. Changer d’espace de travail actif ne change pas le client facturé.
2. Repérez le panneau d’état orange. Vérifiez qu’il affiche **Ends [date]** et que le badge de l’abonnement indique **Résiliation en cours**.
3. Comparez l’espace de stockage actuellement affiché sous la date de fin à **Détail du stockage → Limite totale** et à l’espace utilisé.
4. Notez la date de fin de la période payée. Le forfait actuel, ses options et la capacité de stockage restent actifs jusque-là.
5. Ajoutez 14 jours à cette date pour obtenir la fin du délai de grâce pour le stockage. Prenez la date affichée comme point de départ : les périodes de facturation et les dates de renouvellement varient selon le compte.
6. Si vous souhaitez conserver l’abonnement, sélectionnez **Reprendre l’abonnement** avant la date de fin. La page **Facturation** devrait repasser à l’état **Actif** et afficher une date de renouvellement.
7. Pour passer au forfait gratuit, réduisez l’espace utilisé pour vous rapprocher de 5 Go et videz la corbeille si nécessaire avant la fin du délai de grâce.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Stockage du forfait gratuit : comparaison du futur quota de 5 Go avec l’utilisation actuelle du compte." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>La capacité future du forfait gratuit est de <strong>5 Go</strong>. Comparez-la à l’espace utilisé sur l’ensemble du compte avant la fin programmée de l’abonnement. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce qui reste et ce qui change

La résiliation programmée concerne le forfait, ses options et toute offre sur mesure rattachée au même abonnement. Elle ne supprime pas les fichiers stockés. Les offres externes activées et les autres sources de capacité figurent séparément dans le registre de stockage et peuvent rester valables selon leur propre statut.

La page ne peut afficher **Prochaine facture** que si une facture à venir existe et qu’aucune résiliation n’est programmée. Son absence à l’état **Résiliation en cours** est normale.

## Dépannage

Si l’action **Reprendre l’abonnement** échoue, la page affiche l’erreur indiquée. Actualisez **Facturation** avant de réessayer pour synchroniser l’état local avec celui enregistré par le prestataire. Si le compte indique **Aucun abonnement**, aucune résiliation prenant effet en fin de période ne peut être reprise.

Si vous dépassez la future limite, télécharger des fichiers ne libère pas de stockage cloud. Supprimez les éléments inutiles du cloud et videz la corbeille, ou rétablissez du stockage payant avant toute nouvelle importation.

## Résultat attendu

Vérifiez la date de fin du forfait payant, le délai de grâce pour le stockage de 14 jours qui suit, le quota de 5 Go applicable ensuite et si vous pouvez encore reprendre l’abonnement.

## Guides associés

- [Consulter les factures et les paiements](/account/invoices-and-payment)
- [Choisir ou changer de forfait](/account/choose-plan)
