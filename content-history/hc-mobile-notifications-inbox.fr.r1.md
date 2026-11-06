---
{
  "articleId": "hc-mobile-notifications-inbox",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir la boîte de réception des notifications sur mobile",
  "summary": "Lisez et gérez la boîte de réception des notifications du compte sur mobile : pages de 30 éléments, état de lecture, masquage, destinations et reprise après une déconnexion.",
  "category": "account",
  "articleSlug": "mobile-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 à partir de apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/api.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/NotificationBell.tsx, apps/api/src/pages/api/notifications/index.ts et des tests de requêtes de notifications. Les données de la boîte de réception en production n’ont pas été consultées.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "boîte de réception des notifications mobiles",
    "activité et notifications sur mobile",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa2e5ae6e77cdb4306b835a064390c0f7fd0eba11d507f1e20b19f9bda60979b"
}
---
La boîte de réception mobile réunit notifications personnelles et annonces de compte actives, des plus récentes aux plus anciennes. Elle couvre tout le compte : changer d’espace de travail ne filtre pas la liste.

<figure class="help-screenshot"><a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp" alt="Boîte de réception mobile : badges de notifications non lues, rubriques Today et Earlier, pages de 30 éléments, lecture et masquage." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La boîte de réception réunit les notifications du compte actuel, des plus récentes aux plus anciennes. <a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Touchez la cloche près de la recherche de l’espace de travail. Son badge indique le nombre exact de notifications non lues jusqu’à 99, puis **99+**. Le récapitulatif s’actualise quand l’application redevient active et reste considéré comme à jour pendant **30 secondes**.
2. Dans **Notifications**, lisez les éléments sous **Aujourd’hui** et **Plus tôt**, regroupés en fonction de minuit dans le fuseau horaire de l’appareil. Le temps écoulé s’affiche en minutes, heures ou jours, ou avec la mention « à l’instant ».
3. Touchez un élément pour le marquer comme lu et ouvrir une destination prise en charge. Le point coloré indique un élément non lu.
4. Touchez son bouton de fermeture pour le masquer pour ce compte, sans modifier la ressource citée dans le message.
5. S’il reste des éléments non lus, choisissez **Marquer tout comme lu** dans l’en-tête. Leur état de lecture change, mais ils restent dans la liste.
6. Faites défiler vers le bas pour charger automatiquement les pages plus anciennes. L’application demande **30 éléments** à la fois. Le serveur limite chaque requête à **50** et utilise la date et l’heure de création de la page précédente comme curseur.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilité de dosya sur mobile et boîte de réception des notifications commune au compte." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Utilisez un client à jour pour bénéficier de la pagination, de l’état de lecture et de l’ouverture des destinations décrits ici. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’API fusionne notifications personnelles et annonces avant d’appliquer la limite par page. Les notifications personnelles expirées, éléments masqués, annonces désactivées et contenus exclus par **Dans l’app** n’apparaissent pas. Le téléphone élimine les doublons par identifiant de notification et trie à nouveau les pages.

## Résultat attendu

La liste affiche les messages autorisés et non masqués du compte actuel, des plus récents aux plus anciens. Si aucun élément n’est renvoyé, l’écran mobile affiche **Tout est à jour.**

## Dépannage

**Tout redevient non lu après que vous l’avez marqué comme lu.** L’état change avant confirmation. Si l’écriture échoue, l’app restaure ou recharge l’état et affiche **Impossible de tout marquer comme lu.** Reconnectez-vous, puis réessayez une fois.

**Un élément masqué réapparaît.** Le masquage s’applique aussi avant confirmation du serveur. Si la requête échoue, la modification locale est annulée et la liste du serveur est rechargée.

**La cloche perd son badge en cas d’erreur.** Si le récapitulatif ne se charge pas, la cloche reste utilisable sans afficher de nombre inventé. Ouvrez la boîte une fois la connexion rétablie.

## Guides associés

- [Vérifier l’autorisation des notifications sur ce téléphone](/account/mobile-permissions)
- [Diagnostiquer une boîte de réception mobile incomplète](/troubleshooting/notifications)
