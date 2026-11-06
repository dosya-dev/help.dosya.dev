---
{
  "articleId": "hc-workspace-member-verify-accepted",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un membre ayant rejoint l’espace de travail",
  "summary": "Confirmez qu’une invitation est devenue une adhésion active à l’espace de travail, vérifiez le rôle et le périmètre de dossiers, puis testez l’accès dans la session du destinataire.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-accepted",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/teams.tsx, apps/api/src/pages/api/invite/[token].ts, apps/api/src/pages/api/team.ts, apps/api/src/lib/notifications/catalog.ts et packages/test-harness/tests/team.int.test.ts. Aucun compte de production n’a rejoint un espace de travail.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "vérifier un membre ayant rejoint l’espace de travail",
    "cycle de vie des membres d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "bb6b2c246fd0b3f4aa13369abdedbf0d8e2e959f5c064c5df324a5f799545747"
}
---
Seul le compte connecté dont l’adresse e-mail correspond à l’invitation peut l’accepter. Le serveur crée l’adhésion et marque l’invitation comme acceptée en une seule opération, puis redirige vers le tableau de bord.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" alt="Vérification d’un nouveau membre en quatre étapes : totaux avant acceptation, retrait de la ligne en attente, ligne du membre complète et tests des accès autorisés et exclus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirmez l’acceptation dans Équipe et dans la session du destinataire. La seule disparition d’une ligne en attente ne prouve pas les autorisations effectives. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Demandez au destinataire l’adresse e-mail du compte utilisé, sans demander ses identifiants.
- Notez l’espace de travail, le rôle et la limite de dossier prévus.
- Pour consulter Équipe, il faut **Accéder à l’équipe** et **Voir les membres de l’équipe**.

## Étapes

1. Ouvrez **Équipe** dans l’espace de travail de l’invitation. Notez les nombres actuels de **Membres** et **Invitations en attente**.
2. Demandez au destinataire de se connecter avec l’adresse e-mail invitée exacte, d’ouvrir l’invitation et de sélectionner la commande d’acceptation.
3. Rechargez Équipe et vérifiez que l’adresse e-mail a disparu de **Invitations en attente**.
4. Trouvez la personne sous **Membres**. Vérifiez son nom, son adresse e-mail, son rôle et **Tout l’espace de travail** ou le libellé du dossier.
5. Ouvrez le profil du membre et examinez **Arrivée** et **Dernière activité**. **Pas encore d’activité** est normal avant sa première action enregistrée.
6. Dans sa session, testez une action prévue et une action exclue après avoir rechargé le client.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Illustration de la vérification d’un nouveau membre : vue Équipe de l’espace de travail dosya avec membres, rôles et états des invitations." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Illustration de la vérification d’un nouveau membre : vue Équipe de l’espace de travail dosya avec membres, rôles et états des invitations. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Ce que change l’acceptation

Une acceptation valide crée une adhésion, marque l’invitation comme acceptée, enregistre `member_joined` et redirige vers `/dashboard`. Propriétaires et admins reçoivent un avis d’adhésion indiquant la personne, l’espace de travail, le rôle et un résumé des droits.

Une politique de domaine ou un plafond de membres peut refuser l’adhésion sans consommer l’invitation. Si la personne est déjà membre de l’espace de travail, dosya marque l’invitation comme acceptée et redirige sans créer d’adhésion en doublon.

## Résultat attendu

Équipe affiche un membre actif avec le rôle et le périmètre prévus. La ligne en attente a disparu et les tests autorisés et refusés du destinataire correspondent à cette configuration effective.

## Dépannage

**This invite was sent to … You’re logged in as ….** Déconnectez-vous et utilisez le compte destinataire. L’invitation ne peut être réattribuée.

**This invite has expired, been revoked, or already been accepted.** Demandez à l’auteur d’une invitation de consulter Équipe avant d’en émettre une nouvelle.

**La ligne apparaît, mais l’accès reste ancien.** Attendez environ 60 secondes, rechargez et retestez avant de changer le rôle.

## Guides connexes

- [Inviter un membre dans l’équipe](/workspaces/invite-team)
- [Retirer un membre](/workspaces/member-removal)
