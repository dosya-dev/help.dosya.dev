---
{
  "articleId": "hc-notifications-narrow-event-groups",
  "locale": "fr",
  "revision": 1,
  "title": "Affinez les groupes facultatifs d’événements de notification",
  "summary": "Limitez les notifications des 14 groupes et les deux alertes de fichiers activables. Préservez les messages obligatoires et comprenez les réglages d’envoi par défaut de chaque canal.",
  "category": "account",
  "articleSlug": "notifications-narrow-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification des sources effectuée localement le 2026-10-14 avec apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx et des tests des préférences de groupe. Les préférences de production sont restées inchangées.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "affiner les groupes d’événements de notification",
    "diagnostic de distribution des notifications",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "94634b7e5f161ee4a9608607819a090fa57ef1d6ab8c18984c29b7a5cf2f90dc"
}
---
dosya décrit **14** groupes d’événements du serveur pour que les applications mobiles, web et de bureau présentent les mêmes choix : Sécurité et connexion, Compte, Équipe et autorisations, Facturation et stockage, Activité des fichiers, Liens de partage, Demandes de fichiers, Commentaires, Synchronisation et sauvegarde, Importations et transferts, Intégrations et API, Assistance et aspects juridiques, Mises à jour du produit et Système.

<figure class="help-screenshot"><a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp" alt="Processus de notification : 14 groupes définis côté serveur, exceptions obligatoires et deux alertes de fichiers imbriquées à activer dans File activity." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les groupes parents désactivent leurs options enfants facultatives, tandis que les entrées obligatoires du catalogue restent affichées. <a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez les paramètres de notification et faites défiler jusqu’à **Types de notification**.
2. Désactivez le groupe général qui génère les notifications facultatives indésirables. Un groupe désactivé met globalement en sourdine ses options facultatives imbriquées.
3. Dans **File activity**, réglez les options plus précises **Uploads to your workspace** et **Daily activity summary** si elles sont affichées. Les deux sont désactivées par défaut et doivent être activées séparément.
4. Lisez toute note indiquant des éléments toujours actifs avant de considérer le groupe comme silencieux. Les entrées obligatoires ignorent le commutateur du groupe.
5. Rouvrez les paramètres pour confirmer l’état effectif enregistré par le serveur, puis testez un événement appartenant au groupe modifié.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Notifications du profil dosya : groupes définis par le serveur et alertes de fichiers à activer." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lisez les descriptions des groupes et les notes concernant les éléments obligatoires avant de mettre les options facultatives en sourdine. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

**Uploads to your workspace** regroupe en un récapitulatif par dossier et par heure les ajouts de fichiers effectués par d’autres personnes. **Daily activity summary** compte chaque matin les renommages et déplacements de la veille. Désactivez **File activity** pour bloquer ces notifications, même si l’option imbriquée est activée ; la réactivation du groupe ne les active pas automatiquement.

Les choix enregistrés par groupe priment sur les valeurs par défaut des canaux pour les types usuels. Les commutateurs principaux de canal décident si un événement autorisé passe par l’application, l’e-mail ou les notifications push. Exception : e-mail obligatoire.

## Résultat attendu

Seules les notifications facultatives du groupe mis en sourdine sont coupées. Les autres groupes gardent leurs réglages et les options de fichiers imbriquées, leur état effectif. Une note du serveur identifie les notifications obligatoires.

## Résolution des problèmes

**Une option imbriquée est désactivée.** Son groupe parent est désactivé. Activez le groupe avant de modifier l’option plus précise.

**Toujours aucune notification d’ajout après activation de File activity.** Activez **Uploads to your workspace** : activer le groupe ne change pas la désactivation par défaut de ce type.

**Une notification obligatoire est tout de même arrivée.** C’est normal pour une entrée obligatoire du catalogue. Consultez la note du groupe et le guide des canaux de notification pour comprendre quel canal peut être désactivé.

## Guides associés

- [Affiner les événements de notification individuels](/account/notification-preferences)
- [Vérifier la distribution d’un groupe mis en sourdine](/troubleshooting/notifications)
