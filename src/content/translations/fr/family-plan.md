---
{
  "articleId": "hc-family-plan",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer et gérer un forfait familial",
  "summary": "Partagez une réserve de stockage payante en famille, gérez les cinq places incluses et les invitations, consultez l’usage et comprenez les conséquences d’un départ.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 2026-10-15 : carte du forfait familial de Facturation, routes et tests API familiaux, logique de réserve de stockage, contrôle d’achat et migrations 0401 et 0402. Aucune invitation, exclusion, aucun achat ni changement familial en production n’a été effectué.",
  "related": [
    "hc-plan-choose",
    "hc-plan-upgrade-storage",
    "hc-free-plan",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "forfait familial dosya",
    "stockage cloud familial",
    "partager le stockage en famille",
    "forfait de stockage familial",
    "inviter un membre de la famille",
    "stockage cloud partagé"
  ],
  "sourceRevision": 1,
  "sourceHash": "87e4bdb765bcd76af044142f763f165aca8ac3b0625a8985c9629a1b05713cdf"
}
---
Tous les forfaits payants dosya permettent de partager le quota de stockage et la facture en famille. Le payeur dispose de **cinq places familiales incluses**, sans en occuper une. Des places supplémentaires sont disponibles à l’achat dans **Facturation** si l’abonnement le permet, dans la limite indiquée dans la boîte de dialogue d’achat.

Chaque participant conserve son propre compte dosya. La carte **Forfait familial** précise les limites du partage de la réserve de stockage : « **Your files stay private; only the storage pool and the bill are shared.** » L’adhésion ne donne pas accès aux espaces de travail ni aux fichiers des autres membres.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/family-plan-workflow-map-2026-10-15.webp" alt="Processus du forfait familial : éligibilité du payeur, invitation, suivi de l’usage partagé, retrait ou départ d’un membre sans risque." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gérez les places et les invitations dans **Membres**, puis consultez **Usage** avant d’ajouter ou de retirer une personne de la réserve partagée. <a class="workflow-map-full" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : invitez un membre et vérifiez son adhésion

1. Connectez-vous au compte payeur, ouvrez **Facturation** et repérez la carte **Forfait familial**.
2. Ouvrez **Membres** et vérifiez le nombre de places utilisées. Les invitations en attente comptent dans la limite disponible.
3. Saisissez l’adresse e-mail du compte destinataire et choisissez **Inviter**. L’invitation expire au bout de sept jours.
4. Demandez au destinataire d’ouvrir et d’accepter l’invitation en étant connecté avec l’adresse e-mail vérifiée correspondante.
5. Revenez dans **Membres** et vérifiez que le membre est actif, et non **Invité**. Consultez **Usage** pour voir la contribution de chacun au total partagé.
6. Vérifiez que les deux comptes affichent la même réserve de stockage familiale et que chacun ne voit que le contenu autorisé par ses permissions dans les espaces de travail.

## Actions du payeur

Le payeur peut renvoyer ou révoquer une invitation en attente, ou retirer un membre actif. Une invitation en attente occupe une place. Si toutes les places incluses sont occupées, retirez un membre ou révoquez une invitation inutilisée avant d’inviter quelqu’un d’autre.

Si votre abonnement le permet, **Acheter des places familiales supplémentaires** ouvre la fenêtre des options. Le catalogue autorise jusqu’à dix places supplémentaires. La carte **Forfait familial** distingue places incluses et supplémentaires. Si un abonnement prend fin alors que la capacité est dépassée, personne n’est retiré automatiquement. Les nouvelles invitations sont bloquées jusqu’au respect de la limite actuelle ou au rétablissement de la capacité.

Retirer un membre actif fait repasser son compte au forfait gratuit. Ses fichiers ne sont ni transférés au payeur ni supprimés lors du retrait. Consultez **Usage** avant d’agir pour que la personne sache si son volume stocké dépasse le quota du forfait gratuit.

## Actions des membres et conséquences

Un membre voit le badge **Partagé avec vous** et peut choisir **Quitter le forfait familial**. La confirmation indique que le compte repasse au forfait gratuit avec **5 Go**. Aucun fichier n’est supprimé au départ. Si le membre stocke plus de 5 Go, les importations sont suspendues jusqu’à ce qu’il libère de l’espace ou choisisse un forfait payant.

Un membre ne peut acheter son propre forfait qu’après son départ. Tant que son adhésion le rattache à la réserve du payeur, toute tentative d’achat fait apparaître le message « **Leave the family plan before buying a plan of your own** ».

La fin ou le remboursement de l’abonnement du payeur soumet aussi les membres actifs aux règles du forfait gratuit. Consultez [les conséquences du remboursement](/account/request-refund) avant d’annuler un paiement récent pour un abonnement familial.

## Résultat attendu

Le payeur voit le compte ayant accepté l’invitation comme actif dans **Membres**. Les deux comptes voient le total de la réserve partagée, sans accéder aux fichiers privés de l’autre.

## Dépannage

**L’invitation est indiquée comme expirée.** Le destinataire doit demander au payeur de la renvoyer. Le nouveau lien est valable sept jours.

**Le formulaire indique que la personne fait déjà partie d’une famille.** Un compte ne peut appartenir qu’à une réserve familiale. Il faut quitter la famille actuelle avant d’en rejoindre une autre.

**Le bouton Inviter est désactivé.** Vérifiez si toutes les places sont occupées, si une invitation est en attente, si la capacité est dépassée ou si le forfait payant du payeur a pris fin.

**L’usage dépasse le volume des fichiers du payeur.** Le total inclut les données stockées par le payeur et tous les membres actifs de la réserve familiale.

## Guides associés

- [Choisir un forfait adapté à vos besoins de stockage](/account/choose-plan)
- [Mettre à niveau un forfait ou ajouter du stockage](/account/upgrade-storage)
- [Comprendre les quotas du forfait gratuit](/account/free-plan-allowances)
- [Demander un remboursement et comprendre les conséquences](/account/request-refund)

