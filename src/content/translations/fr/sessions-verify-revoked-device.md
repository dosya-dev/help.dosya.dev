---
{
  "articleId": "hc-sessions-verify-revoked-device",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier qu’une session révoquée est fermée",
  "summary": "Confirmez qu’un identifiant dosya révoqué, web ou mobile, disparaît et qu’une nouvelle requête authentifiée est refusée une fois l’invalidation du cache propagée.",
  "category": "account",
  "articleSlug": "sessions-verify-revoked-device",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du code source dans apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/lib/mobile-auth.ts. Le comportement des sessions en production n’a pas été testé. Correction ciblée du texte vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts et apps/api/src/lib/kv-cache.ts. La vérification de la révocation tient compte de la propagation de l’invalidation du cache, sans promettre un refus dès la requête suivante. La date de revue de l’article complet et les captures existantes conservent leur portée initiale. Aucune action sur un compte de production n’a été effectuée.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sessions vérifier appareil révoqué",
    "Détails de gestion des sessions actives",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "bdfd6ad48d04b87c03cb6b3d06330b9d43b87c23ea0ce7b02eeea9f76f9e3959"
}
---
La révocation supprime la session web de la liste ou marque la famille de jetons mobiles comme révoquée, puis lance l’invalidation du cache d’authentification associé. Une autre instance de traitement isolée déjà active ou un cache en périphérie peut brièvement conserver l’autorisation. L’identifiant utilisé pour la requête ne peut pas être la cible.

<figure class="help-screenshot"><a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp" alt="Schéma de vérification de la révocation : actualisation des sessions, requête authentifiée sur l’appareil révoqué, puis échec d’authentification." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Pour confirmer la révocation, vérifiez à la fois l’absence de la ligne ciblée et le refus d’une requête par le serveur. Un écran déjà affiché peut rester visible. <a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sur l’appareil de confiance, rechargez **Profil → Sessions** après la révocation. Vérifiez que la ligne ciblée a disparu.
2. Si vous avez utilisé **Révoquer toutes les autres sessions**, vérifiez que **Actuelle** reste dans la liste. Les extensions liées à l’appareil appelant peuvent aussi y rester : elles représentent le même appareil.
3. Sur l’appareil révoqué, actualisez une page privée ou tentez une autre action authentifiée. Un écran déjà affiché peut rester visible jusqu’au contact avec le serveur. Cela ne signifie pas que l’accès est maintenu.
4. Une fois l’invalidation du cache propagée, une nouvelle requête authentifiée utilisant l’identifiant révoqué doit entraîner une demande de connexion ou un refus d’authentification. Un téléphone révoqué perd sa famille de jetons, dont les identifiants liés à l’extension Files.
5. Consultez la notification **A session was signed out** dans l’application ou via une notification push. Elle décrit la cible par son navigateur et son système d’exploitation enregistrés, son ancienneté et sa localisation, ou à défaut son IP. Cet événement courant n’est pas envoyé par e-mail.
6. Si une ligne réapparaît après une nouvelle connexion, comparez son nouvel horodatage. Une connexion légitime crée un nouvel identifiant.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Page des sessions actives : deux lignes « Unknown device », un badge « Current » et le bouton « Revoke all other sessions »." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La liste illustrée présente deux identifiants Firefox sous la commande de révocation groupée, avec leur localisation, leur IP et leur activité actuelle. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Une fois l’invalidation du cache propagée, la révocation bloque l’accès au serveur, sans supprimer les contenus déjà en cache ou téléchargés sur cet appareil. Si leur présence locale vous préoccupe, utilisez l’effacement à distance de l’appareil.

## Résultat attendu

L’entrée révoquée ne figure plus dans la liste actualisée. Une fois l’invalidation du cache propagée, l’ancien identifiant ne permet plus d’effectuer de requête authentifiée. Une nouvelle connexion est requise. La notification pour un seul appareil décrit l’identifiant révoqué, pas l’appareil de confiance à l’origine de l’action. Une révocation groupée indique le nombre total d’appareils.

## Guides associés

- [Consulter les sessions actives](/account/sessions)
- [Révoquer les autres sessions](/account/revoke-other-sessions)
