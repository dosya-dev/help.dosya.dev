---
{
  "articleId": "hc-sessions-lost-device-response",
  "locale": "fr",
  "revision": 1,
  "title": "Sécuriser dosya après la perte d’un appareil connecté",
  "summary": "Depuis un appareil de confiance, sécurisez dosya après la perte d’un téléphone ou ordinateur : changez le mot de passe, révoquez les identifiants et vérifiez aussitôt la 2FA.",
  "category": "account",
  "articleSlug": "sessions-lost-device-response",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/pages/api/me/sessions/[id].ts. Le comportement des sessions en production n’a pas été testé. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts et apps/api/src/lib/kv-cache.ts. Les précisions sur la révocation au changement de mot de passe tiennent compte de la propagation dans les caches et du maintien des identifiants liés à l’appelant. La date de révision de l’article complet et les captures conservent leur portée initiale. Aucune action sur un compte en production. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/pages/api/me/password.ts. La vérification repose désormais sur la liste des sessions actualisée depuis l’appareil de confiance. Le rejet des requêtes n’est testé que sur un autre appareil disponible et contrôlé. L’accès à l’appareil perdu n’est pas nécessaire. La date de révision de l’article complet et les captures conservent leur portée initiale. Aucune action en production.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sessions et mesures après la perte d’un appareil",
    "Détails de la gestion des sessions actives",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 7,
  "sourceHash": "6aa2bbde5c71c38f9dbd2effb69f02d909e909d81c1dfdabc4df1ad611b557a7"
}
---
Utilisez un appareil que vous contrôlez encore. Changer le mot de passe conserve l’identifiant à l’origine de la demande et ceux du même appareil qui lui sont directement liés, révoque les autres identifiants web et mobiles et lance l’invalidation des caches. Une autre instance de traitement isolée ou un cache en périphérie peut brièvement conserver l’autorisation. Depuis l’appareil de confiance, actualisez **Profil → Sessions** et vérifiez l’absence de l’identifiant de l’appareil perdu. Si l’accès d’un autre appareil que vous contrôlez a aussi été révoqué, testez-y une nouvelle requête authentifiée une fois l’invalidation propagée. Ne présumez pas pouvoir accéder à l’appareil perdu pour ce test.

<figure class="help-screenshot"><a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp" alt="Schéma après perte d’un appareil : mot de passe modifié depuis un navigateur sûr, révocation des sessions, remplacement de la 2FA et effacement à distance." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Cet ordre préserve l’appelant de confiance, révoque les autres identifiants dosya, remplace le facteur perdu et traite séparément les copies locales sur l’appareil. <a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous depuis un navigateur de confiance. Si l’appareil perdu contenait votre application d’authentification, utilisez un code de récupération inutilisé.
2. Ouvrez **Profil → Mot de passe et 2FA → Changer le mot de passe**. Saisissez le mot de passe actuel, puis un nouveau d’au moins 8 caractères, différent de l’actuel.
3. Vérifiez le message **Password changed — Your password has been updated.**. dosya supprime les autres sessions web, révoque les autres identifiants mobiles et lance l’invalidation de leurs caches, tout en conservant l’appelant et ses identifiants locaux liés.
4. Ouvrez **Profil → Sessions**. S’il reste plusieurs identifiants, sélectionnez **Révoquer toutes les autres sessions** et attendez le message **Sessions revoked — You are now signed out everywhere else.**
5. Si le téléphone perdu servait à l’authentification, configurez son remplaçant et régénérez les codes de récupération après avoir confirmé l’accès.
6. Vérifiez les notifications de sécurité : mot de passe, sessions, connexions et adresse e-mail. Contactez l’assistance si un changement d’identité ne vient pas de vous.
7. Utilisez les outils du fabricant pour verrouiller l’appareil et effacer ses fichiers locaux à distance. dosya ne peut pas effacer l’appareil.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Page des sessions actives : deux lignes Unknown device, mentions Firefox et Brisbane, un badge Current et le bouton Revoke all other sessions." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La page affiche un bouton de révocation groupée au-dessus de deux identifiants de navigateur. Celui du bas porte la mention Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La révocation ne retire pas les fichiers déjà téléchargés sur l’appareil perdu. Une fois l’invalidation des caches propagée, le cookie supprimé ou le jeton révoqué ne peut plus autoriser de nouvelle requête authentifiée.

## Résultat attendu

L’appelant de confiance et ses identifiants locaux directement liés restent connectés. Les autres identifiants web et mobiles sont révoqués et absents de la liste des sessions actualisée sur l’appareil de confiance. Une fois l’invalidation des caches propagée, ils ne peuvent plus autoriser de nouvelles requêtes. Aucun test sur l’appareil perdu n’est requis. La 2FA de remplacement fonctionne. Après régénération, les anciens codes de récupération ne donnent plus accès au compte.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Révoquer les autres sessions](/account/revoke-other-sessions)
