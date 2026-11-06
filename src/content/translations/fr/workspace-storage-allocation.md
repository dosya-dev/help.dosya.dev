---
{
  "articleId": "hc-workspace-storage-allocation",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner le stockage attribué à l’espace de travail",
  "summary": "Comparez le droit de stockage du compte, l’usage des espaces de travail possédés et leurs plafonds explicites pour repérer la limite qui bloquera la prochaine importation.",
  "category": "workspaces",
  "articleSlug": "storage-allocation",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié localement le 14/10/2026 : apps/api/src/lib/quota.ts, plans.ts, pages/api/workspaces/[id]/index.ts, settings.ts, apps/web/src/pages/settings.tsx et create-workspace.tsx. Aucune action de production.",
  "related": [
    "hc-workspace-policies",
    "hc-storage-usage",
    "hc-plan-upgrade-storage"
  ],
  "keywords": [
    "stockage de l’espace de travail",
    "attribution du stockage",
    "plafond d’espace de travail",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "347bbc368829ced0c1d53638a0a227ebbb8692964b6285d2a3bf39171ac1af17"
}
---
dosya applique deux plafonds aux ajouts d’octets : le droit de stockage du compte propriétaire et le **Plafond total de stockage de l’espace de travail** facultatif de l’espace actif. Une importation doit respecter les deux.

Un plafond explicite d’espace de travail limite l’importation sans réserver de capacité. Un autre espace sans plafond peut consommer la réserve partagée du propriétaire. La somme des plafonds explicites ne peut dépasser son droit de stockage effectif.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" alt="Contrôle du stockage attribué : droits et usage du compte comparés au plafond total facultatif d’un espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Avant de modifier une limite ou de prévoir un gros transfert, repérez ce qui laisse le moins de capacité : la réserve du compte ou le plafond de l’espace de travail. <a class="workflow-map-full" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Valeurs à comparer

| Valeur affichée | Signification |
| --- | --- |
| **Votre stockage** sur le Tableau de bord de l’espace | Limite du compte, octets utilisés dans tous les espaces de travail possédés et droit restant. Les espaces partagés ne consomment pas votre réserve. |
| **Sources de votre stockage** | Forfait de base actuel, offres admissibles, stockage personnalisé, droits de licence actifs et stockage par parrainage. Leur somme donne la limite du compte appliquée. |
| **Utilisé** de l’espace de travail | Octets actuellement imputés à l’espace, y compris le contenu encore dans la corbeille. |
| **Plafond total de stockage de l’espace de travail** | Plafond strict facultatif de cet espace. Vide : aucun plafond propre à l’espace, mais la limite du compte reste applicable. |
| **Reste à attribuer : … Go** | Capacité en Go entiers encore attribuable aux plafonds explicites. Elle diffère de l’espace libre pour importer. |
| **Stockage par membre** | Plafond supplémentaire des octets attribués à une personne qui importe, indépendant du plafond total de l’espace. |

Les paramètres affichent **GB** (Go), mais appliquent 1 Go = 1 073 741 824 octets. Les plafonds sont stockés en Go entiers. Une importation est refusée si l’ajout de ses octets fait dépasser un plafond. L’égalité est autorisée.

## Étapes

1. Ouvrez le sélecteur d’espace de travail et choisissez **Tableau de bord de l’espace**.
2. Notez **Utilisé**, **libres sur** et les sources sous **Sources de votre stockage**. Seuls vos espaces possédés sont mesurés : **Partagé avec vous** utilise le stockage de chaque propriétaire.
3. Choisissez l’espace possédé voulu, puis ouvrez **Paramètres → Plafonds**.
4. Lisez **Plafond total de stockage de l’espace de travail**, **Stockage par membre** et l’indicateur **Reste à attribuer : … Go**. Distinguez les limites vides des valeurs nulles.
5. Calculez la capacité restante du plafond de l’espace : `cap bytes − workspace used bytes`. Pour le compte : `account limit − usage across owned workspaces`.
6. La plus petite valeur non négative donne la capacité disponible pour cet espace. Une importation simultanée ailleurs peut réduire celle du compte avant votre prochain transfert.
7. Pour changer un plafond, saisissez des Go entiers et sélectionnez son bouton Enregistrer. Propriétaire et Admin ont le droit requis. Un rôle personnalisé exige **Accéder aux paramètres** et **Modifier le plafond total de stockage**.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Plafonds de l’espace de travail : stockage total, stockage par membre et Go restant à attribuer." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Les plafonds de l’espace de travail actif sont distincts du droit de stockage du propriétaire affiché sur le Tableau de bord de l’espace. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Effets d’un changement de plafond

- Un plafond abaissé régit les nouveaux ajouts d’octets après invalidation du cache des paramètres. Aucun fichier existant n’est supprimé.
- Si l’usage dépasse déjà le nouveau plafond, Paramètres avertit : **Cet espace de travail utilise …, au-delà du plafond de … Go. Les nouvelles importations sont bloquées jusqu’à ce que le stockage utilisé repasse sous ce plafond. Videz la corbeille pour libérer de l’espace.**
- Baisser un plafond peut révoquer une réservation temporaire de stockage en cours qui ne tient plus. La révocation est enregistrée avec le changement de plafond.
- Effacer **Plafond total de stockage de l’espace de travail** lève seulement cette limite propre à l’espace. Cela n’augmente pas le forfait du propriétaire et ne contourne pas un plafond par membre.
- Les autres administrateurs de l’espace reçoivent une notification de changement de paramètres sans doublon. L’action figure aussi dans l’activité de l’espace de travail.

## Résolvez les erreurs d’attribution

**All … GB of your plan is already allocated to workspace limits. Lower another workspace's limit or upgrade your plan.** Les plafonds explicites utilisent tout le droit en Go. Baissez celui d’un autre espace de travail possédé ou ajoutez du stockage.

**You can allocate at most … GB more (… of … GB already allocated to workspace limits).** Saisissez au plus ce reste en Go. Lors d’une modification, la capacité du plafond actuel est réintégrée au calcul de la capacité disponible avant le contrôle du remplacement.

**This workspace has a … GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.** Supprimez définitivement assez de contenu de la corbeille, réduisez le transfert entrant ou relevez le plafond de stockage en Go.

**You've used … of … across all your workspaces.** La limite du compte est atteinte en premier. Retirer du contenu de l’espace actif n’aide qu’après sa suppression définitive. Le déplacer vers un autre espace de travail possédé ne réduit pas l’usage du compte.

## Résultat attendu

Avant la prochaine importation, vous identifiez la limite contraignante : droit du propriétaire, plafond total de l’espace de travail ou plafond par membre. Le plafond enregistré réapparaît après actualisation. Une petite importation contrôlée augmente l’usage du bon espace sans dépasser les deux plafonds de stockage.

## Guides connexes

- [Définir les politiques d’espace de travail](/workspaces/policies)
- [Comprendre le stockage utilisé](/uploading/storage-usage)
- [Ajouter du stockage](/account/upgrade-storage)
