---
{
  "articleId": "hc-notifications-empty-inbox",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre le problème d’une boîte de réception des notifications vide",
  "summary": "Boîte de réception des notifications vide : vérifiez le compte, la réception dans l’application, le masquage, l’expiration, la pagination et la connectivité avant de tester à nouveau.",
  "category": "account",
  "articleSlug": "notifications-empty-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale effectuée le 2026-10-14 à partir de apps/mobile/app/notifications.tsx, apps/api/src/pages/api/notifications/index.ts, apps/api/src/lib/notifications/query.ts, apps/mobile/src/notifications/inbox.ts et de tests inbox/query. Aucun enregistrement de notification en production n’a été consulté ni masqué.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifications boîte de réception vide",
    "Boîte de réception des notifications",
    "Aide Dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e8609a37a140670ff37a7079b87e223f0b3af6b71db8e04941198ae362ee16f"
}
---
Une boîte de réception vide peut signifier qu’aucun message n’est visible, que chaque ligne a été masquée, que le canal **Dans l’app** est désactivé ou que le compte actuel n’a aucune notification éligible. Cela ne prouve pas que tous les espaces de travail sont silencieux.

<figure class="help-screenshot"><a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp" alt="Diagnostic d’une boîte de réception vide : compte connecté, canal Dans l’app, choix de groupe, masquage, expiration et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Un résultat vide s’explique par l’état de visibilité et de réception, et non seulement par la sélection de l’espace de travail. <a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Confirmez l’adresse e-mail dans les paramètres mobiles ou le profil web. L’historique couvre tout le compte et n’est jamais transféré entre comptes.
2. Sur mobile, appuyez sur la cloche ; **Tout est à jour.** apparaît si la liste fusionnée est vide. La page web complète utilise **Rien pour le moment.**
3. Ouvrez les paramètres de notification et vérifiez **Dans l’app**. Si ce canal est désactivé, les requêtes excluent notifications personnelles et annonces. Les données stockées et la réception par e-mail ou notification push, activées séparément, peuvent subsister.
4. Examinez les groupes d’événements. Les annonces désactivées sont exclues. Les événements personnels facultatifs peuvent n’avoir jamais été enregistrés.
5. Rétablissez la connexion et rouvrez la boîte de réception. Le mobile charge les 30 dernières lignes, puis les pages précédentes en fin de liste ; le web peut utiliser **En charger plus**.
6. Déclenchez un événement éligible sans conséquence via un second compte ou un membre, puis actualisez le client ou remettez-le au premier plan.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Référence à l’identité du profil Dosya pour confirmer quel compte possède une boîte de réception vide." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’adresse e-mail du compte est la première vérification à effectuer lorsque les notifications attendues sont absentes. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le serveur exclut les notifications personnelles expirées et toute ligne portant un horodatage de masquage. Les annonces actives sont aussi filtrées selon les groupes désactivés pour le compte et son état de masquage. Marquer une ligne comme lue ne la supprime pas ; la commande de fermeture ou de masquage la retire.

## Résultat attendu

La boîte de réception reçoit l’événement contrôlé, ou les vérifications isolent le compte, le canal, le groupe, l’expiration, le masquage ou la connectivité comme cause de son état vide.

## Dépannage

**Le compteur de la cloche est à zéro, mais des lignes existent.** Les lignes lues restent visibles sans compter parmi les non lues. **Marquer tout comme lu** modifie le compteur, pas leur conservation.

**Un changement d’espace de travail n’a rien changé.** La boîte de réception dépend de l’utilisateur, pas de l’espace actif. Accéder à une ressource peut nécessiter un changement de contexte après ouverture d’une notification.

**Un événement de test apparaît uniquement par e-mail.** Les e-mails obligatoires peuvent ignorer la préférence E-mail, même si Dans l’app ou Push reste désactivé. Testez le fonctionnement normal du canal avec un événement facultatif.

## Guides associés

- [Rétablir les préférences qui produisent des notifications](/account/notification-preferences)
- [Identifier pourquoi la liste des notifications est vide](/troubleshooting/notifications)
