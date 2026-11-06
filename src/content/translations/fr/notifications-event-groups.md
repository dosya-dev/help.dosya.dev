---
{
  "articleId": "hc-notifications-event-groups",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez les groupes d’événements pour lesquels recevoir des notifications",
  "summary": "Retrouvez dans les paramètres du compte les 14 groupes, les deux options à fort volume à activer volontairement, les réglages par défaut de chaque canal et les événements obligatoires.",
  "category": "account",
  "articleSlug": "notifications-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié le 2026-10-14 à partir de apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/pages/api/me/notifications.ts et apps/web/src/pages/profile/notifications.tsx. Aucun événement de production n’a été déclenché et aucune préférence utilisateur n’a été enregistrée.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "groupes d’événements de notification",
    "paramètres d’envoi des notifications",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc3a09c2e896ee3d7d07f4e5d8d6f6f3924405ecb38608880bce6ff860eefbef"
}
---
dosya regroupe environ 100 types de notifications en 14 groupes pour réunir les événements liés sous un même interrupteur. La page affiche les libellés et valeurs effectives du serveur. Chaque clic n’enregistre que la clé modifiée.

<figure class="help-screenshot"><a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp" alt="Sélection des groupes : catégorie principale, mention obligatoire et options d’activité des fichiers imbriquées." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les interrupteurs des groupes régissent les événements liés. Les deux options de l’activité des fichiers générant beaucoup de notifications exigent chacune votre consentement. <a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Les 14 groupes

- **Security and sign-in** : connexions, tentatives infructueuses, changements de mot de passe, d’adresse e-mail et d’authentification à deux facteurs.
- **Compte** : suppression de compte ou d’espace de travail, transferts de propriété et paramètres de l’espace de travail.
- **Team and permissions** : invitations, membres, rôles et modifications des autorisations.
- **Billing and storage** : paiements, forfaits, renouvellements et limites de stockage.
- **File activity** : importations, suppressions, versions et verrouillages de vos fichiers.
- **Liens de partage** : consultations, téléchargements et expiration des liens.
- **Demandes de fichiers** : importations reçues et échéances proches.
- **Commentaires** : nouveaux commentaires et réponses sur vos fichiers.
- **Sync and backup** : échecs, appareils arrêtés, conflits et sauvegarde du téléphone.
- **Imports and transfers** : importations cloud, téléchargements distants et problèmes de connexion.
- **Integrations and API** : clés API, identifiants S3 et état des webhooks.
- **Support and legal** : réponses aux demandes d’assistance, droits d’auteur et mesures de modération.
- **Product updates** : fonctionnalités, améliorations et conseils.
- **Système** : maintenance planifiée et incidents du service.

Par défaut, tous les groupes autorisent les notifications dans l’application. Par e-mail : sécurité, compte, équipe, facturation, demandes, synchronisation, assistance et système. Par notification push : sécurité, facturation, synchronisation, assistance et système. Le catalogue peut limiter les canaux par événement. Les trois interrupteurs **Canaux de notification** peuvent chacun désactiver un canal partout.

## Options générant beaucoup de notifications

Deux types de notifications de **File activity** restent inactifs sans choix explicite :

- **Uploads to your workspace** envoie au plus un récapitulatif de dossier par heure quand d’autres ajoutent des fichiers.
- **Daily activity summary** envoie chaque matin un message indiquant le nombre de renommages et de déplacements de la veille.

Leurs interrupteurs sont inactifs si **File activity** est désactivé. Réactiver le groupe n’active automatiquement aucune des deux options.

## Étapes

1. Ouvrez **Profile → Notifications** et attendez l’affichage des groupes fournis par le serveur.
2. Lisez la description de la catégorie à modifier et toute mention en italique indiquant qu’elle reste toujours activée.
3. Actionnez l’interrupteur du groupe. L’interface change aussitôt. Une requête portant sur une seule clé enregistre la valeur.
4. Pour **File activity**, activez le groupe avant de choisir l’une des deux options imbriquées.
5. Rechargez la page et confirmez les valeurs effectives renvoyées par l’API du compte.
6. Déclenchez un événement sans conséquence dans la catégorie choisie et vérifiez que seuls les canaux autorisés et activés le reçoivent.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Page de profil pour vérifier à qui appartiennent les préférences des groupes avant de modifier les catégories." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ces réglages sont des préférences utilisateur, indépendantes du forfait de l’espace de travail et du rôle du membre. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Notifications obligatoires et problèmes d’enregistrement

**Toujours activé** remplace l’interrupteur si toutes les entrées du groupe sont obligatoires. Si seules certaines entrées sont obligatoires, les entrées facultatives suivent votre choix, mais la page indique que certains messages ne peuvent pas être désactivés. Les e-mails obligatoires sont envoyés même si le groupe ou le canal e-mail est désactivé. Les notifications obligatoires, push ou dans l’application, respectent l’interrupteur principal de leur canal.

Si l’enregistrement est refusé, dosya rétablit l’état précédent et affiche **Couldn’t save**. Une fois la connexion rétablie, réessayez uniquement la ligne concernée. Aucun changement de catégorie ne supprime les messages reçus. Toute préférence enregistrée reste modifiable.

## Résultat attendu

Les valeurs du groupe et des options imbriquées sont conservées après actualisation. Les nouveaux événements facultatifs respectent les règles du groupe, du type, du catalogue et du canal. Le caractère obligatoire des notifications reste clairement indiqué à côté de la catégorie concernée.

## Guides associés

- [Réglez vos préférences de notification](/account/notification-preferences)
- [Gérez les notifications par e-mail](/account/email-notifications)
- [Consultez les notifications de sécurité](/account/security-notifications)
