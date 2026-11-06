---
{
  "articleId": "hc-api-list-files-pagination",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir les pages de fichiers renvoyées par l’API REST",
  "summary": "Parcourez les pages de fichiers REST de 1 à total_pages, respectez la taille de page de 10 à 500 et évitez de traiter des fichiers en double si les données changent.",
  "category": "developers",
  "articleSlug": "api-list-files-pagination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 avec apps/api/src/pages/api/files/index.ts, apps/api/src/lib/paging.ts, apps/api/src/lib/listing/folder-listing-core.ts et src/pages/developer/api.astro. Production : aucun nouvel échantillon de pagination numérique réelle n’a encore été contrôlé après cette réécriture.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API pagination de la liste des fichiers",
    "processus de lecture de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "722da09bba46cefd9876ca24d82b2c08bd50888cf0bf0f086459b594e6eaffbc"
}
---
Les listes de fichiers ont des pages numérotées avec décalage. `GET /api/files` ne fournit ni jeton de continuation, ni curseur, ni valeur de page suivante à conserver.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" alt="Quatre panneaux : fixer une requête de liste, lire la pagination numérique, parcourir les pages jusqu’à total_pages, puis rapprocher les identifiants uniques des fichiers après le parcours." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : fixer une requête de liste, lire les métadonnées de pagination numérique, parcourir les pages jusqu’à total_pages, puis rapprocher les identifiants uniques des fichiers après le parcours. <a class="workflow-map-full" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Requête et réponse

Appelez `GET /api/files?workspace_id=wks_…&folder_id=fld_…&page=1&per_page=100`. Omettez `folder_id` pour la racine de l’espace de travail. `page` vaut 1 par défaut. `per_page` vaut 100 par défaut et est automatiquement borné entre 10 et 500. Les pages sont plafonnées à 10 000 000, les fractions arrondies à l’entier inférieur et les valeurs mal formées remplacées sans risque.

La réponse contient `folders`, `files` paginé, `breadcrumbs`, les valeurs résolues de `workspace_id` et `folder_id`, `can_lock`, `can_hide`, `folder_view_only` et `pagination`.

## Étapes

1. Gardez les mêmes paramètres d’espace de travail, de dossier, de filtre, de recherche et de tri durant le parcours. Choisissez `per_page` entre 10 et 500.
2. Demandez `page=1`, exigez `ok:true` et notez `pagination.page`, `per_page`, `total_files` et `total_pages`.
3. Traitez chaque élément de `files` par son `id` stable. Le tableau `folders` décrit les dossiers : il n’entre pas dans le compte des pages de fichiers.
4. Incrémentez le numéro de page et répétez la même requête jusqu’à ce que la page renvoyée égale `pagination.total_pages`.
5. Dédupliquez les identifiants de fichiers. Évitez les importations, déplacements ou suppressions simultanés si le parcours doit produire un export stable.
6. Rapprochez le nombre d’identifiants uniques traités des résultats visibles. Conservez tout échec de page 403, 404, 429 ou 503 pour la reprise.

## Détails de pagination

`pagination.total_files` compte les fichiers, pas les dossiers. `total_pages` vaut au moins 1 même sans fichier correspondant. Cette pagination par limite et décalage peut déplacer des lignes entre les pages lors de mutations. Dédupliquer par identifiant évite le double traitement, sans reconstituer un instantané historique.

Le point de terminaison prend en charge les ETags de réponse. Une requête conditionnelle peut renvoyer HTTP 304 si la liste sérialisée n’a pas changé.

Utilisez une clé **Read only** ou **Accès total** avec REST activé et un rôle disposant de `access_files`. Une clé **Importation uniquement** est refusée avec `This credential's scope is 'upload' and cannot perform GET /api/files`. Les clés avec ancrage de dossier ne peuvent pas utiliser cette route REST.

## Résultat attendu

Le client parcourt les pages 1 à `total_pages`, traite une fois chaque identifiant de fichier visible pour la requête choisie et n’attend jamais un champ de continuation que l’API ne renvoie pas.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour la pagination des fichiers : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Parcourir les pages de fichiers renvoyées par l’API REST » : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Lister les fichiers avec l’API](/developers/api-list-files)
- [Traiter les erreurs de l’API](/developers/api-errors-pagination)
