---
{
  "articleId": "hc-workspace-invite-revoke-stale",
  "locale": "fr",
  "revision": 1,
  "title": "Révoquer une invitation d’espace de travail devenue inutile",
  "summary": "Révoquez une invitation par e-mail en attente, vérifiez que son URL au porteur indique sa révocation et comprenez quelles notifications et adhésions restent inchangées.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-revoke-stale",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/revoke.ts, apps/api/src/pages/api/invite/[token].ts et packages/test-harness/tests/team.int.test.ts. Aucune invitation révoquée en production.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "révoquer une ancienne invitation d’espace de travail",
    "sécurité des invitations d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c5796e2778a68c75863088887866adb1f3122cfde490f71d4eb8354bdeb8bc3"
}
---
La révocation rend aussitôt inutilisable une invitation par e-mail en attente. Elle ne retire pas un membre qui l’a acceptée. Si la personne a déjà rejoint l’espace, suivez le processus de retrait d’un membre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" alt="Révocation d’une ancienne invitation en quatre étapes : identifier la ligne, confirmer, lire Invitation révoquée et vérifier la réponse de révocation de l’ancienne URL." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Révoquez l’invitation en attente exacte, puis vérifiez que son ancienne URL indique This invite has been revoked. <a class="workflow-map-full" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Le membre qui agit doit détenir **Inviter des membres** dans l’espace de travail de l’invitation.
- Ne conservez l’ancienne URL que pour un test contrôlé après révocation, si nécessaire. Traitez-la comme un identifiant jusqu’à la réussite de l’action.
- Vérifiez que la personne n’a pas déjà accepté.

## Étapes

1. Ouvrez **Équipe** dans l’espace de travail nommé sur l’invitation.
2. Sous **Invitations en attente**, vérifiez l’adresse e-mail du destinataire, le rôle, l’auteur et la durée restante.
3. Sélectionnez **Révoquer** sur cette ligne et relisez l’adresse dans **Révoquer l’invitation**.
4. Confirmez **Révoquer** et attendez **Invitation révoquée — L’invitation n’est plus valable.**
5. Vérifiez que la ligne disparaît de **Invitations en attente** après le rechargement des données d’équipe.
6. Ouvrez l’URL conservée en navigation privée. Elle doit indiquer **This invite has been revoked**, au lieu d’afficher l’écran d’adhésion.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Illustration de la révocation d’une ancienne invitation d’espace de travail : liste dosya des invitations en attente, destinataires, rôles et commandes." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Illustration de la révocation d’une ancienne invitation d’espace de travail : liste dosya des invitations en attente, destinataires, rôles et commandes. <a href="/screenshots/workspace-pending-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Effets et réversibilité

L’API enregistre l’heure de révocation. Les consultations ultérieures de l’invitation renvoient HTTP 410. Un compte dosya existant associé à l’adresse e-mail invitée reçoit un avis de révocation dans l’application. Une adresse sans compte ne reçoit aucun e-mail supplémentaire.

La même invitation ne peut être rétablie après révocation. Une invitation ultérieure à cette adresse reçoit un nouvel identifiant, un nouveau jeton, un rôle et une échéance à sept jours. L’adhésion déjà acceptée reste intacte.

## Résultat attendu

La ligne devenue inutile a disparu, son ancienne URL est rejetée comme révoquée et aucun membre ayant déjà accepté ne perd l’accès à l’espace de travail.

## Dépannage

**Already revoked.** Rechargez Équipe. Un autre administrateur a effectué l’action.

**Invite not found.** L’entrée a été remplacée, supprimée ou appartient à un autre espace de travail.

**La personne figure encore sous Membres.** Elle avait accepté l’invitation. Examinez ses partages et demandes de fichiers actifs avant d’utiliser la commande de retrait du membre.

## Guides connexes

- [Examiner les invitations en attente](/workspaces/workspace-pending-invites)
- [Utiliser les liens d’invitation](/workspaces/invite-links)
