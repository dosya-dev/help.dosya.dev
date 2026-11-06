---
{
  "articleId": "hc-notifications-open-correct-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir une notification dans le bon espace de travail",
  "summary": "Avec plusieurs espaces de travail, ouvrez les notifications sans risque et vérifiez l’espace actif. Adaptez-vous si votre appartenance ou la visibilité d’une ressource a changé.",
  "category": "account",
  "articleSlug": "notifications-open-correct-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-14 sur la base de apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/workspaceStore.ts, apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/api/src/lib/notifications/query.ts et des tests de changement d’espace de travail. Aucune ressource de production n’a été ouverte.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifications ouvrir bon espace de travail",
    "Diagnostics de remise des notifications",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "16aec278f836ce00da611c570bb7df492def43999a4629fad2bf58f85f2a8891"
}
---
L’historique des notifications est rattaché au compte, tandis que fichiers, équipes, partages et autorisations appartiennent à des espaces de travail. Vérifiez le contexte si des noms se répètent.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp" alt="Processus d’ouverture d’une ressource via une notification : identité du compte, espace de travail actif, appartenance et chemin d’accès mobile pris en charge." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les notifications à l’échelle du compte nécessitent malgré tout le bon contexte d’espace de travail avant qu’une ressource puisse s’ouvrir. <a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez l’adresse e-mail du compte dans les **Settings** ou le **Profile** avant d’ouvrir la notification.
2. Lisez le titre et le corps pour trouver le nom d’un espace de travail ou d’une ressource. La boîte de réception n’est pas filtrée selon l’espace de travail affiché dans l’en-tête.
3. Touchez le nom de l’espace de travail et choisissez l’entrée attendue sous **Espaces de travail**. Le téléphone affiche **Changement d’espace de travail…** pendant deux secondes, durant l’actualisation des requêtes.
4. Revenez à la notification et utilisez l’action prise en charge ou ouvrez sa destination.
5. Vérifiez que le fichier, l’équipe ou le partage appartient à l’espace de travail sélectionné avant de modifier ou de télécharger une ressource, ou de masquer un avertissement la concernant.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identité du profil dosya pour associer une notification du compte à votre appartenance à un espace de travail." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez que le compte et l’espace de travail correspondent à la ressource associée avant d’agir sur celle-ci. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le routage mobile associe `/files/:id` à l’écran du fichier et prend en charge Files, Shares, Teams, Workspaces, Profile, Notifications et la racine de Vault. La route elle-même n’accorde aucun accès. Les API de destination vérifient l’appartenance actuelle, le confinement dans le dossier, les verrouillages, les règles applicables aux éléments masqués et les autorisations liées au rôle.

Choisir le même espace de travail ne déclenche aucune action et n’affiche aucun écran de transition. Sans espace actif enregistré, l’application affiche et conserve le premier espace de travail renvoyé dont vous êtes membre. Ce choix peut être erroné pour une notification d’un autre espace : vérifiez le nom.

## Résultat attendu

La ressource s’ouvre avec le compte et l’espace de travail prévus, ou l’accès est refusé sans exposer le contenu d’un espace de travail auquel vous ne pouvez pas accéder.

## Dépannage

**La notification ouvre une liste de fichiers différente.** Vérifiez l’en-tête de l’espace de travail. Les notifications du compte peuvent concerner un autre espace de travail que celui sélectionné.

**L’espace de travail est absent.** Votre appartenance a peut-être pris fin ou le compte est peut-être incorrect. Consultez **Mes espaces de travail** avant de demander une nouvelle invitation.

**La destination s’ouvre, mais l’élément est indisponible.** Il a peut-être été déplacé, mis à la corbeille, masqué, verrouillé ou purgé après la notification. Demandez à un propriétaire actuel de l’espace de travail de vérifier son état.

## Guides associés

- [Vérifier les paramètres des notifications entre espaces de travail](/account/notification-preferences)
- [Résoudre un conflit d’espace de travail dans les notifications](/troubleshooting/notifications)
