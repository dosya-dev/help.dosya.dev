---
{
  "articleId": "hc-workspace-role-activity-access",
  "locale": "fr",
  "revision": 1,
  "title": "Autoriser le journal d’activité dans un rôle personnalisé",
  "summary": "Accordez à un rôle personnalisé l’accès à toute l’activité de l’espace de travail. Vérifiez la page et les champs d’investigation, en préservant la confidentialité des ressources masquées.",
  "category": "workspaces",
  "articleSlug": "workspace-role-activity-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/role-create.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/team.ts et packages/test-harness/tests/activity.int.test.ts. Aucun rôle modifié en production.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "accès à l’activité par rôle d’espace de travail",
    "rôles personnalisés des espaces de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "9489c6e903aac10a16cd6f3824be44763a6b1d76e335a4dd5fb14b2a505e09e9"
}
---
**Voir le journal d’activité** donne accès à l’audit de tout l’espace de travail. Sans ce droit, la route Activité complète renvoie 403 et le volet Équipe ne montre que les événements du membre actuel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" alt="Quatre étapes : droit d’accès à la route, confirmation Rôle mis à jour, accès aux filtres Action et Membre, et protection des noms masqués." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Voir le journal d’activité régit l’accès à la route. Action fonctionne sans accès à la liste des membres ; les choix de Membre exigent aussi Voir les membres de l’équipe. <a class="workflow-map-full" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- L’éditeur doit avoir **Gérer les rôles** et détenir **Voir le journal d’activité** avant de l’accorder.
- **Voir le journal d’activité** régit l’accès à la route Activité elle-même. Un membre limité à un dossier ne peut toujours pas ouvrir la page de tout l’espace de travail.
- L’activité peut contenir des IP, des détails d’appareil et de session et des métadonnées opérationnelles à garder privées.

## Étapes

1. Ouvrez **Paramètres de l’espace → Rôles et autorisations** et choisissez **Modifier** pour le rôle personnalisé voulu.
2. Sous **Paramètres généraux**, activez **Voir le journal d’activité** et vérifiez que le rôle n’accorde pas d’autres droits sensibles sans rapport.
3. Choisissez **Enregistrer** et attendez **Rôle mis à jour — Le rôle et ses autorisations ont été enregistrés.**
4. Si nécessaire, attribuez le rôle à un membre de test, attendez environ 60 secondes et rechargez sa session.
5. Ouvrez **Journal d’activité** et appliquez un filtre **Action**. N’utilisez **Membre** que si le rôle a aussi **Voir les membres de l’équipe**.
6. Dépliez un événement connu et confirmez que le contexte autorisé apparaît, mais que les noms des ressources masquées ou verrouillées restent cachés.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Référence « Autoriser le journal d’activité dans un rôle personnalisé » : éditeur de rôles dosya montrant les droits de l’espace de travail avant attribution." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Référence « Autoriser le journal d’activité dans un rôle personnalisé » : éditeur de rôles dosya montrant les droits de l’espace de travail avant attribution. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Conséquences sur les accès

Modifier un rôle personnalisé touche tous ses membres. Les changements de droits génèrent des notifications décrivant les capacités gagnées ou perdues. La page Activité demande 30 enregistrements à la fois et offre les filtres **Catégorie**, **Membre** et **Action**.

Le droit d’activité ne contourne ni la visibilité des fichiers, ni les verrous, ni la restriction de dossier. Il donne un contexte d’audit, pas le droit d’ouvrir ou restaurer la ressource. **Voir les membres de l’équipe** ne fait que remplir le filtre Membre ; le filtre Action reste disponible sans ce droit.

## Résultat attendu

Le membre de test peut charger et filtrer toute la page Activité, consulter les détails autorisés, mais pas obtenir les noms ou contenus exclus par d’autres contrôles d’accès.

## Dépannage

**You don’t have permission to view workspace activity.** Le rôle n’est pas encore propagé, le réglage n’a pas été enregistré ou le mauvais espace de travail est actif.

**La page Activité reste indisponible.** Vérifiez l’enregistrement de **Voir le journal d’activité**. Ne levez la restriction de dossier que si le membre doit vraiment auditer tout l’espace de travail.

**Le filtre Membre est vide.** N’ajoutez **Voir les membres de l’équipe** que si l’enquêteur a besoin de la liste des membres de l’espace de travail. Utilisez Catégorie et Action sans ce droit.

**Un champ manque.** Certains événements n’enregistrent pas tous les champs d’investigation. Le filtrage de confidentialité côté serveur peut aussi les retirer.

## Guides associés

- [Comprendre les rôles](/workspaces/roles)
- [Changer le rôle d’un membre](/workspaces/workspace-change-role)
