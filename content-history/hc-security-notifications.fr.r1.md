---
{
  "articleId": "hc-security-notifications",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les notifications de sécurité",
  "summary": "Interprétez les alertes de sécurité obligatoires de dosya, vérifiez l’appareil et la localisation, réagissez aux changements de mot de passe, de session, de 2FA ou de codes de récupération.",
  "category": "account",
  "articleSlug": "security-notifications",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources dans apps/api/src/lib/auth-login.ts, apps/api/src/lib/notifications/failed-attempts.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/security-login.ts et apps/api/src/lib/notifications/notify.ts. Aucun événement de sécurité n’a été déclenché en production.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "notifications de sécurité",
    "confidentialité et accès au compte",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe5546a51a4a2bed968b76031e10b1f9bfcbcb945e142b7b3cc892094f0e336d"
}
---
Les alertes couvrent les connexions sur un nouvel appareil, le franchissement de seuils d’échecs de connexion, les changements de mot de passe, d’adresse e-mail ou de 2FA, les nouveaux codes de récupération et la révocation de sessions. La plupart sont obligatoires : l’e-mail reste imposé, même si les préférences de notification sont désactivées. Exception : la révocation d’une seule session passe par l’application et les notifications push, sans e-mail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/security-notifications-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes : Notifications et Profile → Security, comparaison des indices, activité reconnue ou suspecte, puis actualisation ou réouverture." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Les cartes comparent l’appareil, l’heure et la localisation, puis distinguent l’activité reconnue de l’activité suspecte avant de vérifier le résultat enregistré. <a class="workflow-map-full" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez la notification et comparez son titre exact et son heure à votre action. L’e-mail signalant un nouvel appareil indique la ville, le pays, l’adresse IP, le navigateur, le système d’exploitation et l’horodatage absolu.
2. Prenez la localisation comme un indice, pas une preuve. VPN, opérateurs mobiles, passerelles d’entreprise et bases IP peuvent situer ailleurs une connexion légitime.
3. Pour **New sign-in from …**, utilisez **Review sessions**. Si vous ne reconnaissez pas la connexion, utilisez **Changer le mot de passe**, puis vérifiez les sessions restantes.
4. Une alerte d’échecs est émise au franchissement d’un seuil de blocage des connexions. Le premier seuil pour le mot de passe est de 5 échecs pour un même compte et une même IP tant que leur compteur d’une heure reste actif. Il bloque cette paire pendant 15 minutes. L’alerte indique la durée mesurée des échecs dans le journal d’audit et n’utilise **15 minutes** que si cette recherche ne fournit pas d’heure de début. Elle précise que personne n’a accédé au compte. Activez l’authentification à deux facteurs si ces tentatives ne sont pas les vôtres.
5. Les alertes de changement de mot de passe indiquent que toutes les autres sessions ont pris fin. Celles de changement d’adresse e-mail distinguent demande et modification effective. L’alerte de modification effective précise que l’ancienne adresse ne permet plus de se connecter.
6. En cas d’activation ou de désactivation inattendue de la 2FA, de nouveaux codes de récupération ou de révocation de session, sécurisez le mot de passe et la session actuelle, puis contactez l’assistance.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Page Profile Identity : Password and 2FA, Sessions et Notifications dans la barre latérale, à côté des informations du compte connecté." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre les rubriques de sécurité dans la navigation à gauche, à côté du nom du compte, de l’adresse e-mail vérifiée et des informations d’adhésion. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

Une alerte obligatoire peut aussi apparaître dans l’application et par notification push selon les canaux prévus dans le catalogue, sans garantie de réception. Les préférences ne peuvent pas désactiver le canal e-mail de sécurité.

## Résultat attendu

Une action reconnue correspond à l’appareil, à l’heure et aux modifications du compte signalés. Sinon, le mot de passe est changé, les autres identifiants révoqués, la 2FA vérifiée et une demande d’assistance créée au besoin. Les e-mails de sécurité obligatoires n’ont pas de commande de désabonnement et précisent le motif de leur envoi. La révocation courante d’une seule session reste visible sur ses canaux activés hors e-mail.

## Guides associés

- [Modifier le profil et les paramètres du compte](/account/profile-settings)
- [Examiner les sessions actives](/account/sessions)
