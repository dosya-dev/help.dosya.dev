---
{
  "articleId": "hc-workspace-assign-custom-role",
  "locale": "fr",
  "revision": 1,
  "title": "Attribuer un rôle personnalisé à un membre de l’espace de travail",
  "summary": "Attribuez un rôle personnalisé existant à un autre membre, respectez le plafond des droits accordables et vérifiez l’accès après actualisation des caches de l’espace de travail.",
  "category": "workspaces",
  "articleSlug": "workspace-assign-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/teams.tsx, apps/web/src/lib/role-grant.ts, apps/api/src/pages/api/team/members/[id].ts et packages/test-harness/tests/roles-enforcement.int.test.ts. Aucun membre modifié en production.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "attribuer un rôle personnalisé dans un espace de travail",
    "rôles personnalisés d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "d76ebfc99d27bf174ae1a9bc334750068a738d4526dd2180ec3e811ac0ca42ab"
}
---
Attribuer un rôle personnalisé remplace les autorisations du membre, mais conserve sa limite de dossier existante. L’auteur du changement doit détenir **Gérer les rôles** et chaque autorisation accordée par le rôle cible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" alt="Attribution d’un rôle personnalisé en quatre étapes : membre admissible, contrôle des droits et conditions, confirmation Rôle mis à jour, puis test des actions autorisées et refusées dans sa session." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Attribuez un rôle dans les limites des droits que vous pouvez accorder, puis testez une action autorisée et une action refusée dans la session du membre. <a class="workflow-map-full" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez **Équipe** dans l’espace de travail voulu et identifiez le membre par son nom et son adresse e-mail.
- Examinez d’abord le rôle personnalisé dans **Rôles existants** : son nom ne suffit pas à connaître ses autorisations.
- Si cette attribution retire l’accès administratif, vérifiez qu’une autre personne de confiance conserve **Gérer les rôles**.

## Étapes

1. Repérez la personne sous **Membres**. Sa ligne ne doit être ni celle du propriétaire actuel, ni celle marquée **vous**.
2. Examinez les autorisations actives, conditions d’accès et limites d’usage du rôle dans **Voir les autorisations du rôle**.
3. Ouvrez **Rôle pour _nom du membre_** et choisissez le rôle personnalisé. Les options qui accordent plus de droits que les vôtres sont indisponibles.
4. Attendez **Rôle mis à jour**, qui confirme que le membre nommé détient le rôle sélectionné.
5. Demandez au membre de recharger dosya. Les caches distribués d’adhésion et d’autorisations peuvent mettre environ 60 secondes à converger.
6. Dans sa session, exécutez une tâche autorisée et tentez une tâche volontairement interdite, sans utiliser de vraies données clients.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Illustration de l’attribution d’un rôle personnalisé à un membre : l’éditeur dosya affiche les autorisations de l’espace de travail avant attribution." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Illustration de l’attribution d’un rôle personnalisé à un membre : l’éditeur dosya affiche les autorisations de l’espace de travail avant attribution. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Effets de l’attribution

Le changement de rôle ne peut attribuer **Propriétaire**, modifier votre propre ligne ou rétrograder le propriétaire actuel. La propriété se transfère avec une commande distincte. Modifier seulement le rôle laisse **Limiter à un dossier** inchangé : les autorisations du rôle et la sous-arborescence de dossiers s’appliquent ensemble.

Le membre concerné reçoit un avis indiquant l’ancien et le nouveau rôle, ainsi que les autorisations perdues. Un autre gestionnaire peut annuler ce changement s’il respecte toujours le même plafond des droits accordables.

## Résultat attendu

La ligne dans Équipe affiche le rôle personnalisé. Le membre reste dans sa limite de dossier initiale, les commandes autorisées fonctionnent et l’action volontairement interdite est absente ou refusée.

## Dépannage

**You don’t have permission to manage this member.** Votre rôle n’a pas **Gérer les rôles**.

**You don’t have permission to assign this role.** Au moins un droit actif dépasse les vôtres. Choisissez un rôle plus restreint ou sollicitez le propriétaire.

**L’ancien accès fonctionne encore.** Attendez environ une minute, rechargez la session du membre et refaites ce test contrôlé.

## Guides connexes

- [Comprendre les rôles](/workspaces/roles)
- [Changer le rôle d’un membre](/workspaces/workspace-change-role)
