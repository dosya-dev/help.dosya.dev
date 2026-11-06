---
{
  "articleId": "hc-workspace-invite-review-pending",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner toutes les invitations d’espace de travail en attente",
  "summary": "Auditez chaque invitation d’espace de travail en attente, repérez les accès inattendus et révoquez ou remplacez les liens liés à une adresse e-mail avant leur acceptation.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-review-pending",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 14/10/2026 : liste Équipe, routes de liste et d’acceptation des invitations, notifications de révocation, contrôles des droits et tests du cycle des invitations. Aucun lien d’invitation de production ouvert.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "examiner les invitations d’espace de travail en attente",
    "sécurité des invitations d’espace de travail",
    "audit des invitations en attente",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "47c6104b1ee3d12045ee7a0682ccf6d90b776bc08dd380a3697b819371a317b1"
}
---
Un audit périodique repère les accès qui ne sont pas encore devenus des adhésions. Chaque lien actif est un identifiant en attente : il peut ajouter son destinataire avec le rôle présélectionné jusqu’à l’échéance de sept jours ou sa révocation par un administrateur.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp" alt="Audit de sécurité rapprochant chaque invitation d’espace de travail en attente d’une personne, d’un rôle, d’un auteur et d’une expiration approuvés." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Rapprochez toute la liste des invitations actives des demandes approuvées, puis retirez chaque ligne qui ne correspond plus à l’une d’elles. <a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Préparer l’audit

Utilisez un compte disposant de **Accéder à l’équipe** et **Voir les membres de l’équipe** pour ouvrir **Équipe**. Pour annuler ou réémettre l’accès vous-même, il doit aussi détenir **Inviter des membres**. Vérifiez l’insigne de l’espace de travail avant de noter vos résultats, surtout si votre compte appartient à plusieurs espaces.

Relevez le destinataire approuvé, le rôle voulu, le responsable de la demande et la période d’accès requise dans vos dossiers de personnel ou de prestataires. Le produit affiche l’expéditeur et la durée restante, mais ne peut déterminer si le besoin professionnel reste valable.

L’invitation par e-mail est liée à une identité. À l’acceptation, dosya compare l’adresse e-mail du compte connecté à l’adresse invitée. En cas d’écart : **This invite was sent to _invited address_. You're logged in as _current address_. Please log in with the correct account.**

## Étapes

1. Notez le nombre **Invitations en attente · N** pour voir les ajouts ou retraits pendant l’examen.
2. Reliez chaque adresse e-mail de **Invitations en attente** à une personne actuellement approuvée.
3. Comparez **Invitation de** au demandeur attendu. Examinez un auteur **Inconnu** ou inhabituel avant de laisser le lien actif.
4. Vérifiez les droits du rôle affiché. Pour un rôle personnalisé, ouvrez la vue des autorisations en lecture seule et contrôlez les droits sur les pages, fichiers, partages, équipes et protocoles.
5. Lisez **Expire dans**. Ne laissez active une ligne bientôt expirée que si la personne doit encore rejoindre l’espace.
6. Révoquez toute invitation à une mauvaise adresse, avec trop de droits, pour un prestataire parti, liée à une demande en doublon ou inexpliquée.
7. Actualisez **Équipe** et rapprochez le nouveau total en attente de votre liste approuvée.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Registre des invitations d’espace de travail en attente : adresses, rôles attribués, état d’expiration et commandes pour l’audit des accès." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’audit se termine lorsque chaque invitation visible correspond à une demande d’accès actuelle et approuvée avec le bon rôle. <a href="/screenshots/workspace-pending-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Corriger une anomalie

Si un champ non modifiable est erroné, sélectionnez **Révoquer** et confirmez. La révocation est immédiate et irréversible : l’ancienne URL ne peut être réactivée. Une fois l’entrée indésirable retirée de la liste active, créez une invitation par e-mail avec la bonne adresse ou le bon rôle.

Utilisez **Renvoyer** seulement si la demande est valide et le destinataire a manqué le message. L’action ne prolonge pas l’échéance et est limitée à une fois par invitation toutes les cinq minutes. **Copier l’URL** permet un envoi manuel contrôlé, mais expose la même URL active au porteur. Ne l’envoyez qu’au destinataire approuvé.

Impossible de créer un doublon actif pour la même adresse e-mail dans le même espace de travail. dosya indique **An invite is already pending for this email**. Si la personne a déjà rejoint l’espace, la route de création répond **This person is already a member**. Examinez alors son rôle de membre au lieu de l’inviter à nouveau.

Après révocation, le titulaire d’un compte existant associé à l’adresse invitée reçoit un avis d’annulation dans l’application. Aucun avis de retrait distinct n’est envoyé aux non-utilisateurs. Si votre politique de contrôle des accès l’exige, consignez l’approbation et les preuves de votre organisation hors de dosya. La page Équipe donne l’état actuel du produit, pas une attestation de conformité.

## Résultat attendu

Le total actualisé correspond à la liste des invitations approuvées. Chaque ligne active a un destinataire autorisé et un rôle aux droits minimaux nécessaires. Toutes les URL rejetées sont inutilisables dès leur révocation.

## Guides connexes

- [Examiner les invitations en attente](/workspaces/workspace-pending-invites)
- [Utiliser les liens d’invitation](/workspaces/invite-links)
