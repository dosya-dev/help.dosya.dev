---
{
  "articleId": "hc-email-notifications",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les notifications par e-mail",
  "summary": "Réglez le canal e-mail et les groupes d’événements, identifiez les avis obligatoires et vérifiez la réception sans exposer de détails sur les fichiers ni de secrets.",
  "category": "account",
  "articleSlug": "email-notifications",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié le 2026-10-14 à partir de apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/notify.ts et apps/api/src/lib/email/notification-template.ts. Aucun e-mail réel n’a été généré, aucun paramètre de compte n’a été modifié et aucun service de production n’a été contacté.",
  "related": [
    "hc-notification-preferences",
    "hc-profile-settings"
  ],
  "keywords": [
    "notifications par e-mail",
    "e-mail de notification",
    "alerte non reçue",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a42760394571bcb8c0b345504e682404402cd244484b1aad00be651d3b1d537"
}
---
dosya envoie les notifications à l’adresse du compte connecté. L’envoi dépend des canaux pris en charge par l’événement, du réglage de son groupe et de l’interrupteur général **E-mail**. L’envoi par e-mail n’est pas garanti. La boîte de réception de l’application fait donc référence pour consulter l’activité et les accès actuels du compte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/email-notifications-workflow-map-2026-10-14.webp" alt="Configuration des alertes par e-mail : adresse du compte, canal, événements admissibles et vérification de la boîte de réception." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez d’abord l’adresse du compte, puis réglez le canal e-mail et le groupe d’événements avant de tester la réception. <a class="workflow-map-full" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Notifications disponibles par e-mail

Pour un nouveau compte sans réglages personnalisés enregistrés, l’envoi par e-mail est activé par défaut pour **Security and sign-in**, **Compte**, **Team and permissions**, **Billing and storage**, **Demandes de fichiers**, **Sync and backup**, **Support and legal** et **Système**. Il est désactivé par défaut pour **File activity**, **Liens de partage**, **Commentaires**, **Imports and transfers**, **Integrations and API** et **Product updates**. Les possibilités restent limitées par le catalogue d’événements : activer un groupe ne permet pas d’envoyer par e-mail un événement qui n’a pas de version e-mail.

La page des paramètres enregistre le réglage de chaque interrupteur séparément. Aucun bouton ne permet d’envoyer un test. Modifier un groupe enregistre un réglage propre au compte. La ligne **E-mail** reste un interrupteur général distinct.

Certains messages de sécurité, de compte, de facturation, juridiques et de service sont obligatoires. Leur envoi ne tient compte ni du réglage du groupe ni de l’interrupteur général e-mail. Leur pied de page précise cet envoi indépendant des réglages et ne contient aucun lien de désabonnement. Les notifications ordinaires incluent un lien vers les paramètres de dosya lorsqu’une destination de désabonnement est disponible.

## Étapes

1. Ouvrez **Profil** et vérifiez l’adresse e-mail du compte. Si elle est erronée, corrigez l’identité du compte avant de tester les alertes.
2. Ouvrez **Profile > Notifications** et activez **E-mail** sous **Canaux de notification**.
3. Activez le groupe de l’événement voulu. Lisez toute note indiquant qu’il reste toujours actif.
4. Déclenchez une seule fois un événement pris en charge et à faible risque. Évitez les noms de fichiers confidentiels et les données personnelles dans un commentaire ou une demande de test.
5. Vérifiez la boîte principale, les indésirables, les règles, les quarantaines et les destinations de transfert de l’adresse du compte.
6. Comparez l’objet et l’action à l’événement dans dosya. Ouvrez directement l’application web si le message concerne des permissions, la facturation ou un fichier partagé.
7. Rechargez les paramètres de notification pour vérifier que les réglages du canal et du groupe ont été conservés.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Informations d’identité du profil pour vérifier l’adresse destinataire des e-mails du compte dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’adresse du profil désigne la boîte qui reçoit les notifications du compte définies dans le catalogue d’événements. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## E-mails non reçus

Si l’interrupteur e-mail revient aussitôt à son état initial, dosya affiche **Couldn’t save** et « Votre préférence de canal n’a pas pu être enregistrée. » Réessayez une fois la connexion rétablie. Si le réglage est conservé, mais qu’aucun e-mail n’arrive, vérifiez que l’événement prend en charge les e-mails, que son groupe est activé et qu’aucun filtre ne l’a détourné. Une notification reçue dans l’application ne prouve pas que l’envoi indépendant par e-mail a abouti.

Pour partager, utilisez dosya plutôt que de transférer une notification sensible. L’état du fichier, du rôle, du lien ou de la facturation peut changer après l’envoi du message.

## Résultat attendu

Les réglages du canal e-mail et du groupe restent enregistrés après rechargement. La notification d’un événement de test pris en charge arrive à l’adresse du compte, avec un contenu et une action correspondant à l’activité dans dosya. Les avis obligatoires peuvent toujours être envoyés même si les e-mails facultatifs sont désactivés.

## Guides associés

- [Définir les préférences de notification](/account/notification-preferences)
- [Ouvrir la boîte de réception des notifications dosya](/account/notifications-open-inbox)
- [Modifier les paramètres du profil](/account/profile-settings)
