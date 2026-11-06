---
{
  "articleId": "hc-notifications-open-inbox",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir la boîte de réception des notifications dosya",
  "summary": "Utilisez la cloche et la boîte de réception complète, comprenez les états de lecture et l’affichage d’une boîte vide, et évitez de masquer une activité du compte encore utile avant sa disparition.",
  "category": "account",
  "articleSlug": "notifications-open-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié et validé le 2026-10-14 à partir de apps/web/src/components/notifications/notification-bell.tsx, apps/web/src/components/notifications/notification-card.tsx, apps/web/src/stores/notifications.ts, apps/web/src/pages/notifications.tsx et apps/api/src/lib/notifications/query.ts. L’inspection, en lecture seule, n’a ouvert, lu ni masqué aucun élément d’une boîte de réception en production.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifications ouvrir boîte de réception",
    "Boîte de réception des notifications",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "be9cab11ecae0c927f61f951e2d68b6fe9c445d91470a5bedf2c34e53db4cdb4"
}
---
Le volet de la cloche affiche l’activité récente du compte. **Voir tout** ouvre la boîte complète paginée. Les deux vues réunissent l’activité admissible de tout le compte connecté, sans se limiter à l’espace de travail sélectionné.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp" alt="De la cloche Notifications aux entrées récentes, puis à la boîte complète, des plus récentes aux plus anciennes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Consultez d’abord la cloche pour l’activité récente, puis utilisez **Voir tout** pour accéder à l’historique paginé du compte. <a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce qu’affiche la cloche

La cloche porte le libellé **Notifications**. Sa pastille affiche le nombre de notifications non lues, plafonné visuellement à **99+**. Son ouverture charge les entrées récentes, regroupées sous **Aujourd’hui** et **Plus tôt** selon la date locale de l’appareil.

Le volet contient **Marquer tout comme lu**, **Voir tout** et **Paramètres**. **Marquer tout comme lu** efface aussitôt la pastille locale et marque comme lues toutes les notifications actuelles du compte, même celles des anciennes pages non chargées à l’écran. Aucune commande ne permet de rétablir l’état non lu. **Paramètres** ouvre `/profile/notifications`.

Sélectionnez une carte ayant une destination pour la marquer comme lue et ouvrir le chemin enregistré. Son bouton **Fermer**, ou une action de masquage interne, retire l’entrée sans commande permettant d’annuler le masquage. Vérifiez le titre, le texte, l’auteur de l’action et la destination avant de masquer une activité importante liée à la sécurité, à la facturation ou au partage.

## Étapes

1. Vérifiez le compte dans le menu de l’avatar, puis sélectionnez la cloche au libellé accessible **Notifications**.
2. Patientez tant que le volet affiche **Chargement…**. Sans entrée admissible, il affiche **You’re all caught up 🎉**.
3. Examinez les points signalant les notifications non lues, les indications de temps telles que **À l’instant**, **5m**, **2h** ou **3d**, et le regroupement par jour.
4. Choisissez **Voir tout** pour ouvrir `/notifications`.
5. Laissez charger la page la plus récente. Si la boîte complète est vide, elle affiche **Rien pour le moment.**
6. Ne sélectionnez une notification que pour ouvrir sa destination et la marquer comme lue.
7. Utilisez **En charger plus** sous une page non vide s’il reste des entrées admissibles plus anciennes.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profil du compte permettant de vérifier que la boîte de réception correspond au bon utilisateur dosya connecté." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La boîte de réception est propre à chaque utilisateur. Si elle est vide de façon inattendue, le mauvais compte est peut-être actif. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Si une activité manque

Consultez **Profile → Notifications** et vérifiez que **Dans l’app** est activé. La requête exclut les entrées masquées, les entrées personnelles expirées et les annonces désactivées via leur préférence de groupe. En cas de problème passager du résumé ou de la liste, l’état précédent est conservé côté client. Rétablissez la connexion et rouvrez la cloche avant de modifier les paramètres.

Ouvrir l’une des deux vues ne marque pas toutes les entrées comme lues. L’état ne change que par la navigation depuis une carte, **Marquer tout comme lu** ou une action explicite.

## Résultat attendu

La cloche affiche le nombre actuel de notifications non lues et l’activité récente admissible. **Voir tout** ouvre l’historique du compte, du plus récent au plus ancien, paginé et regroupé par jour. Les états lu et masqué ne changent que si vous utilisez la commande correspondante.

## Guides associés

- [Charger les anciennes notifications dosya](/account/notifications-load-older)
- [Choisir les notifications par groupe d’événements](/account/notifications-event-groups)
- [Résoudre les problèmes de notifications](/troubleshooting/notifications)
