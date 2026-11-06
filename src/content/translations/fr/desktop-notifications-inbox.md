---
{
  "articleId": "hc-desktop-notifications-inbox",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter les notifications sur ordinateur",
  "summary": "Utilisez la cloche et la boîte complète, marquez ou masquez les éléments, chargez les pages anciennes et repérez les actions dont la destination est prise en charge sur ordinateur.",
  "category": "desktop",
  "articleSlug": "desktop-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement par rapport à apps/desktop/src/renderer/components/notifications/NotificationBell.tsx, apps/desktop/src/renderer/pages/NotificationsPage.tsx, apps/desktop/src/renderer/lib/notifications-api.ts et apps/api/src/pages/api/notifications/index.ts. Le comportement en production n’a pas été testé et aucun état de notification n’a été modifié.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "boîte de réception des notifications sur ordinateur",
    "Navigation et notifications sur ordinateur",
    "Aide Dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "9f0b8b29f5eebaa855167cbd0db742e65a7d62dc9fd4c2e55593d960e40b0547"
}
---
Les notifications de bureau sont liées au compte dosya connecté. La cloche de la barre de titre affiche un aperçu de dix éléments. **Voir tout** ouvre la boîte de réception paginée contenant les anciens messages personnels et annonces.

<figure class="help-screenshot"><a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp" alt="Processus des notifications de bureau : badge des non-lus, aperçu de la cloche (dix éléments), lien Voir tout, actions de la boîte de réception complète." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Utilisez la cloche pour consulter l’activité récente, puis ouvrez la boîte de réception complète lorsqu’un élément est plus ancien que ceux de l’aperçu. <a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez-vous au compte auquel appartient la notification. L’accès à la boîte de réception dépend du compte, pas du forfait ni du rôle dans l’espace de travail.
- Vérifiez que l’application de bureau est en ligne. Le résumé des éléments non lus s’actualise toutes les 60 secondes ; cliquez sur la cloche pour charger un aperçu à jour.
- Considérez chaque action comme une opération réelle dans l’application. Lisez le titre, le contenu, l’initiateur, l’ancienneté et la destination avant de choisir une action.

## Étapes

1. Sélectionnez la cloche **Notifications** dans la barre de titre. Son libellé accessible inclut le nombre exact d’éléments non lus ; le badge visible affiche **99+** lorsque le nombre dépasse 99.
2. Dans **Notifications**, examinez les dix éléments les plus récents, regroupés par jour. Un élément non lu comporte un point et un titre aux caractères plus épais. La ligne inférieure peut afficher le temps écoulé et le nom de l’initiateur.
3. Cliquez sur une ligne pour la marquer comme lue. Si le chemin web enregistré a un équivalent dans l’application de bureau, dosya ouvre également cette destination ; sinon, l’élément reste consultable sans suivre de lien défectueux.
4. Utilisez **Marquer tout comme lu** pour marquer comme lues toutes les notifications actives du compte, notifications personnelles et annonces comprises.
5. Sélectionnez le contrôle **Dismiss _title_** pour masquer un élément. Les libellés d’action fournis dans une notification peuvent également la masquer ou ouvrir une destination prise en charge dans l’application de bureau.
6. Choisissez **Voir tout** pour ouvrir la page complète **Notifications**. Elle demande 30 éléments par page et propose **Charger les anciennes** tant qu’un curseur reste disponible ; le serveur accepte au maximum 50 éléments par requête.
7. Choisissez **Paramètres** dans l’aperçu pour ouvrir les paramètres du profil sur ordinateur lorsque vous devez modifier les préférences de notification.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Application de bureau Dosya : emplacement de la cloche dans la barre de titre de la plateforme." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La cloche se trouve dans la barre de titre et s’ouvre dans la partie visible de la fenêtre sur chaque plateforme de bureau. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Fonctionnement de la lecture, du masquage et de la navigation

Les opérations de lecture et de masquage mettent à jour le serveur et invalident le récapitulatif des éléments non lus. La boîte de réception complète applique immédiatement la modification dans l’interface ; si la requête échoue, elle abandonne l’état optimiste et recharge la liste faisant autorité.

Le masquage est différent de la lecture. Un élément lu reste dans l’historique, tandis qu’un élément masqué est exclu des requêtes suivantes de la boîte de réception. L’interface sur ordinateur ne propose aucun bouton d’annulation pour le masquage ; vérifiez donc le titre avant de sélectionner le contrôle X.

Les chemins de notification sont des routes web associées à des destinations connues sur ordinateur. Les actions de navigation non prises en charge sont masquées. Un message peut donc rester valide même si un clic dessus ne vous fait pas quitter la boîte de réception.

## Résolution des problèmes

- Si **Chargement…** reste affiché, cela indique généralement une session expirée ou un problème réseau. Rétablissez la connexion réseau, reconnectez-vous si nécessaire, puis rouvrez les notifications.
- **Aucune notification non lue.** signifie que la requête ne contient aucun élément visible ; ce message peut aussi apparaître après le masquage du dernier élément.
- Si un badge ne se met pas à jour après le marquage comme lu, attendez la fin de la modification et l’actualisation du récapitulatif, ou fermez puis rouvrez les notifications.
- Si **Charger les anciennes** échoue, conservez la page actuelle et réessayez plus tard. Les notifications chargées sont dédupliquées par identifiant ; une nouvelle tentative ne crée pas de lignes en double.
- Une notification appartenant à un autre compte n’apparaîtra pas après un changement de compte ; revenez au compte qui l’a reçue.

## Résultat attendu

La cloche et la boîte complète n’affichent que les notifications visibles du compte authentifié. L’état lu persiste, le masquage exclut l’élément des listes futures, les pages anciennes s’affichent par groupes chronologiques et seules les actions menant à une destination valide dans l’application de bureau l’ouvrent.

## Guides associés

- [Utilisez la zone de notification](/desktop/desktop-system-tray)
- [Vérifiez les mises à jour de l’application de bureau](/desktop/desktop-check-updates)
