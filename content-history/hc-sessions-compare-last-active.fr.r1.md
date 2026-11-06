---
{
  "articleId": "hc-sessions-compare-last-active",
  "locale": "fr",
  "revision": 1,
  "title": "Comparer les dates de dernière activité des sessions",
  "summary": "Comparez la création des sessions web à la dernière utilisation sur mobile pour identifier les appareils sans confondre ancienneté et activité en cours dans dosya.",
  "category": "account",
  "articleSlug": "sessions-compare-last-active",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/lib/auth.ts. Le comportement des sessions en production n’a pas été testé. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts et apps/api/src/lib/kv-cache.ts. Interprétation corrigée de « active now » : formatTimeAgo renvoie aussi ce libellé pour les lignes non actuelles datant de moins de 60 secondes. « Actuelle » identifie l’appelant. La date de révision de l’article complet et les captures existantes conservent leur portée initiale. Aucune action n’a été effectuée sur un compte en production.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sessions comparer dernière activité",
    "détails de gestion des sessions actives",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "aaa99e4851149b3cbf49e0ad1503325e5d77b74e67d76f0d26fc4b6b4ec1d040"
}
---
L’ancienneté affichée dans **Sessions actives** ne mesure pas toujours la dernière activité. Pour le navigateur, elle part de la création de la session. Sur mobile, elle part de la dernière utilisation enregistrée ou, à défaut, de la création. L’identifiant actuel porte toujours la mention **active now**.

<figure class="help-screenshot"><a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp" alt="Schéma des sessions : création web, dernière utilisation mobile, mention « active now » et passage à une date après sept jours." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Pour comparer les dates, repérez d’abord **Actuelle**, puis interprétez l’ancienneté des sessions web et mobiles selon leurs champs serveur respectifs. <a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Sessions** et repérez le badge **Actuelle** avant de comparer les anciennetés.
2. Les lignes web indiquent le navigateur, le lieu et l’IP enregistrés, puis l’ancienneté. Les lignes mobiles affichent **dosya.dev app** et l’ancienneté, sans les champs de localisation web.
3. Utilisez **Actuelle** pour identifier l’identifiant utilisé pour cette requête. **active now** ne suffit pas : ce libellé apparaît aussi pour une session web non actuelle créée depuis moins d’une minute ou un jeton mobile dont l’activité enregistrée date de moins d’une minute.
4. Interprétez l’ancienneté web comme le temps écoulé depuis la création de la session. Elle ne change pas à chaque clic : une ancienne session peut donc encore servir.
5. Sur mobile, hors session actuelle, l’ancienneté part de la dernière utilisation enregistrée du jeton ou, à défaut, de la connexion.
6. Comparez avec votre historique de connexion et le type d’appareil. Les sessions web expirent après 30 jours. Les jetons d’accès mobiles durent 1 heure et peuvent être renouvelés dans une période de 60 jours, sauf révocation.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sessions actives : deux lignes « Unknown device », Firefox, Brisbane, adresses IP et « active now » ; la seconde porte « Current »." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La liste affiche Firefox, Brisbane, une adresse IP et « active now » pour chacune des deux sessions web. La seconde porte aussi la mention « Current ». <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La durée est arrondie à l’unité inférieure (minute, heure ou jour), puis remplacée par une date après sept jours. Actualisez avant de fonder une décision de sécurité sur une valeur proche d’un seuil.

## Résultat attendu

Vous savez interpréter chaque ancienneté sans confondre création d’une session web et activité continue. Si une ligne reste inconnue, traitez-la comme un identifiant inconnu : changez le mot de passe et révoquez les autres sessions.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Révoquer les autres sessions](/account/revoke-other-sessions)
