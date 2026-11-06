---
{
  "articleId": "hc-notifications-enable-browser-push",
  "locale": "fr",
  "revision": 1,
  "title": "Activer les notifications push du navigateur",
  "summary": "Autorisez les notifications dans le navigateur, enregistrez un abonnement push web sécurisé, réglez les paramètres des canaux de dosya et diagnostiquez les refus ou incompatibilités.",
  "category": "account",
  "articleSlug": "notifications-enable-browser-push",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié le 2026-10-14 à partir de apps/web/src/pages/profile/notifications.tsx, apps/web/src/lib/web-push.ts, apps/web/public/sw.js, apps/api/src/pages/api/notifications/push/subscribe.ts, apps/api/src/lib/notifications/push.ts et apps/api/src/lib/notifications/logic.ts. Aucune autorisation du navigateur n’a été demandée. Aucun abonnement push n’a été créé en production et aucune notification push n’a été envoyée en production.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "notifications activer push navigateur",
    "paramètres d’envoi des notifications",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "10d114bf7b91ece70fa4aee9f0aca4787bc9cea11f977077a8c3d4a3b5616030"
}
---
Le push web exige deux accords distincts : le navigateur doit autoriser les notifications et dosya doit enregistrer l’abonnement pour le compte connecté. L’envoi exige ensuite que le réglage général **Notifications web** soit activé, qu’un groupe d’événements soit admissible et que l’entrée du catalogue prenne en charge le push.

<figure class="help-screenshot"><a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp" alt="Configuration du push web : prise en charge, autorisation, enregistrement de l’abonnement dans dosya et envoi des notifications d’événements." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’autorisation seule ne suffit pas. L’enregistrement doit aussi rester actif et les conditions d’envoi de dosya doivent être réunies. <a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Prérequis

Connectez-vous à l’application web dans un navigateur prenant en charge les agents de service et **PushManager**. En fonctionnement normal, les agents de service exigent un contexte sécurisé. Le forfait du compte et le rôle dans l’espace de travail n’influent pas sur l’enregistrement.

Si le navigateur bloque déjà les notifications de dosya, sa demande d’autorisation peut ne plus s’afficher. Modifiez d’abord l’autorisation du site dans les paramètres du navigateur, puis revenez à l’application web.

## Étapes

1. Ouvrez **Profile > Notifications** dans le navigateur souhaité, avec le compte qui doit recevoir les alertes.
2. Sous **Canaux de notification**, activez **Notifications web**. Ce réglage commande l’envoi, mais ne crée pas d’abonnement dans le navigateur.
3. Sélectionnez **Activer les notifications du navigateur**.
4. Dans la demande du navigateur, choisissez **Autoriser**.
5. Attendez que dosya obtienne sa clé d’application, crée un abonnement push visible par l’utilisateur et enregistre le point de terminaison pour votre compte.
6. Vérifiez que le message **Notifications du navigateur activées** s’affiche.
7. Gardez le groupe d’événements requis activé et déclenchez un événement sans conséquence dont l’entrée du catalogue prend en charge le push.

L’enregistrement conserve le point de terminaison, les clés de chiffrement et les 80 premiers caractères au plus de l’agent utilisateur comme nom d’appareil. Réenregistrer ce point de terminaison pour le même compte actualise ses clés et annule une révocation antérieure. Un point de terminaison déjà associé à un autre compte est refusé, et non réattribué.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identité du compte dosya pour vérifier que le point de terminaison push du navigateur est enregistré pour le bon utilisateur." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les points de terminaison push sont propres à chaque utilisateur. Utilisez l’action « se déconnecter » pour quitter tout compte non souhaité avant d’accorder l’autorisation. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Problèmes d’autorisation et d’envoi

- **Autorisation refusée** avec « Autorisez les notifications dans les paramètres de votre navigateur » indique que le résultat de l’autorisation n’était pas `granted`.
- **Non pris en charge** avec « Ce navigateur ne peut pas recevoir de notifications push web » indique que le navigateur ne prend pas en charge les agents de service ou PushManager.
- Sans clé publique push, le serveur renvoie **Push not configured**. L’enregistrement peut échouer si des champs manquent, si l’hôte du point de terminaison est incompatible ou si ce point est lié à un autre compte.

dosya envoie les messages push web avec une durée de vie de 60 secondes. La réception n’est pas garantie. L’application peut être fermée, mais un service push ou un appareil hors ligne peut ne pas recevoir le message à temps. Une réponse 404 ou 410 du fournisseur push révoque automatiquement l’abonnement enregistré. Une nouvelle activation crée ou actualise alors l’enregistrement actif.

Lorsque vous sélectionnez une notification du système, elle se ferme, active la première fenêtre dosya existante et ouvre le chemin de l’événement, ou ouvre une nouvelle fenêtre. Si aucun chemin n’est fourni, la destination est `/notifications`.

Désactiver **Notifications web** arrête les envois admissibles sans révoquer l’autorisation du navigateur ni désabonner le point de terminaison. Pour retirer l’autorisation du site, utilisez les paramètres du navigateur. Vous pouvez ensuite l’accorder à nouveau.

## Résultat attendu

Le navigateur autorise les notifications, dosya confirme l’enregistrement et un événement contrôlé répondant aux conditions d’envoi push génère une notification système pour ce compte. La sélectionner ouvre la destination enregistrée ou, à défaut, la boîte de réception des notifications.

## Guides associés

- [Définir les préférences de notification](/account/notification-preferences)
- [Choisir les notifications par groupe d’événements](/account/notifications-event-groups)
- [Consulter les notifications de sécurité](/account/security-notifications)
