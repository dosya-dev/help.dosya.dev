---
{
  "articleId": "hc-mobile-notification-action",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un élément depuis une notification mobile",
  "summary": "Utilisez les actions disponibles dans les notifications mobiles, repérez les destinations web accessibles sur mobile et sachez quoi faire lorsqu’une action est indisponible.",
  "category": "account",
  "articleSlug": "mobile-notification-action",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans le code source local le 2026-10-14 dans apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/remote.ts et les tests de routage des actions. Aucune action de notification n’a été exécutée en production.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "action de notification mobile",
    "Activité et notifications sur mobile",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "150f0fb7094998f5dc14414f5e5ec7ce94b768cfa21413fbb624cac15720955c"
}
---
Une notification mobile peut proposer jusqu’à deux actions définies au catalogue. dosya n’affiche une action que si son traitement et sa destination sont pris en charge de façon sûre sur mobile.

<figure class="help-screenshot"><a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp" alt="Processus des actions de notification mobile : navigation prise en charge, marquage comme lu, retrait et repli sur la boîte de réception." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Seules les actions dont la destination est prise en charge sur mobile sont proposées. <a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Appuyez sur l’icône en forme de cloche dans l’en-tête de l’espace de travail et trouvez la notification. La boîte de réception appartient au compte connecté, même si l’en-tête affiche aussi un espace de travail actif.
2. Lisez le titre, le texte, l’auteur et le temps écoulé avant d’agir. Les actions permettent de naviguer ou de retirer la notification, pas de modifier directement des fichiers, de prolonger des liens ou de révoquer des sessions.
3. Sélectionnez l’action affichée. Une action de navigation marque la notification comme lue et ouvre la destination mobile associée. Une action de retrait supprime la ligne de la boîte de réception de ce compte.
4. Vérifiez la destination et votre appartenance à l’espace de travail avant de modifier la ressource liée.

Sur mobile, les destinations précises prises en charge sont un élément `/files/:id`, Files, Shares, Teams, Workspaces, Profile, Notifications et la racine de Vault. Les pages réservées au web, les destinations HTTPS, les espaces Vault imbriqués et les routes non reconnues ne s’ouvrent pas. Les actions de navigation non prises en charge sont masquées au lieu d’ouvrir un écran vide.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Référence des actions de la boîte de réception prises en charge par l’application native dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les actions web non prises en charge restent absentes de la ligne de notification sur mobile. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Toucher la ligne de notification la marque aussi comme lue. Si son lien n’a pas d’équivalent mobile, la boîte de réception reste affichée. Toucher une notification push du système sans destination mobile, ou avec une destination non prise en charge, ouvre **Notifications** pour que le message reste lisible.

## Résultat attendu

Une action prise en charge ouvre une seule fois l’écran mobile correspondant, et le point indiquant l’état non lu disparaît. Le retrait masque uniquement la notification. Il n’annule pas l’événement et ne supprime ni le fichier, ni le lien, ni la demande, ni l’appartenance associés.

## Dépannage

**Un bouton d’action manque.** La route du serveur n’a peut-être pas d’équivalent mobile. Ouvrez l’application web pour la facturation, la maintenance ou les paramètres détaillés réservés au web.

**La ressource ne s’ouvre pas.** Une notification peut rester après la perte d’accès. Le fichier peut être à la corbeille, le partage révoqué ou l’appartenance à l’espace de travail modifiée. Revérifiez le compte et les droits sur la ressource plutôt que de toucher la ligne à répétition.

**Une notification push n’a ouvert que la boîte de réception.** C’est le repli prévu pour les valeurs `link_path` non prises en charge. Lisez le message, puis utilisez l’application web ou de bureau adaptée si aucune route mobile n’existe.

## Guides associés

- [Vérifier les droits d’accès liés aux actions de notification mobile](/account/mobile-permissions)
- [Résoudre un problème d’action de notification ou d’alerte](/troubleshooting/notifications)
