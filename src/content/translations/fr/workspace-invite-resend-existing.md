---
{
  "articleId": "hc-workspace-invite-resend-existing",
  "locale": "fr",
  "revision": 1,
  "title": "Renvoyer une invitation d’espace de travail en attente",
  "summary": "Renvoyez une invitation active valable sept jours sans changer son jeton, son rôle ni son échéance. Respectez le délai de cinq minutes et vérifiez la ligne en attente.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-resend-existing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/resend.ts, apps/api/src/pages/api/team.ts et packages/test-harness/tests/team.int.test.ts. Aucun e-mail envoyé en production.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-correct-email",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "renvoyer une invitation d’espace de travail",
    "e-mail d’invitation d’équipe en attente",
    "invitation dosya non reçue",
    "éviter une invitation en doublon",
    "inviter un membre dans l’espace de travail",
    "stockage cloud en équipe",
    "aide dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9fa268d7503a47a25d27171a96c7dd4d78edd7c9c591b8a8e4ae7f1bed6876c"
}
---
Le renvoi réutilise l’invitation liée à l’adresse e-mail et sa durée restante. Il envoie un autre message, sans créer de seconde ligne en attente, prolonger la validité de sept jours ni modifier le rôle attribué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" alt="Renvoi en quatre étapes : adresse e-mail exacte en attente, invitation active, confirmation Invitation renvoyée et acceptation depuis le message le plus récent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Renvoyez une fois l’invitation active existante, conservez son rôle et son échéance, puis demandez au destinataire d’utiliser le dernier e-mail avec le compte correspondant. <a class="workflow-map-full" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Votre rôle doit disposer de **Inviter des membres** et l’envoi d’e-mails doit être configuré.
- Vérifiez le destinataire exact, l’auteur, le rôle et le délai restant sous **Invitations en attente**.
- Avant un nouvel envoi, demandez au destinataire de vérifier les indésirables, la quarantaine et les filtres.

## Étapes

1. Ouvrez **Équipe** et trouvez l’adresse e-mail exacte sous **Invitations en attente**.
2. Lisez le rôle et **Expire dans**. Une invitation acceptée, révoquée ou expirée ne peut être renvoyée.
3. Sélectionnez une fois **Renvoyer** sur cette ligne, sans créer d’autre invitation.
4. Attendez **Invitation renvoyée — L’e-mail d’invitation a été renvoyé à _adresse_.**
5. Vérifiez qu’il reste une seule ligne en attente, avec le rôle et l’échéance d’origine.
6. Demandez au destinataire d’utiliser le dernier message et de se connecter avec la même adresse e-mail avant d’accepter.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Page Équipe de dosya : invitations en attente, destinataire, rôle, Copier l’URL, Renvoyer et Révoquer." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Utilisez <strong>Renvoyer</strong> sur la ligne existante vérifiée. Créer une autre invitation est inutile et peut compliquer le contrôle des accès. <a href="/screenshots/workspace-pending-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Envoi et délais

Un délai de cinq minutes débute à l’envoi initial et à chaque renvoi réussi. Une nouvelle tentative trop tôt indique **This invite was just re-sent. Try again in … minute(s).** Le serveur ne met à jour `last_sent_at` qu’après l’envoi réussi de l’e-mail.

Le renvoi conserve l’URL et la date d’expiration. **Copier l’URL** expose cette URL au porteur et ne doit servir que via un canal direct de confiance.

## Résultat attendu

dosya indique **Invitation renvoyée**. Une seule entrée reste en attente et le destinataire peut ouvrir l’invitation inchangée liée à son adresse e-mail avant l’échéance d’origine.

## Dépannage

**This invite has expired. Send a new one.** Créez-en une nouvelle après avoir revérifié l’adresse et le rôle.

**The email could not be sent. Try again later.** L’e-mail n’a pas été envoyé et le début du délai n’a pas été repoussé. Attendez avant une seule nouvelle tentative contrôlée.

**Le destinataire voit une erreur d’adresse e-mail.** Il doit se connecter avec l’adresse invitée exacte. Renvoyer l’invitation ne change pas son destinataire.

## Guides connexes

- [Examiner les invitations en attente](/workspaces/workspace-pending-invites)
- [Corriger une invitation envoyée à la mauvaise adresse e-mail](/workspaces/workspace-invite-correct-email)
- [Créer et contrôler les liens d’invitation](/workspaces/invite-links)
