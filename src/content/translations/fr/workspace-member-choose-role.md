---
{
  "articleId": "hc-workspace-member-choose-role",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir un rôle d’espace de travail avant d’inviter",
  "summary": "Choisissez un rôle intégré ou personnalisé avant l’invitation. Respectez les droits maximaux de la personne qui invite et testez l’accès minimal nécessaire au travail.",
  "category": "workspaces",
  "articleSlug": "workspace-member-choose-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/invite/[token].ts et apps/api/src/lib/role-rank.ts. Aucune invitation créée en production.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "choisir le rôle d’un membre d’espace de travail",
    "cycle de vie des membres d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "15673f53a307bd8f9011b34cd12dbc8cb5a7e34bb2b01d1ffe4bb5ca907faf26"
}
---
À l’acceptation, le rôle enregistré dans l’invitation définit les droits du nouveau membre. Choisissez-le selon les droits qu’il accorde : le nom d’un rôle personnalisé ne garantit rien à lui seul en matière de sécurité.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" alt="Quatre étapes : besoins du poste, examen des droits et restrictions, invitation à l’adresse e-mail exacte et vérifications de référence dans Invitations en attente puis Équipe." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez un rôle personnalisé dans Invitations en attente puis Équipe : la page publique d’acceptation peut afficher Membre tout en appliquant le rôle personnalisé enregistré. <a class="workflow-map-full" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Votre compte doit avoir **Inviter des membres**. Vous ne pouvez proposer que des rôles dont tous les droits activés sont compris dans les vôtres.
- Le rôle **Propriétaire** ne s’attribue pas par invitation : utilisez le processus de transfert de propriété.
- Une invitation directe par e-mail est valable sept jours et liée à l’adresse destinataire.

## Étapes

1. Listez les pages, actions sur les fichiers, tâches d’équipe et accès aux protocoles réellement nécessaires.
2. Ouvrez **Voir les autorisations du rôle** pour chaque rôle envisagé. Examinez les 36 réglages et toutes les restrictions d’IP, d’horaires ou d’usage.
3. Préférez le rôle le plus restreint permettant le travail requis. L’accès aux pages et les droits d’action sont distincts.
4. Ouvrez **Équipe → Inviter à l’espace de travail → Invitation par e-mail** et ajoutez l’adresse exacte du destinataire.
5. Choisissez le rôle examiné sous **Rôle**, puis **Envoyer l’invitation**.
6. Vérifiez que **Invitations envoyées** s’affiche, vérifiez le rôle exact de la nouvelle ligne **Invitations en attente**, puis celui du membre ayant accepté dans **Équipe**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Référence « Choisir un rôle d’espace de travail avant d’inviter » : vue Équipe dosya avec membres, rôles et états des invitations." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Référence « Choisir un rôle d’espace de travail avant d’inviter » : vue Équipe dosya avec membres, rôles et états des invitations. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Limites des rôles

Le rôle intégré **Lecteur** vise la lecture, **Membre** les tâches courantes sur les fichiers, et **Admin** la gestion des membres et du contenu de l’espace de travail. Vérifiez les droits réels au-delà de ces résumés. Les rôles personnalisés peuvent combiner toute entrée du registre, dans la limite des droits que leur créateur peut accorder.

Le destinataire ne peut pas changer le rôle proposé en acceptant. La page GET d’invitation affiche **Membre** pour tout rôle personnalisé, même si le POST d’acceptation applique l’ID enregistré. Fiez-vous à **Invitations en attente** avant l’acceptation, puis à la ligne du membre dans **Équipe**. Si la ligne en attente est incorrecte, révoquez-la et créez une invitation : un renvoi conserve le rôle initial.

## Résultat attendu

Les lignes en attente et acceptées d’Équipe affichent le rôle voulu. Ses droits respectent ceux de la personne qui invite. Le membre peut travailler sans accès administratif superflu.

## Dépannage

**You don’t have permission to invite this role.** Choisissez un rôle entièrement compris dans vos droits ou demandez à un administrateur aux droits plus larges.

**Invalid role.** Rechargez Équipe. Le rôle personnalisé a pu être supprimé ou appartenir à un autre espace de travail.

**An invite is already pending for this email.** Examinez l’invitation par e-mail et renvoyez-la ou révoquez-la au lieu de créer un doublon.

**La page d’acceptation affiche Membre pour un rôle personnalisé.** C’est une limite d’affichage du GET public d’invitation. Vérifiez **Invitations en attente** avant d’accepter, puis confirmez le rôle enregistré dans **Équipe**.

## Guides associés

- [Inviter un membre de l’équipe](/workspaces/invite-team)
- [Retirer un membre](/workspaces/member-removal)
