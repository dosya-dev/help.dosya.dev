---
{
  "articleId": "hc-notifications-verify-email-delivery",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier la distribution des notifications par e-mail",
  "summary": "Vérifiez le canal E-mail, les règles d’événements, la boîte de réception et les avis obligatoires de dosya pour distinguer désactivation voulue, défaut de distribution et retard du fournisseur.",
  "category": "account",
  "articleSlug": "notifications-verify-email-delivery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources effectuée par rapport à apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/notify.ts et apps/api/src/lib/email/notification-template.ts. Aucun e-mail de production n’a été envoyé.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "vérifier la distribution des notifications par e-mail",
    "Diagnostic de distribution des notifications",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "383f2f94a1ed2a1722643bf1d61edab4f6893594bf3c3998dec5fb9cb0808ceb"
}
---
dosya ne propose pas de commande **Send test email**. Les e-mails sont envoyés uniquement si l’entrée de catalogue de l’événement inclut l’e-mail et que le compte autorise ce canal. Certaines notifications de sécurité et de compte sont obligatoires : elles sont envoyées même si le canal **E-mail** ou leur groupe est désactivé, et leur pied de page indique qu’il est impossible de s’en désabonner.

<figure class="help-screenshot"><a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp" alt="Vérification des e-mails : canal E-mail, options des groupes d’événements, boîte de réception dosya et recherche dans la messagerie du destinataire." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Pour vérifier les e-mails, contrôlez les canaux de distribution et les conditions d’activation du groupe, puis utilisez un événement sans danger pour comparer sa notification dans l’application et l’e-mail reçu à l’adresse actuelle du compte. <a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Notifications → Canaux de notification** et vérifiez que **E-mail** est activé pour les e-mails ordinaires.
2. Repérez le groupe de l’événement sous les options des canaux. Activez-le. Une option imbriquée n’est effective que si son groupe parent est activé. Les groupes marqués **Toujours activé** ne peuvent pas être désactivés. Une note signale ceux contenant des événements obligatoires.
3. Générez un événement sans danger dont les canaux documentés incluent l’e-mail. Ne testez pas les e-mails avec un événement réservé aux notifications push du navigateur ou dans l’application.
4. Vérifiez la boîte de réception de l’adresse affichée dans **Profil → Identité**, puis les dossiers de spam, de courrier indésirable, de promotions et de quarantaine, ainsi que les règles de messagerie de l’organisation. Les e-mails du catalogue utilisent l’objet propre à l’événement et une mise en page de notification dosya.
5. Comparez la notification dans l’application dosya avec l’e-mail. Chaque envoi est tenté indépendamment : une ligne peut apparaître dans la boîte de réception même si le fournisseur d’e-mails refuse ou retarde le message.
6. Si une notification de sécurité obligatoire est absente des e-mails mais présente dans dosya, notez l’heure de l’événement, l’adresse du compte et le titre de la notification avant de contacter l’assistance.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Page du profil dosya affichant l’adresse e-mail du compte qui doit recevoir la notification activée." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Consultez la messagerie de l’adresse e-mail affichée dans **Profil → Identité** et recherchez l’objet de l’événement dans la boîte de réception et les dossiers de spam et de quarantaine. Vérifiez aussi les règles de messagerie de l’organisation. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

Les options s’enregistrent immédiatement. En cas d’échec, la position précédente est restaurée et **Couldn't save** s’affiche avec l’erreur du serveur ou **Impossible d’enregistrer votre choix de canal de notification.**

## Résultat attendu

La notification par e-mail d’un événement est reçue à l’adresse actuelle du compte si son canal ordinaire et son groupe sont activés. Les e-mails obligatoires de sécurité ou de compte peuvent arriver malgré ces préférences, sans lien de désabonnement. dosya n’affiche aucun accusé de réception au destinataire. Comparez donc la boîte de réception dosya et les e-mails, puis recherchez le message auprès du fournisseur de messagerie.

## Guides associés

- [Définir les préférences de notification](/account/notification-preferences)
- [Résoudre les problèmes de notification](/troubleshooting/notifications)
