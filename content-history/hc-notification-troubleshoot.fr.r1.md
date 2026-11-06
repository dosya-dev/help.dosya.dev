---
{
  "articleId": "hc-notification-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Diagnostiquer les notifications dosya manquantes",
  "summary": "Suivez une alerte manquante : éligibilité de l’événement, paramètres de groupe et de canal, autorisation du navigateur, livraison e-mail et boîte de réception intégrée.",
  "category": "troubleshooting",
  "articleSlug": "notifications",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné le 2026-10-14 dans apps/web/src/pages/profile/notifications.tsx ; apps/web/src/lib/web-push.ts ; apps/web/src/pages/notifications.tsx ; apps/api/src/pages/api/me/notifications.ts ; apps/api/src/pages/api/notifications/index.ts ; apps/api/src/lib/notifications/groups.ts ; apps/api/src/lib/notifications/group-info.ts ; apps/api/src/lib/notifications/logic.ts ; apps/api/src/lib/notifications/query.ts. Aucun e-mail ni aucune notification push envoyés en conditions réelles. Preuves locales uniquement ; aucune requête en production.",
  "related": [
    "hc-notification-preferences",
    "hc-email-notifications",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "notification dosya manquante",
    "notifications web en panne",
    "alerte e-mail non reçue",
    "boîte de réception des notifications vide"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d18c3dac643b26cb2618d6b441c5843c23fdb16a92556810f09e5381872225"
}
---
Une notification peut manquer à quatre étapes : événement non créé pour votre compte, groupe désactivé, canal coupé ou message bloqué par le navigateur ou fournisseur e-mail. Diagnostiquez un événement attendu et un canal à la fois pour qu’un second réglage ne masque pas la cause initiale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notifications-workflow-map-2026-10-14.webp" alt="Diagnostic d’une alerte : confirmer l’événement, vérifier groupe et canal, consulter la boîte de réception, puis tester navigateur ou e-mail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez l’alerte de la règle d’événement au canal choisi : son absence de la boîte de réception n’a pas la même cause que sa présence sans e-mail ni notification push. <a class="workflow-map-full" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Notez événement, espace de travail, heure approximative et canal prévu. Vérifiez que vous êtes dans le compte destinataire. Les notifications de l’espace suivent les règles de destinataires de l’événement : observer une action ne rend pas chaque membre destinataire.

Ouvrez **Notifications** dans l’application et cherchez autour de l’heure concernée. La première page contient jusqu’à 30 éléments ; **En charger plus** ajoute les pages anciennes, avec un maximum serveur de 50 par requête. Si l’élément est présent, dosya l’a créé : reste un problème d’e-mail ou de push. Sinon, vérifiez les paramètres de groupe et de canal intégré avant les autorisations du navigateur.

## Vérifiez les réglages dosya enregistrés

1. Ouvrez **Profil → Notifications**.
2. Sous **Canaux de notification**, vérifiez l’interrupteur principal requis : **Dans l’app**, **E-mail** ou **Notifications web**.
3. Trouvez le groupe, par exemple **Security and sign-in**, **File activity**, **Sync and backup** ou **Integrations and API**. Activez seulement celui que vous testez.
4. Vérifiez séparément les sous-options. **Uploads to your workspace** et **Daily activity summary** sont désactivées par défaut, même si **File activity** est activé.
5. Quittez la page, rouvrez **Profil → Notifications** et vérifiez que la valeur est conservée.

La valeur de chaque interrupteur est enregistrée immédiatement. Une écriture refusée rétablit sa valeur précédente et affiche **Impossible d’enregistrer** avec **Impossible d’enregistrer votre préférence de notification.** ou **Impossible d’enregistrer votre choix de canal de notification.** Rétablissez la connexion, modifiez seulement cet interrupteur et rouvrez la page. Cliquer à répétition ne rend pas persistante une préférence non enregistrée.

Certains groupes affichent **Toujours activé** ou **Some messages in this group are always sent and cannot be switched off.** Les messages obligatoires ignorent la préférence de groupe. Les e-mails obligatoires ignorent aussi le canal E-mail ; les messages intégrés et push obligatoires respectent leur canal. Ne testez pas la livraison avec un message de sécurité.

## Notifications web manquantes

Le push web exige un événement compatible, une préférence effective active, l’option **Notifications web** activée, l’autorisation de notifications du navigateur et un abonnement push enregistré dans ce navigateur.

Choisissez **Activer les notifications du navigateur**. La réussite attendue est **Notifications du navigateur activées**. Suivez le résultat affiché :

- **Autorisation refusée — Autorisez les notifications dans les paramètres de votre navigateur** indique une autorisation du site bloquée. Autorisez les notifications pour l’origine de l’application dosya dans les paramètres du navigateur, rechargez dosya et recliquez.
- **Non pris en charge — Ce navigateur ne prend pas en charge les notifications web** indique l’absence de prise en charge des service workers ou de PushManager requise par dosya dans ce contexte. Testez un profil compatible hors navigation privée.
- L’enregistrement vaut pour ce profil de navigateur. Un autre navigateur ou appareil nécessite sa propre autorisation et son abonnement.

Le mode concentration ou les règles du système peuvent masquer une bannière push après acceptation par le navigateur. Vérifiez d’abord son autorisation, puis la liste de notifications et les paramètres de concentration du système.

## E-mail manquant

Vérifiez l’adresse e-mail du compte sous **Profil → Identité** et la boîte consultée. Cherchez heure de l’événement et expéditeur dosya dans tous les messages, indésirables, quarantaine et filtres de l’organisation. Redirection et passerelles d’entreprise peuvent retarder ou refuser un message après envoi par dosya.

Si l’événement figure dans la boîte intégrée sans e-mail reçu, ne recréez pas l’action à répétition. Gardez heure et titre. Pour un e-mail facultatif, revérifiez groupe et canal **E-mail**. Pour un e-mail obligatoire, les préférences n’expliquent pas l’absence : vérifiez adresse de destination et filtrage.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Page Profil → Identité dosya pour vérifier l’adresse e-mail du compte destinataire des notifications." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confirmez l’identité connectée avant de chercher dans une autre boîte ou de modifier les notifications du compte. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Utilisez un événement sans risque du même type lorsqu’il se présente naturellement. Notez l’heure, puis vérifiez sa présence uniquement dans les canaux activés pour cet événement. Rouvrez les préférences après le test pour distinguer un état visuel temporaire d’un réglage confirmé par le serveur.

Si l’alerte manque encore, ouvrez une demande d’assistance privée avec événement, espace de travail, e-mail, heure locale et fuseau, canal attendu, version navigateur/application et présence ou non dans la boîte intégrée. Excluez mots de passe, codes à deux facteurs, clés API, liens privés et contenu confidentiel des fichiers.

## Guides associés

- [Régler les préférences de notification](/account/notification-preferences)
- [Gérer les notifications par e-mail](/account/email-notifications)
- [Gérer les autorisations mobiles](/account/mobile-permissions)
