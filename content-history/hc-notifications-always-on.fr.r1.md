---
{
  "articleId": "hc-notifications-always-on",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre les notifications dosya toujours activées",
  "summary": "Repérez les notifications obligatoires, les réglages de groupe et de canal qu’elles ignorent et les raisons pour lesquelles certains e-mails arrivent malgré ces réglages.",
  "category": "account",
  "articleSlug": "notifications-always-on",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 à partir de apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx et des tests de logique des notifications. Aucune préférence en production n’a été modifiée.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "notifications toujours activées",
    "paramètres d’envoi des notifications",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f5f29d01ed8af2699ecef4816e287318df2b3f818d6d8981b193f29acf340c"
}
---
Certaines notifications du catalogue sont obligatoires : dosya doit conserver la preuve d’envoi d’informations critiques sur le compte, la sécurité, la facturation ou la modération. L’API des paramètres indique les groupes qui en contiennent.

<figure class="help-screenshot"><a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp" alt="Processus dans les paramètres des notifications en anglais : groupes entièrement ou partiellement obligatoires et comportement des canaux." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les mentions d’activation permanente signalent les messages qui peuvent être envoyés malgré la désactivation du groupe, notamment les e-mails obligatoires. <a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Paramètres → Notifications** sur mobile ou **Profil → Notifications** sur le web.
2. Lisez la note de chaque groupe. Un groupe entièrement obligatoire affiche **Toujours activé** au lieu d’un interrupteur. Un groupe mixte indique **Some messages in this group are always sent and cannot be switched off.**
3. Réglez séparément les groupes ou canaux facultatifs. Une notification obligatoire ignore l’interrupteur du groupe.
4. Gardez une adresse e-mail valide associée au compte pour les e-mails obligatoires. Ils ignorent l’interrupteur du canal Email : changement de mot de passe, échec de paiement, suppression programmée du compte ou retrait de contenu, par exemple.
5. Pour les notifications push et dans l’application, les interrupteurs des canaux s’appliquent aussi aux notifications obligatoires. Désactiver ces canaux peut empêcher leur réception sur ces canaux, sans bloquer les e-mails obligatoires.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profil du compte dosya en anglais : paramètres des notifications et commandes des messages obligatoires." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le statut d’activation permanente provient du catalogue du serveur pour le compte connecté. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La règle « toujours activé » concerne les types de notifications, pas tous les messages d’un groupe. Les groupes d’équipe, de partage et d’intégrations peuvent mêler notifications obligatoires et facultatives. Un groupe désactivé peut donc encore envoyer ses seules notifications obligatoires. Le serveur fournit ce profil dynamiquement, sans liste codée en dur dans les clients.

## Résultat attendu

Les paramètres distinguent les groupes entièrement obligatoires, partiellement obligatoires et facultatifs. Les notifications facultatives suivent vos choix de groupe et de canal. Les e-mails obligatoires peuvent arriver même si l’interrupteur principal Email est désactivé.

## Dépannage

**Un message est arrivé d’un groupe désactivé.** Vérifiez son objet et la note du groupe. Ce message est peut-être obligatoire et n’est donc pas soumis au réglage du groupe.

**Notification push obligatoire non reçue.** Refus du système, notifications push désactivées ou appareil non enregistré la bloquent. Consultez la boîte de réception ou vos e-mails. Corrigez séparément l’enregistrement de l’appareil.

**Aucun interrupteur à côté d’un groupe.** **Toujours activé** indique un groupe entièrement obligatoire, et non un problème de chargement.

## Guides associés

- [Configurer les sujets facultatifs en tenant compte des notifications obligatoires](/account/notification-preferences)
- [Consulter les notifications de sécurité](/account/security-notifications)
