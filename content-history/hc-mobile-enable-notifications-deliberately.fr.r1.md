---
{
  "articleId": "hc-mobile-enable-notifications-deliberately",
  "locale": "fr",
  "revision": 1,
  "title": "Activez les notifications mobiles en connaissance de cause",
  "summary": "Activez les notifications push pour le compte et l’appareil physique voulus, alignez les paramètres de dosya et du système, puis testez la réception sans modifier les autres canaux.",
  "category": "account",
  "articleSlug": "mobile-enable-notifications-deliberately",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources le 2026-10-14 avec apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx et des tests de notifications push. Aucune demande d’autorisation système ni notification push en production n’a été déclenchée.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobile activer notifications en connaissance de cause",
    "Configuration mobile et détails des autorisations",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "31753e553f3c0853ec8c3ea2d22829b356ec3c8f7604abb5a00b4de051eb6ef1"
}
---
Les notifications mobiles nécessitent deux choix indépendants : le canal **Notifications push** de dosya pour le compte et l’autorisation de notification d’iOS ou d’Android pour cette installation de l’application.

<figure class="help-screenshot"><a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp" alt="Configuration des notifications mobiles : canal du compte, autorisation système et test contrôlé de réception." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les notifications push n’aboutissent que si les préférences du compte, l’enregistrement de l’appareil et les règles d’alerte du système concordent. <a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Paramètres**, vérifiez l’adresse e-mail du compte, puis choisissez **Notifications** sous **Préférences**.
2. Attendez le chargement de **Paramètres de notification**. Sous **Canaux**, notez l’avertissement actuel : **Si le canal Dans l’application est désactivé, rien n’est envoyé, même par e-mail ou notification push.** En réalité, le serveur évalue séparément les canaux e-mail et push. Cet interrupteur masque les lignes de la boîte de réception et désactive uniquement le canal dans l’application.
3. Activez **Notifications push**. dosya enregistre d’abord le canal du compte, puis demande l’autorisation système et associe le jeton Expo de cet appareil physique au compte actuel.
4. Dans la demande système, autorisez les notifications. Réglez les bannières, le son, l’écran verrouillé ou les modes de concentration dans les paramètres système. dosya ne peut pas passer outre.
5. Sous **Types de notification**, ne gardez que les groupes d’événements souhaités. Si possible, utilisez un événement sans conséquence provenant d’un autre membre de test, puis surveillez la cloche et l’alerte sur l’appareil.

Ce réglage ne dépend ni du forfait ni du rôle dans l’espace de travail. Il s’applique à tout le compte, mais l’accès au fichier ou à la page d’équipe liés à une notification exige toujours d’être membre de l’espace de travail. Les simulateurs ne reçoivent pas de notifications push et renvoient **Push : appareil physique requis.** Une version sans ID de projet EAS renvoie **Push non configuré pour ce build (pas d’ID de projet EAS).**

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilité de dosya sur mobile, autorisation des notifications push et enregistrement de l’appareil." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La réception de notifications push distantes sur mobile exige une installation prise en charge sur un appareil physique. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Quand dosya est au premier plan, le serveur demande au système une bannière et une entrée dans la liste des notifications, avec son, sans badge d’application. Android utilise le canal **Notifications** dont le niveau d’importance est élevé. Les modes de concentration, paramètres audio par application, restrictions de batterie ou refus d’autorisation système peuvent empêcher cet affichage.

## Résultat attendu

Après rechargement des paramètres, le canal push reste activé et l’appareil physique est associé au compte actuel. Un événement admissible peut apparaître à la fois dans la boîte de réception et sous forme de notification système.

## Dépannage

**L’application indique « Enable notifications for dosya.dev in Settings. »** La préférence du compte peut déjà être enregistrée, malgré le refus de l’autorisation système. Dans les paramètres de l’appareil, autorisez les notifications de dosya. Revenez dans l’application, désactivez puis réactivez **Notifications push** pour réenregistrer l’appareil.

**Aucune demande ne s’affiche.** Elle est propre à chaque installation. Si le système interdit de la renouveler, modifiez l’autorisation dans les paramètres de l’appareil. À la connexion, l’enregistrement automatique ne demande cette autorisation qu’une fois, sans interruptions répétées.

**Un autre compte reçoit les notifications push de ce téléphone.** La connexion réassocie le jeton existant au compte actuel. Une déconnexion explicite tente de le désinscrire avant d’effacer les jetons. Si les notifications sont mal acheminées, déconnectez-vous, reconnectez-vous et vérifiez la fiche du compte.

## Guides associés

- [Choisir une distribution de l’application prise en charge](/account/mobile-install)
- [Gérer l’autorisation de notification du téléphone](/account/mobile-permissions)
