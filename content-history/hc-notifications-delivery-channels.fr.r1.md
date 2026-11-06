---
{
  "articleId": "hc-notifications-delivery-channels",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir les canaux de notification",
  "summary": "Réglez séparément les notifications dans l’application, par e-mail et push. Distinguez les réglages du compte de ceux de l’appareil et évitez de désactiver tous les canaux.",
  "category": "account",
  "articleSlug": "notifications-delivery-channels",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du code source le 2026-10-14 à l’aide de apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/groups.ts, apps/mobile/src/notifications/push.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts et de tests des conditions d’envoi. L’envoi en production n’a pas été testé.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "canaux de notification",
    "paramètres d’envoi des notifications",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "c349c355d196b572c4d862da583ed06119bbf9e2fa0c200b09f81c2faf3bbda7"
}
---
dosya propose trois canaux de notification pour le compte : **Dans l’app**, **E-mail** et **Notifications push** sur mobile (**Notifications web** sur le web). Chaque canal dispose d’un interrupteur général distinct.

<figure class="help-screenshot"><a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp" alt="Schéma des notifications dans l’application, par e-mail, push sur mobile et navigateur, avec leurs autorisations distinctes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Réglez d’abord les canaux du compte, puis accordez l’autorisation des notifications push sur l’appareil ou le navigateur. <a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez les paramètres des notifications et attendez le chargement des valeurs du serveur.
2. Utilisez **Dans l’app** pour régler la visibilité dans la boîte de réception des notifications. L’écran mobile affiche cet avertissement : **Si le canal Dans l’application est désactivé, rien n’est envoyé, même par e-mail ou notification push.** Le code source est moins restrictif : les e-mails et les notifications push sont traités séparément et restent possibles si leurs interrupteurs sont activés et si leur groupe les autorise.
3. Réglez **E-mail** pour les e-mails envoyés à l’adresse du compte. Les e-mails obligatoires peuvent ignorer ce réglage.
4. Réglez **Notifications push** sur mobile. Ce réglage du compte détermine l’envoi. Son activation enregistre aussi cet appareil après autorisation du système. Sur le web, utilisez **Notifications web** et **Activer les notifications du navigateur** pour l’abonnement de ce navigateur.
5. Rechargez la page ou actualisez l’écran et vérifiez que les interrupteurs conservent les valeurs du serveur avant de tester un événement.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profil dosya avec les préférences de notification dans l’application, par e-mail et push." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les interrupteurs généraux des canaux sont des paramètres du compte, même si l’autorisation des notifications push est propre à un appareil ou à un navigateur. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

En l’absence de choix enregistré, les canaux sont activés par défaut. Les groupes d’événements fixent ensuite les valeurs par canal : tous sont activés dans l’application, mais seuls certains le sont par e-mail ou push. Un choix de groupe enregistré remplace ces valeurs, sauf pour les entrées obligatoires et les deux options liées aux fichiers qui exigent un accord explicite.

Les paramètres push ne remplacent pas l’autorisation du système ou du navigateur. Désactivez le push mobile pour tenter de désinscrire cet appareil, sans garantie. Un autre appareil inscrit peut encore recevoir les notifications push du compte si le canal est réactivé.

## Résultat attendu

Les nouvelles notifications facultatives utilisent uniquement les canaux activés et autorisés par leur groupe d’événements. La boîte de réception, les e-mails et les alertes sur l’appareil ou dans le navigateur peuvent différer, sans doublons ni perte de fichiers dans le cloud.

## Dépannage

**La boîte de réception ne reçoit plus rien, mais les e-mails ou les notifications push continuent.** Le serveur fonctionne ainsi, malgré l’avertissement mobile. Réactivez **Dans l’app** pour réafficher les notifications admissibles.

**Autorisation refusée.** Sur le web : **Autorisation refusée** et **Autorisez les notifications dans les paramètres de votre navigateur**. Navigateur incompatible : **Non pris en charge** et **Ce navigateur ne prend pas en charge les notifications web**.

**Le push mobile est activé, mais reste silencieux.** Vérifiez l’autorisation du système et l’inscription sur un appareil physique. Le seul réglage du canal du compte ne crée pas de jeton de plateforme.

## Guides associés

- [Choisir les canaux de notification du compte](/account/notification-preferences)
- [Consulter les notifications de sécurité](/account/security-notifications)
