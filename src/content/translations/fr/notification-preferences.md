---
{
  "articleId": "hc-notification-preferences",
  "locale": "fr",
  "revision": 1,
  "title": "Définir vos préférences de notification",
  "summary": "Réglez les groupes et canaux de notification du compte, repérez les messages toujours envoyés et vérifiez que chaque réglage est enregistré pour tout le compte.",
  "category": "account",
  "articleSlug": "notification-preferences",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification des sources le 2026-10-14 dans apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts et apps/api/src/lib/notifications/query.ts. Vérification fondée sur le dépôt local. Aucune préférence en production n’a été modifiée et aucune notification n’a été envoyée.",
  "related": [
    "hc-email-notifications",
    "hc-contact-support"
  ],
  "keywords": [
    "paramètres de notification",
    "alertes",
    "notifications du compte",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "28b37716399e7179e9785f49dcef277857abc5876f0337a4f329685d3e0738ba"
}
---
Les paramètres de notification sont liés à votre compte dosya et couvrent tous ses espaces de travail. Aucun forfait payant ni rôle particulier n’est requis. Trois interrupteurs définissent les canaux de réception. Quatorze groupes d’événements déterminent quels événements pris en charge peuvent les utiliser.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" alt="Processus de notification du compte : canaux, interrupteurs des groupes d’événements et événement de test enregistré." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Réglez les modes de réception dans la ligne des canaux, puis affinez les alertes du compte avec les groupes d’événements en dessous. <a class="workflow-map-full" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Avant toute modification

Ouvrez `/profile/notifications` avec le compte à modifier. Attendez le chargement des groupes avant d’utiliser un interrupteur. La page n’a pas de bouton **Enregistrer** : chaque interrupteur enregistre immédiatement sa préférence pour le compte.

Sous **Canaux de notification**, les réglages ont les effets suivants :

- **Dans l’app** détermine si les notifications personnelles et annonces éligibles apparaissent dans le menu de la cloche et la boîte de réception des notifications.
- **E-mail** active ou désactive les e-mails pour tout le compte. Un e-mail obligatoire peut néanmoins être envoyé : le service d’envoi le considère comme toujours requis.
- **Notifications web** contrôle l’envoi aux navigateurs web enregistrés. Désactiver ce canal ne supprime pas l’abonnement push existant du navigateur.

Un événement doit aussi être autorisé par son entrée dans le catalogue et son groupe d’événements. **Toujours activé** indique que le groupe ne peut pas être désactivé. La note « Some messages in this group are always sent and cannot be switched off. » signifie que seuls les événements facultatifs suivent le réglage du groupe. Les règles des canaux s’appliquent aussi aux messages obligatoires dans l’application et aux notifications push. Les e-mails obligatoires font exception, comme indiqué.

## Étapes

1. Ouvrez **Profile > Notifications** et vérifiez l’identité du compte dans le profil.
2. Sous **Canaux de notification**, ne gardez activés que les canaux où vous souhaitez recevoir les événements éligibles.
3. Examinez les groupes. Désactivez ceux dont vous ne voulez pas recevoir les événements facultatifs.
4. Si **File activity** est activé, réglez séparément ses options **Uploads to your workspace** et **Daily activity summary**, désactivées par défaut.
5. Après chaque clic, attendez la fin de la requête. Si l’enregistrement réussit, l’interrupteur reste dans la position choisie.
6. Rechargez la page et vérifiez que le serveur renvoie les états choisis.
7. Créez un événement sans risque couvert par un groupe activé, par exemple un commentaire de test sur un fichier non sensible. Vérifiez uniquement les canaux pris en charge par cet événement.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Panneau d’identité du profil dosya pour vérifier à quel compte appartiennent les préférences de notification." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’identité du compte connecté avant de modifier les préférences qui s’appliquent à tous ses espaces de travail. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Si un interrupteur revient à sa position précédente

L’interface affiche le changement avant confirmation. Si le serveur refuse un réglage de groupe, l’interrupteur revient à sa position précédente et le message **Couldn’t save** s’affiche, avec l’erreur du serveur ou « Your notification preference could not be saved. ». Pour un canal, le titre reste le même, avec « Your channel preference could not be saved. ». Rétablissez la connexion, réessayez avec ce seul interrupteur, puis rechargez la page pour vérifier la valeur du serveur.

Ces paramètres ne suppriment ni l’historique de la boîte de réception ni l’autorisation du navigateur. Chaque choix est réversible sur cette même page.

## Résultat attendu

Après rechargement, **Profile > Notifications** affiche les états enregistrés des canaux et groupes. Un événement de test éligible n’atteint que les canaux autorisés et activés. La page signale toujours les messages obligatoires que le réglage du groupe ne peut pas désactiver.

## Guides associés

- [Gérez les notifications par e-mail](/account/email-notifications)
- [Activez les notifications push du navigateur](/account/notifications-enable-browser-push)
- [Contactez l’assistance](/troubleshooting/contact-support)
