---
{
  "articleId": "hc-workspace-resend-invite",
  "locale": "fr",
  "revision": 1,
  "title": "Renvoyer une invitation d’espace de travail",
  "summary": "Renvoyez une invitation d’espace de travail active, comprenez le délai de cinq minutes et vérifiez ce que reçoit le destinataire, sans repousser l’expiration.",
  "category": "workspaces",
  "articleSlug": "workspace-resend-invite",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 14/10/2026 : apps/web/src/pages/teams.tsx, API Équipe, renvoi et acceptation des invitations, apps/api/src/lib/workspace.ts et tests du délai de renvoi. Vérification locale sans requête de production ni e-mail à un vrai destinataire.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "renvoyer une invitation d’espace de travail",
    "renvoyer une invitation d’équipe",
    "expiration d’une invitation",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 6,
  "sourceHash": "372a7c941bb7a210d489dfe30e86a6aa392283ae869be78ad5ae2ad5baaf0a0c"
}
---
Renvoyez une invitation si l’adresse et le rôle restent corrects mais le destinataire ne trouve pas le premier e-mail. dosya réutilise l’invitation liée à l’adresse e-mail et conserve sa date d’expiration d’origine. Le renvoi diffère donc d’une révocation suivie d’un remplacement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" alt="Renvoi d’une invitation d’espace de travail depuis Équipe, sans changer le destinataire, le rôle, le lien ni l’expiration." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’action Renvoyer envoie à nouveau l’invitation existante, sans changer son destinataire, son rôle, son lien d’acceptation ni son échéance. <a class="workflow-map-full" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant le renvoi

Ouvrez l’espace de travail voulu et sélectionnez **Équipe**. Charger cette page exige **Accéder à l’équipe** et **Voir les membres de l’équipe**. Le renvoi exige **Inviter des membres**. Le titulaire d’un rôle personnalisé peut l’effectuer si cette autorisation est active.

La ligne **Invitations en attente** affiche l’adresse e-mail du destinataire, l’auteur, le décompte d’expiration et le rôle attribué, sans heure du dernier envoi. Seules les invitations actives y figurent. Les invitations acceptées, révoquées ou expirées disparaissent de cette liste.

Vérifiez l’adresse e-mail et le rôle avant l’envoi. Le destinataire doit se connecter avec la même adresse e-mail pour accepter. Si l’adresse ou le rôle est erroné, choisissez **Révoquer** et créez une invitation : **Renvoyer** ne peut modifier aucune de ces valeurs.

## Étapes

1. Sur **Équipe**, trouvez l’adresse sous **Invitations en attente**.
2. Lisez le rôle affiché et le décompte **Expire dans** sur cette ligne.
3. Sélectionnez une fois **Renvoyer**. Pendant la requête, le bouton est désactivé et affiche un indicateur de chargement.
4. Attendez la confirmation **Invitation renvoyée** indiquant que l’e-mail d’invitation a été renvoyé à l’adresse.
5. Demandez au destinataire d’ouvrir le dernier e-mail d’invitation dosya et de sélectionner **Accepter l’invitation** avant l’échéance affichée.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Invitation en attente dans Équipe : adresse, auteur, décompte d’expiration, rôle et commandes Copier l’URL, Renvoyer et Révoquer." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Examinez la ligne en attente avant de sélectionner Renvoyer. Copier l’URL permet de transmettre manuellement le même lien d’acceptation. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Ce que reçoit le destinataire

dosya envoie un nouvel e-mail d’invitation avec le nom de l’espace de travail, le rôle attribué, les liens d’acceptation et de refus et l’expiration existante. Si l’adresse appartient déjà à un compte dosya, ce compte a aussi reçu l’invitation initiale dans l’application avec l’action **Accepter l’invitation**, ainsi qu’une notification push si activée.

Le renvoi ne réinitialise pas la validité de sept jours de l’invitation initiale. Il conserve aussi le jeton et le rôle. Deux envois de la même invitation doivent être espacés de cinq minutes, à compter de l’envoi initial ou du dernier renvoi réussi.

Le renvoi ne réserve pas de place. Un espace de travail au forfait gratuit admet au plus cinq membres non propriétaires. dosya revérifie ce plafond à l’acceptation. Si l’espace est plein entre-temps, l’acceptation indique **Free plan workspaces can have at most 5 members. Upgrade to add more.**

## Si le renvoi échoue

- **This invite was just re-sent. Try again in N minutes.** Attendez la fin des cinq minutes. Des clics répétés ne réduisent pas ce délai.
- **This invite has expired. Send a new one.** Ouvrez **Inviter à l’espace de travail**, utilisez **Invitation par e-mail** et créez-en une nouvelle. Le lien expiré ne peut être réactivé.
- **This invite was already accepted** ou **This invite was revoked** signifie que l’invitation enregistrée ne peut plus être renvoyée. Actualisez **Équipe** pour charger les membres et invitations en attente actuels.
- **You don't have permission to resend invites** signifie que votre rôle n’a pas **Inviter des membres**. Un gestionnaire des rôles doit ajouter ce droit ou renvoyer l’invitation.
- **Email is not configured on this server** ou **The email could not be sent. Try again later.** Aucun renvoi réussi n’a été enregistré. Réessayez plus tard ou utilisez **Copier l’URL** pour transmettre l’URL active par un autre canal.

La révocation est immédiate et irréversible. Le lien révoqué ne permet plus de rejoindre l’espace. Un invité possédant un compte dosya reçoit un avis de retrait dans l’application. Il faut ensuite une nouvelle invitation.

## Résultat attendu

L’expéditeur voit **Invitation renvoyée**. Le destinataire reçoit un nouvel e-mail pour la même invitation en attente. La ligne conserve son rôle et son décompte d’expiration d’origine. Le renvoi est aussi enregistré dans l’activité des invitations.

## Guides connexes

- [Rôles d’espace de travail](/workspaces/roles)
- [Inviter des membres dans l’équipe](/workspaces/invite-team)
