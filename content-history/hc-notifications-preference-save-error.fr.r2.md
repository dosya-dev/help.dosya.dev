---
{
  "articleId": "hc-notifications-preference-save-error",
  "locale": "fr",
  "revision": 2,
  "title": "Résoudre un problème d’enregistrement des préférences de notification",
  "summary": "Après « Impossible d’enregistrer », réessayez de modifier un seul réglage de notification, vérifiez que la session est active, puis confirmez la valeur en la rechargeant depuis le serveur.",
  "category": "account",
  "articleSlug": "notifications-preference-save-error",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/groups.ts et tests d’échec des préférences. Aucun paramètre de compte en production n’a été modifié.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "erreur enregistrement préférences notifications",
    "paramètres de réception des notifications",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "77a62530a5016bb41ca937a9c0a8b3674a6e2ee3c2a77aa54edc65008c557cb3"
}
---
Une préférence de notification n’est enregistrée qu’après la réussite du PUT authentifié. Le message générique exact sur mobile est **Impossible d’enregistrer. Réessayez.** Sur le web, le titre de l’alerte est **Impossible d’enregistrer**.

<figure class="help-screenshot"><a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp" alt="Processus d’erreur : chargement initial, mise à jour partielle authentifiée, rétablissement de l’état précédent, relecture et inscription aux notifications push." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La valeur confirmée par le serveur est celle qui reste après avoir rouvert la page. <a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez le compte connecté et rouvrez les paramètres de notification. Si la page indique **Impossible de charger les paramètres.**, sélectionnez **Réessayer** avant toute modification.
2. Modifiez un seul interrupteur. N’utilisez pas de clé API : `/api/me/notifications` exige une session, car il modifie le comportement du compte, et non l’accès aux fichiers.
3. Si la valeur revient à son état précédent, rétablissez la connexion et vérifiez que la session n’a pas expiré. Réessayez ensuite une seule fois avec le même interrupteur.
4. Quittez l’écran et rouvrez-le. GET renvoie l’état effectif du serveur pour les 14 groupes, les consentements imbriqués et les trois canaux.
5. En cas d’échec de Push, vérifiez séparément l’autorisation du système et la prise en charge sur un appareil physique. L’inscription native peut échouer alors que le canal du compte est déjà enregistré.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Paramètres de notification du profil dosya pour vérifier la préférence confirmée par le serveur après un nouvel essai." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Après avoir résolu le problème d’enregistrement, rouvrez le paramètre du compte connecté. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

Le point de terminaison ignore les clés inconnues, regroupe les lignes de préférences et de canaux valides et consigne la mise à jour du profil dans le journal d’audit. Sans ligne stockée, les valeurs par défaut documentées s’appliquent. Une valeur rechargée peut donc être une valeur par défaut plutôt qu’une valeur stockée en base, mais régit bien l’envoi.

## Résultat attendu

Le réglage modifié persiste après rechargement des paramètres et régit les prochaines notifications concernées. Son enregistrement ne modifie aucun fichier, partage, rôle d’espace de travail ni ligne existante de la boîte de réception.

## Dépannage

**L’erreur de chargement persiste.** Reconnectez-vous ou vérifiez la connexion à l’API, puis appuyez sur **Réessayer**. Aucune modification n’est possible avant réception de la liste du serveur.

**Le message contient une erreur précise du serveur.** Résolvez d’abord ce problème. Sur mobile, `Error.message` s’affiche au lieu du message générique.

**Seul Push échoue encore.** Le réglage enregistré ne suffit pas sans jeton de plateforme. Rétablissez l’autorisation système et actionnez à nouveau Push sur un appareil physique avec une compilation configurée.

## Guides associés

- [Configurez vos préférences de notification depuis le début](/account/notification-preferences)
- [Consultez les notifications de sécurité](/account/security-notifications)
