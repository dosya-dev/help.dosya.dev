---
{
  "articleId": "hc-notifications-recover-browser-permission",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir les notifications du navigateur après un refus",
  "summary": "Rétablissez les notifications web de dosya après un refus : modifiez l’autorisation du site, réinscrivez le navigateur et vérifiez les deux réglages d’envoi sans risque.",
  "category": "account",
  "articleSlug": "notifications-recover-browser-permission",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du code source dans apps/web/src/lib/web-push.ts, apps/web/src/pages/profile/notifications.tsx et apps/api/src/pages/api/notifications/push/subscribe.ts. L’envoi en production n’a pas été testé.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifications rétablir autorisation navigateur",
    "Diagnostic de l’envoi des notifications",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb67d7cbed329742ea875b1d6c88b65edf359a9bf5542d1c1b1ab44732f7bc26"
}
---
Les notifications push web exigent trois conditions : un navigateur prenant en charge les agents de service et PushManager, l’autorisation du site dosya et l’activation du canal **Notifications web** de dosya. Un refus antérieur bloque la demande d’autorisation avant que dosya puisse créer un abonnement.

<figure class="help-screenshot"><a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp" alt="Étapes de réactivation : autorisation Notifications d’app.dosya.dev réglée sur Allow, puis confirmation Browser notifications enabled." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procédure vérifie l’autorisation **Notifications** du site, le canal **Notifications web**, le bouton **Activer les notifications du navigateur** et la confirmation d’activation. <a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans les paramètres du navigateur pour app.dosya.dev, passez **Notifications** de **Block** à **Autoriser**. Les libellés varient selon le navigateur. Modifiez l’autorisation du site, pas un réglage global pour tous les sites.
2. Rechargez dosya. Ouvrez **Profil → Notifications** et gardez **Notifications web** activé sous **Canaux de notification**.
3. Sélectionnez **Activer les notifications du navigateur**. Si l’inscription réussit, **Notifications du navigateur activées** s’affiche.
4. Si dosya affiche **Permission denied — Allow notifications in your browser settings**, revérifiez l’autorisation du site et rechargez. **Not supported — This browser can't receive web push** indique que les API requises manquent. Utilisez alors les e-mails ou les notifications dans l’application.
5. Déclenchez un événement sans risque que le catalogue des notifications prévoit d’envoyer par push. Gardez l’onglet et les paramètres de notification du système d’exploitation accessibles pendant le test.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Menu Profile de dosya et rubrique Notifications, à ouvrir après modification de l’autorisation du site dans le navigateur." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Une fois connecté, ouvrez **Profil → Notifications**, puis réinscrivez le navigateur après avoir rechargé le site. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

Modifier le canal dosya ne lève pas un refus du navigateur. Inversement, autoriser le site n’active pas un canal dosya désactivé. La réactivation crée ou actualise l’abonnement push du navigateur pour le compte connecté. Un point de terminaison déjà associé à un autre compte est refusé.

## Résultat attendu

L’autorisation du site indique **Autoriser**, **Notifications web** reste activé et **Activer les notifications du navigateur** aboutit sans erreur. Un événement ultérieur prévu pour le push peut atteindre ce navigateur. La réception n’est pas garantie. Si le système d’exploitation masque la bannière, vérifiez la présence du même événement dans la boîte de réception des notifications de dosya.

## Guides associés

- [Définir les préférences de notification](/account/notification-preferences)
- [Résoudre les problèmes de notifications](/troubleshooting/notifications)
