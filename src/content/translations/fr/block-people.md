---
{
  "articleId": "hc-block-people",
  "locale": "fr",
  "revision": 1,
  "title": "Bloquer ou débloquer une personne",
  "summary": "Ne voyez plus les commentaires, liens partagés et invitations à un espace de travail d’une personne dans dosya, et annulez le blocage plus tard depuis Personnes bloquées.",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/api/migrations/0542_user_blocks.sql, apps/api/src/lib/blocks.ts, apps/api/src/pages/api/me/blocks.ts, apps/api/src/pages/api/me/blocks/[id].ts, apps/api/src/lib/notifications/notify-event.ts, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/shares/with-me.ts, apps/api/src/pages/api/comments/index.ts, apps/mobile/src/moderation/useBlockPerson.tsx, apps/mobile/app/{blocked-people,comments,notifications}.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx, apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx, apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx et les catalogues en.json mobile et bureau. L’application web n’a ni action Bloquer ni page Personnes bloquées. Non testé en production.",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "bloquer quelqu’un",
    "bloquer une personne",
    "débloquer",
    "personnes bloquées",
    "bloquer l’expéditeur",
    "ne plus recevoir d’invitations",
    "masquer les commentaires d’une personne",
    "bloquer une invitation à un espace de travail"
  ],
  "sourceRevision": 1,
  "sourceHash": "6b5a3bddce45a52ee5a9c8a9b5a381ab249d4da97f93eeed20d973fba5c2dc92"
}
---
Bloquer une personne l’empêche de vous atteindre dans dosya. Vous ne voyez plus ses commentaires, les liens qu’elle partage avec vous ni ses invitations à un espace de travail, et vous ne recevez plus aucune notification ni aucun e-mail déclenché par ses actions. Elle n’en est pas informée. Vous pouvez bloquer et débloquer dans l’application mobile dosya et dans l’application de bureau.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="Quatre volets : l’option Bloquer sur un commentaire, la boîte de dialogue de confirmation, la liste Personnes bloquées et le bouton Débloquer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un blocage est unilatéral et discret. C’est dans la liste Personnes bloquées que vous pouvez l’annuler. <a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Où trouver Bloquer

- **Sur un commentaire :** dans l’application mobile, touchez **Autres actions** à côté du commentaire d’une autre personne et choisissez **Bloquer** suivi de son nom. Dans l’application de bureau, utilisez l’icône de blocage à côté de son commentaire, dans le panneau de détails du fichier.
- **Sur un lien partagé :** choisissez **Bloquer l’expéditeur** dans le menu du lien, sous **Partagés avec moi** (téléphone), ou utilisez l’icône de l’onglet **Partagés avec moi** de la page **Partagés** (bureau).
- **Sur une invitation à un espace de travail :** sélectionnez **Bloquer cette personne** sur l’invitation, dans vos notifications.

## Ce que change un blocage

- Ses commentaires disparaissent pour vous des fils de discussion des fichiers, avec les réponses qui les suivent.
- Les liens qu’elle a partagés avec vous quittent votre liste des éléments partagés avec vous.
- Ses invitations à un espace de travail ne vous parviennent plus. De son côté, l’invitation apparaît toujours comme envoyée.
- Les notifications et e-mails déclenchés par ses actions, comme des importations ou des partages, ne vous sont pas envoyés.

Un blocage ne retire personne d’un espace de travail dont vous êtes tous deux membres, et ses fichiers restent visibles dans Fichiers. Pour la faire retirer, adressez-vous au propriétaire ou à un administrateur de l’espace de travail. Pour signaler un contenu nuisible, [signalez-le](/account/report-content) également.

## Étapes

1. Ouvrez le commentaire, le lien partagé ou l’invitation de la personne à bloquer.
2. Choisissez **Bloquer** suivi de son nom, **Bloquer l’expéditeur** ou **Bloquer cette personne**.
3. Lisez la boîte de dialogue **Vous confirmez ?**, qui explique que vous ne verrez plus ses commentaires, partages ni invitations, puis sélectionnez **Bloquer**.
4. Pour annuler le blocage sur votre téléphone, ouvrez **Paramètres** et sélectionnez **Personnes bloquées** sous **Préférences**. Dans l’application de bureau, sélectionnez votre nom en bas de la barre latérale et ouvrez l’onglet **Personnes bloquées**.
5. Sélectionnez **Débloquer** à côté de la personne, puis confirmez avec **Débloquer** dans la boîte de dialogue.
6. Vérifiez que le message **Débloqué** apparaît et que la personne a quitté la liste.

## Résultat attendu

Après un blocage, l’application affiche **Bloqué** et les commentaires ou liens de la personne disparaissent de l’écran ouvert. Après un déblocage, ses commentaires, partages et invitations réapparaissent. Quand personne n’est bloqué, la liste indique **Aucune personne bloquée** sur le téléphone ou **Vous n’avez bloqué personne.** dans l’application de bureau.

## Guides associés

- [Signaler un fichier, un commentaire ou un lien partagé](/account/report-content)
- [Inviter des personnes dans un espace de travail](/workspaces/invite-team)
- [Ouvrir le fil de commentaires d’un fichier](/files/comments-open-file-thread)
