---
{
  "articleId": "hc-workspace-change-role",
  "locale": "fr",
  "revision": 1,
  "title": "Changer le rôle d’un membre de l’espace de travail",
  "summary": "Changez le rôle d’un autre membre de l’espace de travail, respectez le plafond des droits accordables et vérifiez la prise d’effet de son nouvel accès et l’envoi des avis de changement.",
  "category": "workspaces",
  "articleSlug": "workspace-change-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 14/10/2026 : sélecteur de rôle Équipe, logique des droits accordables, API de modification des membres, catalogue de notifications et tests de plafond des rôles et de notification. Aucun membre ni espace de travail modifié en production.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "changer un rôle dans l’espace de travail",
    "changer les autorisations de l’équipe",
    "rôle d’accès du membre",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 6,
  "sourceHash": "3e292b5eee03108872a239b978c7caddca09924776a400d0328e994b9a9bea46"
}
---
Changer un rôle remplace les autorisations du membre dans l’espace de travail. Une promotion peut ouvrir plus de fichiers ou de commandes d’administration. Une rétrogradation peut aussitôt retirer l’accès à l’importation, au partage, au téléchargement, aux pages ou aux protocoles. Vérifiez les droits réels d’un rôle personnalisé, pas seulement son nom.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" alt="Changement de rôle : choix du membre, contrôle des rôles attribuables, accès enregistré et notification du destinataire." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un gestionnaire des rôles choisit un rôle admissible pour un autre membre, puis vérifie les autorisations modifiées dans la session de ce membre. <a class="workflow-map-full" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Qui peut changer un rôle

Le compte qui agit doit disposer de **Gérer les rôles** dans l’espace de travail cible. La page **Équipe** exige aussi **Accéder à l’équipe** et **Voir les membres de l’équipe**. Le sélecteur de rôle n’apparaît que sur la ligne d’un autre membre non propriétaire. Votre ligne et celle du propriétaire actuel gardent un simple libellé.

dosya impose un plafond : chaque autorisation active du rôle cible doit aussi être détenue par la personne qui l’attribue. Cela vaut pour les rôles intégrés et personnalisés. **Propriétaire** ne figure jamais parmi les choix attribuables : la propriété passe par une commande de transfert distincte.

Avant une rétrogradation, vérifiez qu’une seconde personne de confiance conservera **Gérer les rôles**. Personne ne peut changer son propre rôle : un utilisateur qui perd l’accès administratif ne peut donc le rétablir depuis ce même compte.

## Étapes

1. Passez au bon espace de travail et ouvrez **Équipe**.
2. Sous **Membres**, trouvez la personne par son nom et son adresse e-mail. N’utilisez pas la ligne marquée **vous**.
3. Ouvrez le sélecteur **Rôle pour _nom du membre_** dans la colonne **Rôle**.
4. Choisissez le rôle intégré ou personnalisé voulu. Ceux qui dépassent vos droits sont absents ou désactivés.
5. Attendez le message **Rôle mis à jour**, qui nomme le membre et son nouveau rôle.
6. Demandez au membre de recharger ses onglets dosya ouverts, puis de tester une action qu’il doit conserver et une qu’il ne doit plus pouvoir effectuer.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Tableau Équipe de l’espace de travail : sélecteur de rôle près d’un membre non propriétaire et état d’accès à tout l’espace en dessous." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le sélecteur de rôle change les autorisations sans retirer le membre ni effacer sa limite de dossier existante. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Ce qui change pour le membre

Le nouveau rôle est enregistré immédiatement. Le membre concerné reçoit une notification importante dans l’application, un e-mail et une notification push si elle est activée. L’avis indique les deux rôles, l’auteur, les accès désormais disponibles et les droits perdus. Les administrateurs de l’espace de travail reçoivent une trace distincte du changement dans l’application.

Modifier seulement `role_id` conserve le réglage **Limiter à un dossier** du membre. Les autorisations du rôle et la restriction au dossier s’appliquent ensemble : un rôle plus large n’étend pas l’accès au-delà du dossier attribué.

Les clients ouverts peuvent brièvement conserver d’anciennes autorisations. La notification demande explicitement au membre de recharger. Les caches distribués peuvent mettre environ 60 secondes à converger. Si le bon rôle se comporte encore comme l’ancien, attendez une minute, rechargez et répétez une seule action représentative.

## Résoudre un changement refusé

- **You don't have permission to manage this member** signifie que l’auteur n’a pas **Gérer les rôles**.
- **You don't have permission to assign this role** signifie que le rôle choisi comporte au moins un droit que l’auteur n’a pas. Demandez au propriétaire d’effectuer le changement ou choisissez un rôle plus restreint.
- **You cannot change your own role** évite de s’accorder soi-même plus de droits ou de se bloquer par erreur. Utilisez un autre compte autorisé.
- **Ownership is transferred, not assigned. Use the transfer control.** Utilisez le transfert de propriété de l’espace de travail, pas cette liste de rôles.
- **Cannot change the workspace owner's role. Transfer ownership first.** Terminez le transfert, puis changez le rôle de l’ancien propriétaire si nécessaire.
- **Invalid role** peut désigner un rôle supprimé ou un rôle personnalisé d’un autre espace de travail. Rechargez **Équipe** et choisissez dans la liste actuelle.

Un autre membre peut annuler le changement s’il conserve **Gérer les rôles** et respecte le plafond des droits accordables. Les accès retirés dans l’intervalle restent indisponibles jusqu’à la réattribution d’un rôle autorisé.

## Résultat attendu

La ligne du membre affiche le rôle choisi. Les commandes autorisées correspondent à ses droits actuels, la limite de dossier reste telle que configurée et le membre reçoit un avis décrivant le changement d’accès.

## Guides connexes

- [Rôles d’espace de travail](/workspaces/roles)
- [Inviter des membres dans l’équipe](/workspaces/invite-team)
