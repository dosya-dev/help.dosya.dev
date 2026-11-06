---
{
  "articleId": "hc-workspace-member-verify-role-change",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les accès après un changement de rôle d’un membre",
  "summary": "Vérifiez les accès réels du membre après un changement de rôle. Tenez compte du délai du cache de droits et confirmez les capacités conservées comme celles retirées.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-role-change",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/team/role-copy.ts et packages/test-harness/tests/roles-enforcement.int.test.ts. Aucun rôle de production modifié.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "vérifier un changement de rôle de membre d’espace de travail",
    "cycle de vie des membres d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "6c4936f8c3a9388a47c81990b87efd638d34130319980662f353dd0a5dfb7fae"
}
---
Un changement de rôle réussi actualise immédiatement l’appartenance, préserve son ancrage de dossier et envoie à la personne concernée une notification indiquant l’ancien rôle, le nouveau rôle et les droits perdus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" alt="Quatre étapes : badge enregistré, limite de dossier préservée, actualisation du cache d’une minute et vérification d’une action désormais interdite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirmez que changer uniquement le rôle préserve le périmètre. Attendez la convergence, puis consignez le refus exact du droit retiré. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Obtenez l’ancien rôle et le nouveau rôle prévus, ainsi que la liste des droits gagnés ou perdus.
- Utilisez une session de membre de test. Ne déduisez pas les accès de la seule visibilité des menus.
- Prévoyez environ 60 secondes pour les caches distribués des droits et appartenances.

## Étapes

1. Ouvrez **Équipe** et confirmez que la ligne du membre affiche le nouveau rôle voulu.
2. Vérifiez sous le rôle la mention **Tout l’espace de travail** ou le nom de dossier existant. Changer uniquement le rôle ne doit pas l’effacer.
3. Demandez au membre d’ouvrir la notification et de comparer l’ancien rôle, le nouveau et le résumé des accès perdus au changement prévu.
4. Attendez jusqu’à une minute, puis rechargez tous les onglets dosya ouverts ou reconnectez le client de protocole testé.
5. Effectuez une action nouvellement autorisée ou conservée volontairement. Utilisez un fichier ou lien jetable si l’opération a des effets.
6. Testez un droit désormais retiré et consignez l’absence de commande ou le refus exact, sans répéter des tentatives destructrices.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Référence « Vérifier les accès après un changement de rôle » : équipe de l’espace de travail dosya avec membres, rôles et états d’invitation." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Référence « Vérifier les accès après un changement de rôle » : équipe de l’espace de travail dosya avec membres, rôles et états d’invitation. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Interprétez le résultat

Le nom du rôle ne prouve pas une capacité. L’API lit les droits réels. Plages IP, horaires, plafonds d’usage et restriction de dossier peuvent encore limiter l’accès. Les droits d’accès aux pages contrôlent aussi leur ouverture, indépendamment des droits d’action.

Un autre gestionnaire autorisé peut rétablir le rôle précédent, mais les actions achevées avec un rôle plus large ne sont pas annulées automatiquement.

## Résultat attendu

La ligne Équipe, la notification et les tests dans la session du membre concordent : le travail prévu réussit, les actions retirées sont indisponibles et la limite de dossier précédente reste effective.

## Dépannage

**Une action autorisée reste refusée.** Vérifiez l’accès à la page, l’ancrage de dossier, les conditions du rôle et les plafonds d’usage avant de modifier encore les droits.

**Une action retirée réussit encore.** Attendez la convergence des caches, rechargez ou reconnectez le client et vérifiez que la requête vise le bon espace de travail.

**Le membre ne peut pas rétablir ses accès.** Il est interdit de modifier son propre rôle. Un autre gestionnaire doit attribuer un rôle admissible.

## Guides associés

- [Inviter un membre de l’équipe](/workspaces/invite-team)
- [Retirer un membre](/workspaces/member-removal)
