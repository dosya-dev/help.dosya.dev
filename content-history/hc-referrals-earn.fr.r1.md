---
{
  "articleId": "hc-referrals-earn",
  "locale": "fr",
  "revision": 1,
  "title": "Gagner du stockage par parrainage et suivre vos gains",
  "summary": "Gagnez 5 Go pour chacun de vos cinq amis éligibles. Consultez les critères de durée (sept jours) et de stockage (50 MiB), puis suivez les statuts d’éligibilité affichés.",
  "category": "account",
  "articleSlug": "referral-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-bonus.ts, apps/api/src/lib/referral-rules.ts et apps/api/src/lib/referrals.ts le 2026-10-14. L’attribution du stockage par parrainage n’a pas été testée en production. Les statuts de parrainage affichés et le libellé du seuil de taille ont été vérifiés dans les sources le 2026-10-22 à partir de apps/web/src/api/referrals.ts, apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/constants.ts et packages/i18n/web/en.catalog.json. La page indique actuellement un seuil de 50 Mo. Le seuil appliqué est de 50 MiB.",
  "related": [
    "hc-referrals-troubleshoot",
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-choose"
  ],
  "keywords": [
    "stockage par parrainage",
    "inviter un ami",
    "lien de parrainage",
    "stockage supplémentaire",
    "statut du parrainage",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "21cdcf41f889bd518b1bd65375a8a9847e6f68e3e434dc2d7a40fe0e16a0401a"
}
---
Le programme de parrainage ajoute 5 Go par ami éligible, dans la limite de cinq amis comptabilisés. Le compte peut ainsi gagner jusqu’à 25 Go.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-storage-workflow-map-2026-10-14.webp" alt="Page de parrainage en anglais : lien d’invitation, états de copie, éligibilité des amis et progression du stockage gagné." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez chaque ami invité, dont l’identité est masquée, jusqu’à ce que son éligibilité vous rapporte 5 Go. Vérifiez ensuite votre progression vers le plafond de cinq amis. <a class="workflow-map-full" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Parrainer des amis** et sélectionnez **Copier** à côté de **Votre lien d’invitation**. Le libellé devient **Copié** pendant deux secondes.
2. Demandez à votre ami de créer son propre compte via ce lien, de vérifier son adresse e-mail, de conserver le compte au moins sept jours et de posséder au moins 50 MiB de données stockées. La page indique 50 Mo, mais le seuil appliqué est de 50 MiB.
3. Retournez dans **Amis invités**. dosya vérifie l’éligibilité chaque jour et affiche une adresse e-mail masquée et le statut **En attente d’activité**, **En cours d’examen**, **Comptabilisé** ou **Conditions non remplies**. Les noms internes des statuts ne sont pas affichés.
4. Vérifiez les textes de progression **[count] of 5 friends counted** et **+[size] earned**.
5. Ouvrez la page de facturation et repérez **Bonus de parrainage** dans **Détail du stockage**. Ce bonus est inclus dans le total en gras.

Les parrainages non éligibles expirent après 30 jours. Ceux provenant du même réseau peuvent être bloqués. Trois inscriptions en une heure peuvent être mises en attente d’examen. Un bonus accordé peut être révoqué si l’ami est banni ou demande la suppression de son compte dans les 30 jours suivant son attribution.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Vue du stockage du forfait gratuit : le bonus de parrainage accordé augmente le total du compte sans créer d’abonnement payant." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Une fois les conditions d’éligibilité remplies, le stockage par parrainage apparaît sur une ligne distincte du détail du stockage et s’ajoute au quota de base. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque ami éligible ajoute exactement 5 Go, dans la limite de cinq bonus. Le total de la page de facturation inclut le bonus accordé.

**Impossible de charger vos parrainages. Réessayez.** indique que la demande de récapitulatif n’a pas abouti. **En attente d’activité** est normal avant sept jours ou si les 50 MiB ne sont pas atteints. **En cours d’examen** indique que le parrainage attend un examen. **Conditions non remplies** ne révèle pas le motif confidentiel d’inéligibilité. Renvoyer des invitations ne résout aucun de ces deux derniers états.

## Guides associés

- [Comprendre l’utilisation du stockage](/uploading/storage-usage)
- [Choisir un forfait](/account/choose-plan)
