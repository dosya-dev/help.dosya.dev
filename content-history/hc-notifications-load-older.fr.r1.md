---
{
  "articleId": "hc-notifications-load-older",
  "locale": "fr",
  "revision": 1,
  "title": "Charger les anciennes notifications dosya",
  "summary": "Ajoutez à la liste les 30 éléments suivants par pagination à curseur. Découvrez quand En charger plus disparaît et retrouvez les anciennes notifications absentes de la boîte de réception.",
  "category": "account",
  "articleSlug": "notifications-load-older",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 à partir de apps/web/src/pages/notifications.tsx, apps/web/src/api/notifications.ts, apps/web/src/lib/notifications.ts, apps/api/src/pages/api/notifications/index.ts et apps/api/src/lib/notifications/query.ts. La vérification de la pagination n’a appelé aucune API de production et n’a marqué comme lue ni masqué aucune notification utilisateur.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "charger anciennes notifications",
    "boîte de réception des notifications",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "c1beea49de8a79e2da3651744321b4bd11417ecbe60cb2b8276c646761d89a7d"
}
---
La page complète des notifications charge 30 éléments à la fois. **En charger plus** demande les entrées créées strictement avant le dernier horodatage de la page, fusionne les notifications personnelles et les annonces de compte de la plus récente à la plus ancienne, puis ajoute la page reçue à la liste visible.

<figure class="help-screenshot"><a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp" alt="Pagination à partir de la dernière notification visible lors de l’ajout d’une page plus ancienne, avec l’étape « Loading »." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La liste actuelle reste en place pendant le chargement de la page plus ancienne à partir du curseur du serveur. <a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez `/notifications` avec le bon compte connecté. La liste regroupe les notifications admissibles de ce compte dans tous ses espaces de travail. Changer d’espace de travail actif ne crée pas d’historique distinct. Aucun forfait ni aucune autorisation d’espace de travail ne conditionne l’accès à cette page du compte.

Le serveur exclut les éléments masqués, les notifications personnelles expirées et les entrées filtrées par le réglage du canal **Dans l’app**. Les annonces respectent aussi la désactivation du groupe d’événements concerné. Ces filtres peuvent réduire l’historique disponible.

## Étapes

1. Sélectionnez la cloche **Notifications**, puis **Voir tout**.
2. Attendez la fin du chargement initial. Les éléments admissibles les plus récents s’affichent d’abord sous **Aujourd’hui** et **Plus tôt**, en fonction du passage à minuit dans le fuseau horaire local du navigateur.
3. Faites défiler sous la liste et sélectionnez **En charger plus**.
4. Pendant la requête, vérifiez que le bouton affiche **Chargement…** et est désactivé.
5. Attendez l’ajout des anciennes entrées sous les éléments existants.
6. Répétez jusqu’à la disparition du bouton. Il disparaît lorsque le serveur ne renvoie plus de curseur suivant.

Le client web ne permet pas de choisir la taille des pages. L’API accepte une limite de 50, mais cet écran demande toujours le lot par défaut de 30. Le chargement d’une autre page est en lecture seule : il ne marque pas les éléments comme lus et ne les masque pas.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identité dosya connectée permettant de vérifier à quel compte appartient l’historique des notifications." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’historique des notifications dépend de l’utilisateur connecté. Vérifiez donc le compte si les entrées attendues appartiennent à un autre compte. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Si la page suivante est absente

Si **En charger plus** est absent, la réponse actuelle ne contient pas de curseur suivant. Si vous attendiez un ancien élément, vérifiez s’il a été masqué, a expiré, est bloqué par **Dans l’app** ou si son groupe est désactivé. Si le bouton revient à son état initial après une coupure de connexion sans ajout d’éléments, rétablissez le réseau et sélectionnez-le à nouveau. La page actuelle reste visible. Recharger la page recommence avec les 30 entrées les plus récentes.

Le curseur compare les horodatages pour demander les entrées strictement antérieures au dernier élément reçu. Si la pagination omet ou répète régulièrement une notification identifiable, notez son heure affichée et son titre avant de contacter l’assistance.

## Résultat attendu

Chaque chargement réussi ajoute une page plus ancienne sous les notifications actuelles, dans l’ordre chronologique, sans modifier leur état de lecture. Une fois le résultat admissible le plus ancien chargé, **En charger plus** n’apparaît plus.

## Guides associés

- [Ouvrir la boîte de réception des notifications dosya](/account/notifications-open-inbox)
- [Définir les préférences de notification](/account/notification-preferences)
- [Résoudre les problèmes de notifications](/troubleshooting/notifications)
