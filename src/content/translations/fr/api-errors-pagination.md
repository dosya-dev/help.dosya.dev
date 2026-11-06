---
{
  "articleId": "hc-api-errors-pagination",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les erreurs et la pagination de l’API REST",
  "summary": "Traitez les résultats paginés sans omettre de fichiers, classez les erreurs de l’API dosya selon l’état et le corps, et ne relancez que les opérations répétables sans risque.",
  "category": "developers",
  "articleSlug": "api-errors-pagination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/paging.ts et src/pages/developer/api.astro. En production : le processus réécrit de gestion des erreurs et de pagination n’a pas encore été comparé aux réponses réelles.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "erreurs et pagination API",
    "processus de fichiers API REST",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1fb18880cb47b46482b7657bc5d8b4260b6a916e90af7443f899ea4d2edab84b"
}
---
Un client fiable distingue l’état de pagination, les erreurs d’authentification, les refus d’autorisation, les conflits et les limites temporaires. dosya n’utilise pas de jeton de continuation pour les listes de fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" alt="Quatre volets : demander la page 1, avancer selon total_pages, classer l’erreur avec ses en-têtes et rapprocher les ID de fichiers uniques après des tentatives sans risque." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : demander la page 1, avancer selon total_pages, classer l’erreur avec ses en-têtes et rapprocher les ID de fichiers uniques après des tentatives sans risque. <a class="workflow-map-full" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Modèle de réponse

Le JSON de réussite contient normalement `ok:true`. Les échecs utilisent normalement `{ "ok":false, "error":"…" }`. Les erreurs structurées comme `folder_locked` peuvent ajouter des champs. Gardez l’état HTTP et le corps d’erreur complet dans des journaux expurgés des données sensibles.

`GET /api/files` utilise `page` et `per_page`. L’objet `pagination` de la réponse fournit `page`, `per_page`, `total_files` et `total_pages`.

## Étapes

1. Demandez la page 1 avec un espace de travail, dossier, filtre, tri et `per_page` stables. Gardez ces paramètres inchangés pour ce parcours.
2. Traitez chaque fichier par `id`, stockez le numéro de page courant et lisez `pagination.total_pages` dans la même réponse.
3. Incrémentez `page` jusqu’à ce que le numéro de la page traitée égale `total_pages`. Ne cherchez pas de champ cursor, continuation ou `next_page`.
4. En cas d’échec, consignez l’état, `error`, `Retry-After` et les en-têtes de limite de fréquence des requêtes, sans le jeton au porteur.
5. Pour les réponses 429 et 503 réessayables, attendez le délai `Retry-After` avant de relancer la requête. Répétez GET, HEAD ou une partie multipart selon le contrat documenté, mais vérifiez l’état avant de répéter une mutation.
6. Rapprochez les ID de fichiers traités en fin de parcours. Gardez visibles les échecs non résolus au lieu de marquer toute la page comme terminée.

## Règles d’état et de délai

401 `Invalid or expired API key` demande de vérifier l’identifiant ou son expiration. Une erreur temporaire de recherche d’authentification renvoie plutôt 503 `Service temporarily unavailable` avec `Retry-After: 5`. Un 403 peut venir de la portée, de l’interface, d’une restriction à un espace de travail, du rôle, d’un verrou ou d’une autre règle d’accès. Un 404 peut cacher volontairement une ressource masquée ou hors périmètre. Un 409 signale un conflit d’état. Le corps d’un 429 indique `Too many requests`.

La plupart des réponses API exposent `X-RateLimit-Limit`, `X-RateLimit-Remaining` et `X-RateLimit-Reset`. La consultation authentifiée des listes de fichiers dispose de 600 requêtes par minute par utilisateur, sous le contrôle IP de 600 requêtes par 60 secondes. Le trafic REST général et l’initialisation d’importation ont 300 requêtes par minute par utilisateur. Un plafond inférieur de forfait ou de clé peut s’appliquer avant.

La pagination par décalage permet aux ajouts et suppressions en cours de parcours de décaler les pages suivantes. Suspendez les mutations simultanées pour un export stable. Si c’est impossible, éliminez les doublons par ID de fichier.

## Résultat attendu

Chaque page numérotée est traitée au plus une fois par parcours, chaque ID de fichier est rapproché. Les requêtes réessayables sont relancées après le délai du serveur, tandis que les refus définitifs restent à traiter.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Référence « Gérer les erreurs et la pagination de l’API REST » : sélecteur de droits de clé API dosya montrant les accès accordés à une intégration." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Référence « Gérer les erreurs et la pagination de l’API REST » : sélecteur de droits de clé API dosya montrant les accès accordés à une intégration. <a href="/screenshots/api-key-permission-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
- [Portées des clés API](/developers/api-key-scopes)
