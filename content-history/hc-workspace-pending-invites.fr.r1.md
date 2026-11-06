---
{
  "articleId": "hc-workspace-pending-invites",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les invitations d’espace de travail en attente",
  "summary": "Vérifiez destinataire, auteur, rôle et expiration des invitations d’espace de travail actives, puis renvoyez, copiez ou révoquez chacune sans créer de doublon.",
  "category": "workspaces",
  "articleSlug": "workspace-pending-invites",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources locales examinées le 2026-10-14 : interface Équipe et route de liste, gestionnaires de création, renvoi, révocation et acceptation, logique du plafond de membres de l’espace de travail et tests d’invitation. Aucune invitation de production consultée.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "invitations d’espace de travail en attente",
    "examiner les invitations d’équipe",
    "révoquer une invitation d’espace de travail",
    "membres du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "2cc886f78f3ee8286164c0d8e7163147335e5fd15c606a23ac60a51fc2bc1d6e"
}
---
La section **Invitations en attente** regroupe les invitations par e-mail à traiter, ni acceptées, ni révoquées, ni expirées. Utilisez-la pour transmettre un lien manqué, retirer un accès incorrect ou décider si une invitation doit être remplacée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" alt="Examen des invitations d’espace de travail en attente : destinataire, auteur, rôle, expiration et choix entre copie, renvoi ou révocation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Chaque ligne active fournit les informations pour conserver, transmettre, renvoyer ou annuler cette invitation par e-mail. <a class="workflow-map-full" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Contenu de la liste

Ouvrez le bon espace de travail et **Équipe**. Le titre **Invitations en attente · N** indique le nombre d’invitations par e-mail actives. Chaque ligne contient :

- l’adresse e-mail normalisée du destinataire ;
- **Invitation de** puis le nom de l’expéditeur, ou **Inconnu** si absent ;
- **Expire dans** puis des jours, heures ou minutes ;
- le rôle intégré ou personnalisé attribué à la création ;
- les actions **Copier l’URL**, **Renvoyer** et **Révoquer**.

La page affiche un décompte d’expiration, pas une date d’envoi. Une invitation par e-mail est valable sept jours à compter de sa création. L’API Équipe l’omet dès son expiration. Après acceptation, le destinataire figure dans **Membres**.

Voir cette liste exige **Accéder à l’équipe** et **Voir les membres de l’équipe**. L’envoi, le renvoi et la révocation exigent séparément **Inviter des membres**. Un bouton visible ne contourne pas le contrôle des droits du serveur.

## Étapes

1. Vérifiez le badge de l’espace de travail près du titre **Équipe**.
2. Vérifiez que chaque adresse e-mail sous **Invitations en attente** appartient à la personne devant accéder à l’espace de travail.
3. Comparez le badge de rôle aux accès nécessaires. Le rôle d’une invitation en attente ne se modifie pas.
4. Lisez **Invitation de** et **Expire dans** pour vérifier que l’accès reste attendu.
5. Si l’invitation est correcte, laissez-la en attente, utilisez **Copier l’URL** ou **Renvoyer** après le délai de renvoi de cinq minutes.
6. Si l’adresse ou le rôle est incorrect, choisissez **Révoquer**, examinez la boîte de dialogue **Révoquer l’invitation**, puis confirmez avec **Révoquer**.
7. Utilisez **Inviter à l’espace de travail** seulement après révocation ou expiration de l’invitation précédente.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Invitations en attente sur Équipe : destinataires actifs avec badges de rôle, décomptes d’expiration et trois actions sur chaque invitation." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Utilisez Copier l’URL pour transmettre le lien manuellement, Renvoyer pour envoyer un autre e-mail et Révoquer pour invalider aussitôt l’invitation. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Choisissez la bonne action

**Copier l’URL** copie la même URL d’acceptation au porteur dans le presse-papiers. Tout le monde peut l’ouvrir, mais seule la personne utilisant l’adresse e-mail invitée peut accepter. Une personne connectée avec une autre adresse voit un message citant les deux comptes et doit se connecter au bon compte.

**Renvoyer** renvoie l’invitation existante sans changer son jeton, son adresse e-mail, son rôle ni son expiration initiale. La même invitation ne peut être envoyée plus d’une fois en cinq minutes.

**Révoquer** inscrit une date de retrait définitif. Le lien cesse aussitôt de fonctionner et affiche ensuite **This invite has been revoked**. Si l’adresse correspond à un compte dosya, celui-ci reçoit aussi un avis de retrait dans l’application. Une personne sans compte ne reçoit aucun e-mail supplémentaire de retrait.

Créer une seconde invitation active pour le même espace de travail et la même adresse e-mail est bloqué par **An invite is already pending for this email**. Inviter une adresse figurant dans **Membres** renvoie **This person is already a member**. Une invitation expirée, révoquée ou déjà acceptée peut être remplacée par un nouveau jeton dès que la personne n’est plus membre.

Une invitation en attente ne réserve pas de place. Le forfait gratuit autorise cinq membres ajoutés, hors propriétaire. L’acceptation vérifie ce plafond atomiquement. Examinez les invitations inutiles. Si un destinataire approuvé voit **Free plan workspaces can have at most 5 members. Upgrade to add more.**, il faut passer au forfait supérieur ou retirer un membre.

## Résultat attendu

Chaque invitation restante a un destinataire valide et un rôle adapté, son échéance est connue et tout lien indésirable a été révoqué avant acceptation. Les invitations correctes restent uniques, sans doublon.

## Guides associés

- [Rôles d’espace de travail](/workspaces/roles)
- [Inviter des membres dans l’équipe](/workspaces/invite-team)
