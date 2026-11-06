---
{
  "articleId": "hc-notifications-review-by-day",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter les groupes de notifications par jour",
  "summary": "Utilisez Aujourd’hui, Plus tôt, le temps écoulé, les points indiquant les éléments non lus et En charger plus pour lire les notifications dosya dans leur ordre de réception, page par page.",
  "category": "account",
  "articleSlug": "notifications-review-by-day",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir des sources apps/web/src/pages/notifications.tsx, apps/web/src/lib/notifications.ts et apps/api/src/pages/api/notifications/index.ts. Les données de la boîte de réception de production n’ont pas été consultées.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "consultation des notifications par jour",
    "Boîte de réception des notifications",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e6d1bd98f6b6df0e0b31e501a99f11aba2b49c1f8a828b91bba58666a42982b"
}
---
La boîte de réception des notifications regroupe les annonces personnelles et les annonces de compte actives, de la plus récente à la plus ancienne. La première requête renvoie 30 éléments. Le service en accepte au maximum 50 par page, tandis que le client web utilise **En charger plus** pour demander les 30 suivants.

<figure class="help-screenshot"><a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp" alt="Carte des notifications : menu de la cloche, groupes Today et Earlier, point signalant un élément non lu, action Dismiss et pagination Load more." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les groupes de la boîte de réception dépendent de la date de création, et non de l’heure de distribution. Load more utilise ensuite le curseur pour charger les notifications plus anciennes par lots de 30. <a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez le menu de la cloche et choisissez la vue complète **Notifications**.
2. Lisez d’abord **Aujourd’hui**. Ce groupe commence à minuit dans le fuseau horaire local de votre navigateur. Une notification peut donc changer de groupe lorsque l’horloge ou le fuseau horaire de l’appareil change.
3. Consultez **Plus tôt** pour lire les éléments plus anciens déjà chargés. L’interface ne crée pas de groupes distincts pour Yesterday ou pour chaque date du calendrier.
4. Interprétez la petite indication temporelle comme une durée écoulée : **À l’instant**, des minutes comme 8m, des heures comme 3h ou des jours entiers comme 2d.
5. Un élément non lu comporte un point vert. Ouvrir un élément avec une destination le marque comme lu et vous y conduit. **Fermer** le retire de la boîte de réception visible. Le masquage est différent de la lecture.
6. Sélectionnez **En charger plus** jusqu’à ce que le bouton disparaisse si vous souhaitez remonter plus loin dans l’historique. Les éléments expirés, masqués ou exclus par un canal **Dans l’app** désactivé ne sont pas renvoyés.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Écran d’identité du compte dosya utilisé pour confirmer quel compte connecté possède l’historique des notifications consulté." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confirmez le compte actif dans le profil avant de comparer ses groupes de notifications Aujourd’hui et Plus tôt. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les deux en-têtes indiquent quand la notification a été créée, et non quand un e-mail est arrivé ou qu’une bannière push est apparue. L’envoi sur les différents canaux est indépendant et peut se terminer à des moments différents.

## Résultat attendu

Les notifications chargées figurent par ordre de création décroissant sous **Aujourd’hui** ou **Plus tôt**. La page suivante s’ajoute sous la liste sans changer le regroupement par jour, et **En charger plus** disparaît lorsque le serveur ne renvoie plus de curseur. Si aucune notification ne remplit les critères d’affichage, **Rien pour le moment.** apparaît.

## Guides associés

- [Définir les préférences de notification](/account/notification-preferences)
- [Résoudre les problèmes de notification](/troubleshooting/notifications)
