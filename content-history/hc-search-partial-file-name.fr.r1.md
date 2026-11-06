---
{
  "articleId": "hc-search-partial-file-name",
  "locale": "fr",
  "revision": 1,
  "title": "Trouver un fichier avec une partie de son nom",
  "summary": "Recherchez une partie stable du nom, comprenez la recherche sans distinction de casse et le seuil de deux caractères dans l’en-tête, puis vérifiez les candidats avec les métadonnées.",
  "category": "files",
  "articleSlug": "search-partial-file-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/lib/search/match.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "rechercher une partie du nom de fichier",
    "détails de recherche avancée de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "879ba0b01efd49067ef18fe606d8c24b294eb591f87c46ba847fab083dc9411e"
}
---
Utilisez la partie du nom la moins susceptible de changer : code de projet, nom peu courant ou segment de date. dosya trouve ce texte n’importe où dans le nom, sans nécessiter de caractères génériques.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" alt="Processus par nom partiel : choisir une partie distinctive, saisir au moins deux caractères, limiter aux fichiers, comparer les métadonnées et vérifier le dossier parent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de recherche par nom partiel : choisissez une partie distinctive du nom de fichier, saisissez au moins deux caractères, limitez aux fichiers, comparez les métadonnées et vérifiez le dossier parent. <a class="workflow-map-full" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La recherche de fichiers dans l’en-tête attend au moins deux caractères, hors espaces de début et de fin, puis 250 ms avant de demander les résultats. La recherche SQL porte sur une portion de texte, sans tenir compte de la casse. Les signes pourcentage et soulignement sont traités comme du texte, pas comme des caractères génériques.

## Étapes

1. Avant de chercher une partie du nom, vérifiez l’espace de travail actif et choisissez un fragment distinctif d’au moins deux caractères.
2. Saisissez ce fragment sans les suffixes temporaires de conflit dont vous n’êtes pas sûr.
3. Choisissez le groupe de résultats **Fichiers** ou ouvrez la page complète si le menu compact est trop court.
4. Ajoutez `ext:_type_` au début ou à la fin uniquement si vous connaissez l’extension.
5. Comparez le nom, la taille, l’auteur de l’importation et la date de création des fichiers candidats.
6. Ouvrez le dossier parent et les détails de la visionneuse avant de modifier ou partager le fichier choisi.

Une recherche d’un caractère dans l’en-tête n’appelle pas l’API des fichiers, même si des suggestions de navigation statiques peuvent s’afficher. Le menu compact limite les résultats à cinq fichiers et trois dossiers. Utilisez la page complète si ces limites masquent des candidats possibles.

## Résultat attendu

La recherche partielle donne un petit ensemble de candidats pertinents. Le fichier voulu est confirmé par son dossier et ses métadonnées, pas uniquement par le fragment du nom.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Filtrer la recherche par type de fichier](/files/search-file-type)
