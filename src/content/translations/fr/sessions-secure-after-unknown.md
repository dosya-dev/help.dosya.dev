---
{
  "articleId": "hc-sessions-secure-after-unknown",
  "locale": "fr",
  "revision": 1,
  "title": "Sécurisez votre compte après une session inconnue",
  "summary": "Face à une session dosya inconnue, conservez les preuves, changez le mot de passe, révoquez les autres identifiants et vérifiez la sécurité de votre identité.",
  "category": "account",
  "articleSlug": "sessions-secure-after-unknown",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/lib/notifications/catalog.ts. Comportement des sessions en production non testé. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts et apps/api/src/lib/kv-cache.ts. Précisions sur la portée du changement de mot de passe : maintien des identifiants liés à l’appelant et propagation dans les caches. La date de révision de l’article complet et les captures existantes conservent leur portée initiale. Aucune action effectuée sur un compte en production.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "sécuriser les sessions après une session inconnue",
    "vérification des sessions et de la sécurité du compte",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "d65ccc711691b76c4ed20fee226683540b6b7f1764c4b2ca2a00dcfcce86e53b"
}
---
Une session inconnue peut signaler un cookie actif ou un jeton de renouvellement mobile compromis. Sur un appareil fiable, conservez la notification ou les détails de la session avant de retirer l’accès.

<figure class="help-screenshot"><a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp" alt="Parcours après une session inconnue : informations sur l’appareil et l’adresse IP, changement de mot de passe, révocation groupée et vérification 2FA." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Conservez d’abord les détails de la ligne suspecte, puis révoquez les autres identifiants et vérifiez les changements d’identité et de facteurs d’authentification. <a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp">Ouvrez la capture en grand format</a>.</figcaption></figure>

## Étapes

1. Relevez les libellés de l’appareil et du navigateur ou de l’application, le lieu ou l’adresse IP s’ils sont indiqués, et l’ancienneté affichée sur la ligne inconnue. Gardez tout e-mail **New sign-in from …** : il précise l’heure exacte et le contexte.
2. Vérifiez si un VPN, un voyage, un autre profil de navigateur ou une application récemment réinstallée l’explique. Une ville familière ne suffit pas à écarter l’incident.
3. Ouvrez **Profil → Mot de passe et 2FA → Changer le mot de passe**. Choisissez un mot de passe différent de l’actuel, d’au moins 8 caractères.
4. Le changement préserve votre identifiant actuel et les identifiants locaux qui lui sont directement liés, révoque les autres identifiants web et mobiles et lance l’invalidation des caches. Vérifiez le message **Mot de passe modifié**. Une autre instance de traitement isolée ou un cache en périphérie peut brièvement maintenir l’autorisation. Une fois l’invalidation propagée, testez un autre appareil sous votre contrôle avec une nouvelle requête authentifiée.
5. Ouvrez **Profil → Sessions** et utilisez **Révoquer toutes les autres sessions** si une ligne inattendue reste présente.
6. Consultez **Profil → Identité** pour les avis de changement d’adresse e-mail et **Mot de passe et 2FA** pour tout changement inattendu de méthode ou toute régénération des codes de récupération.
7. Contactez l’assistance si l’adresse e-mail du compte a changé, si vous ne pouvez pas vérifier votre appareil actuel ou si l’activité suspecte continue.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Écran Active sessions : deux lignes Firefox Unknown device, Brisbane, adresses IP, activité en cours et marqueur Current sur la ligne du bas." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La liste capturée montre le navigateur, la ville, l’IP, le texte d’activité et le marqueur Current, qui permettent de comparer les deux identifiants. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrez la capture en grand format</a>.</figcaption></figure>

Changer le mot de passe n’efface pas les données déjà téléchargées par un intrus et n’annule ni modifications ni partages de fichiers. Si l’identifiant a eu le temps d’être utilisé, examinez à part l’activité de l’espace de travail.

## Résultat attendu

Une fois l’invalidation des caches propagée, seuls l’identifiant web ou mobile fiable et les identifiants locaux directement liés restent actifs. Les paramètres du mot de passe et de la 2FA reflètent vos choix. Les e-mails de sécurité obligatoires retracent les mesures prises. Signalez tout problème de contrôle des données avec les preuves conservées : appareil, IP et horodatage.

## Guides associés

- [Vérifiez les sessions actives](/account/sessions)
- [Signalez une activité suspecte](/account/suspicious-activity)
