---
{
  "articleId": "hc-notifications-open-resource",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir la ressource liée à une notification",
  "summary": "Suivez les liens pris en charge sur mobile, comprenez le marquage comme lu et les actions masquées, et gérez les cas de ressources supprimées ou inaccessibles.",
  "category": "account",
  "articleSlug": "notifications-open-resource",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-14 avec apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/remote.ts, apps/api/src/lib/notifications/logic.ts et les tests d’actions des notifications. Aucun lien ni aucune ressource de production n’a été ouvert.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifications ouvrir une ressource",
    "boîte de réception des notifications",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c6c1bd3e4117cfa76153ab71bebe81a7575bb3b07495d8a99d3d6818be99825"
}
---
Un lien de notification pointe vers une ressource sans en accorder l’accès. L’application mobile valide la route. La destination revérifie les autorisations du compte et de l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp" alt="Liens de notification sur mobile : état de lecture, correspondance sûre des routes, autorisation et repli si la destination n’est pas prise en charge." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ouvrir une notification n’accorde jamais un accès que l’API de la ressource refuserait. <a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Notifications** et consultez l’auteur de l’action, le message et l’horodatage de la ligne concernée.
2. Touchez la ligne. dosya la marque aussitôt comme lue localement et transmet la mise à jour en arrière-plan.
3. Pour les routes prises en charge, vérifiez la destination : un fichier, la racine de **Files**, **Shares**, **Teams**, **Workspaces**, **Profile**, **Notifications** ou la racine de **Vault**.
4. Si la ligne propose une action explicite, lisez son libellé avant de l’utiliser. Jusqu’à deux actions du catalogue peuvent apparaître. Les actions vers des destinations non prises en charge sur mobile sont omises.
5. Revenez à la liste et vérifiez que le point de non-lecture a disparu. N’utilisez l’icône de fermeture que pour masquer aussi la notification.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Espace compte dosya pour ouvrir la boîte de réception des notifications et suivre une route prise en charge." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le message reste lisible dans la boîte de réception lorsque l’application mobile ne peut pas ouvrir sa destination. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les destinations internes doivent commencer par un seul `/`. Les liens relatifs au protocole `//` sont rejetés. Le catalogue serveur peut autoriser HTTPS pour les messages web/système. Sur mobile, aucune route externe n’est prévue : pour ces destinations, toucher une notification push ouvre la liste. Sans route correspondante, la ligne est marquée comme lue, mais vous restez sur le même écran.

Les demandes de lecture et de masquage s’appliquent localement sans attendre le serveur. En cas d’échec, le téléphone annule cet état local et recharge l’état serveur. Ni le fichier, ni le lien de partage, ni la demande, ni la facture, ni l’adhésion ne sont modifiés.

## Résultat attendu

Un lien valide et pris en charge ouvre la ressource accessible et marque la notification comme lue. Les destinations non prises en charge ou périmées sont bloquées, sans navigation vers un schéma non fiable.

## Dépannage

**Rien ne se passe quand vous touchez la ligne.** Le lien n’a sans doute pas d’équivalent mobile. Ouvrez la notification sur le web ou sur ordinateur, ou accédez manuellement à la section concernée.

**L’écran du fichier refuse l’accès.** L’événement peut subsister après suppression du fichier ou modification des droits. Vérifiez votre appartenance à l’espace de travail et l’état de la ressource.

**Le point de non-lecture réapparaît.** La demande de lecture en arrière-plan n’a pas abouti. Rétablissez la connexion et retouchez la ligne. L’état du serveur fait foi.

## Guides associés

- [Gérer les thèmes de notification des ressources](/account/notification-preferences)
- [Retrouver la destination d’une notification](/troubleshooting/notifications)
