---
{
  "articleId": "hc-mobile-recheck-permissions-after-update",
  "locale": "fr",
  "revision": 1,
  "title": "Revérifiez les autorisations mobiles après une mise à jour du système",
  "summary": "Après une mise à jour mobile, revérifiez les autorisations photo et de notification, actualisez les écrans concernés et distinguez un refus du système des paramètres de dosya.",
  "category": "account",
  "articleSlug": "mobile-recheck-permissions-after-update",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 avec apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/app/_layout.tsx et des tests d’autorisation. Aucun paramètre de l’appareil ni état en production n’a été modifié.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobile revérifier autorisations après mise à jour",
    "Configuration mobile et détails des autorisations",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "72b904931d276fbdf65cd49ee4869600b2e363fedcf38496563b8fc4683623fa"
}
---
Une mise à jour de l’application ou du système n’accorde aucun nouvel accès automatiquement. Si la sauvegarde ou les notifications push ont changé entre-temps, revérifiez l’écran et les paramètres de l’appareil.

<figure class="help-screenshot"><a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp" alt="Contrôle après mise à jour des autorisations photo, de la réception des notifications et du canal de distribution Android." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Rouvrez chaque fonctionnalité pour que dosya relise l’état du système après une mise à jour. <a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Paramètres** dans dosya et notez la **Version** en bas. Les versions Android distribuées directement peuvent afficher **Version X is available**. Pour les versions installées depuis les boutiques, utilisez leur outil de mise à jour.
2. Ouvrez **Sauvegarde**. L’autorisation d’accès aux photos est vérifiée chaque fois que l’écran redevient actif. **Accès aux photos** indique l’absence d’autorisation utilisable ; **Accès limité aux photos** indique que seuls les médias sélectionnés peuvent être analysés.
3. Au besoin, touchez la ligne d’alerte concernée. Un accès limité ouvre les paramètres du système. La première demande d’autorisation est lancée depuis le parcours explicatif de dosya.
4. Revenez à **Sauvegarde** et attendez l’actualisation des compteurs. Retirer l’autorisation peut rendre le total de la photothèque indisponible sans supprimer les copies dans le cloud.
5. Ouvrez **Paramètres → Notifications** et vérifiez **Dans l’app** et **Notifications push**. Comparez-les à l’autorisation de notification du système et, sur Android, au canal **Notifications**.
6. Désactivez puis réactivez les notifications push uniquement pour rétablir l’enregistrement. dosya tente de désenregistrer puis réenregistrer cet appareil, sans garantie de succès. Le système peut afficher la demande d’autorisation s’il peut encore la proposer.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Page de disponibilité de dosya sur mobile pour vérifier la plateforme installée et le canal de mise à jour." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pour rétablir les autorisations, vérifiez d’abord quelle version prise en charge est installée. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’autorisation d’accès aux photos peut être complète, limitée ou refusée. L’autorisation des notifications concerne l’appareil ; le canal de notification de dosya est enregistré pour le compte connecté. La réinstallation réinitialise les demandes et la configuration locales, mais peut aussi supprimer les jetons, le cache, les importations en attente et les paramètres de sauvegarde du téléphone.

## Résultat attendu

La sauvegarde indique précisément à quelles photos l’accès est actuellement autorisé. Les notifications push reflètent le réglage du compte et l’autorisation du système. Ce contrôle ne modifie ni les fichiers cloud existants ni les notifications déjà enregistrées.

## Dépannage

**L’état des photos reste inchangé après fermeture des paramètres.** Quittez puis rouvrez l’onglet **Sauvegarde** pour actualiser. Si l’accès reste limité dans le système, ajoutez-y les photos manquantes ou autorisez l’accès complet.

**Les notifications push restent silencieuses.** Testez d’abord la boîte de réception. Si la ligne existe, vérifiez le mode de concentration, les alertes et sons, l’importance du canal Android, l’état de l’appareil physique et l’enregistrement. Sinon, vérifiez **Dans l’app** et le groupe d’événements.

**La mise à jour vient d’un autre canal Android.** Les versions Play et les versions distribuées directement ont des signatures incompatibles. N’installez pas l’une sur l’autre. Ne changez de canal qu’après avoir terminé les importations et accepté la réinitialisation des données locales due à la désinstallation.

## Guides associés

- [Vérifiez la version mobile actuelle](/account/mobile-install)
- [Revérifiez toutes les autorisations après une mise à jour](/account/mobile-permissions)
