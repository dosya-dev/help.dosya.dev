---
{
  "articleId": "hc-workspace-invite-correct-email",
  "locale": "fr",
  "revision": 2,
  "title": "Corriger une invitation d’espace de travail envoyée à la mauvaise adresse e-mail",
  "summary": "Révoquez l’invitation erronée en attente, vérifiez que son ancien lien est inutilisable, puis créez-en une avec l’adresse et le rôle voulus. L’accès aux dossiers se configure séparément une fois que la personne a rejoint l’espace de travail.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-correct-email",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Page web Équipe, commandes des invitations en attente, API de révocation, création d’invitations et contrôles des droits vérifiés dans les sources locales et tests pertinents le 14/10/2026. L’interface actuelle ne permet pas de modifier sur place l’adresse d’une invitation en attente. Captures avec des données d’espace de travail isolées.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "invitation d’espace de travail à la mauvaise adresse e-mail",
    "corriger l’adresse d’une invitation d’équipe",
    "révoquer une invitation dosya",
    "invitation sécurisée à un espace de travail",
    "inviter le bon membre"
  ],
  "sourceRevision": 2,
  "sourceHash": "6dcb7161213389184bde8904e83a1f5b6bb2ddbc3a2b2018acd5d016ac849083"
}
---
L’adresse e-mail du destinataire d’une invitation dosya en attente ne se modifie pas sur place. En cas d’erreur, révoquez d’abord l’invitation, puis créez-en une pour l’adresse vérifiée. Ainsi, les deux adresses ne détiennent pas simultanément des liens d’accès valides.

## Avant de commencer

- Vérifiez l’espace de travail actif en haut de la barre latérale.
- Obtenez l’adresse voulue par une conversation de confiance avec le destinataire.
- Notez le rôle et la limite de dossier à lui attribuer.
- Traitez les URL d’invitation copiées comme des identifiants d’accès jusqu’à leur expiration, acceptation ou révocation.

## Étapes : révoquer l’invitation erronée

1. Ouvrez **Équipe** dans l’espace de travail voulu.
2. Sous **Invitations en attente**, trouvez l’adresse e-mail erronée. Comparez l’auteur, le rôle et l’expiration pour éviter de révoquer une invitation au nom similaire.
3. Sélectionnez **Révoquer** sur cette ligne.
4. Dans **Révoquer l’invitation**, lisez l’adresse affichée et confirmez.
5. Attendez **Invitation révoquée** et vérifiez que la ligne disparaît des invitations en attente.
6. Si l’ancien lien a été copié ou transmis ailleurs, ouvrez-le en navigation privée. Il ne doit plus permettre d’accepter l’invitation.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Page Équipe de dosya : invitations en attente avec adresse e-mail du destinataire, rôle et commandes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’adresse erronée et le rôle dans <strong>Invitations en attente</strong> avant la révocation. <a href="/screenshots/workspace-pending-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Créer l’invitation corrigée

1. Sélectionnez **Inviter à l’espace de travail**.
2. Saisissez exactement l’adresse e-mail vérifiée.
3. Choisissez le rôle voulu. L’accès aux dossiers se configure séparément une fois que la personne a rejoint l’espace de travail.
4. Envoyez l’invitation et vérifiez qu’une nouvelle ligne apparaît pour la bonne adresse.
5. Demandez au destinataire de vérifier le nom de l’espace de travail et le rôle avant d’accepter.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-2026-10-10.webp"><img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Boîte dosya Inviter à l’espace de travail : champs d’adresse e-mail et de rôle." width="454" height="508" loading="lazy" decoding="async" /></a><figcaption>Revérifiez l’adresse e-mail de remplacement et le rôle avant d’envoyer la nouvelle invitation. <a href="/screenshots/workspace-invite-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’invitation erronée est révoquée et son ancienne URL ne permet plus de l’accepter. Une nouvelle invitation pour l’adresse voulue, avec le bon rôle, figure parmi les invitations en attente. L’accès aux dossiers se configure séparément une fois que la personne a rejoint l’espace de travail.

## Limites et précisions importantes

- Révoquer une invitation ne retire pas un compte qui l’a déjà acceptée. Examinez **Membres** séparément.
- Le titulaire d’un rôle personnalisé ne peut inviter ou révoquer qu’avec l’autorisation `invite_members`.
- Si l’adresse erronée appartient à un utilisateur dosya existant, il peut recevoir un avis de révocation dans l’application.
- L’expiration ne corrige pas l’adresse. Révoquez vite l’invitation si la mauvaise personne peut accéder à la boîte e-mail.

## Dépannage

**Le compte associé à l’adresse erronée est déjà membre.** Examinez sa ligne, son accès aux dossiers et son activité, puis suivez le processus de retrait d’un membre si cet accès n’était pas voulu.

**La révocation est indisponible ou refusée.** Vérifiez l’espace de travail et votre droit d’inviter. Demandez la révocation à un propriétaire ou admin autorisé.

**L’invitation corrigée semble aussi erronée.** Révoquez-la avant son acceptation et vérifiez l’adresse en dehors de dosya.

## Guides connexes

- [Examiner les invitations en attente](/workspaces/workspace-pending-invites)
- [Créer et contrôler les liens d’invitation](/workspaces/invite-links)
- [Définir l’accès d’un membre aux dossiers](/workspaces/folder-access)
