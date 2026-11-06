---
{
  "articleId": "hc-search-clear-stale-filters",
  "locale": "fr",
  "revision": 1,
  "title": "Effacer les anciens filtres de recherche",
  "summary": "Réinitialisez l’onglet des résultats, retirez la syntaxe ext, effacez la recherche et distinguez la recherche globale des filtres de Fichiers pour supprimer les vraies restrictions web.",
  "category": "files",
  "articleSlug": "search-clear-stale-filters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/pages/files.tsx. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "effacer les anciens filtres de recherche",
    "détails de recherche avancée de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a0f603586eb9e825de0bae4c140bde1db0fd485cfb0dc6b6988f3fa36e852d83"
}
---
dosya propose deux surfaces de recherche distinctes. L’en-tête et `/search` interrogent l’espace de travail actif ; la barre de recherche de **Fichiers** peut aussi se trouver dans une vue de dossier, de filtre latéral ou de groupe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" alt="Processus de réinitialisation : revenir à Tout, effacer et remplacer la recherche, réinitialiser la vue latérale Fichiers, puis relancer dans l’espace voulu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de réinitialisation : revenez à Tout, effacez et remplacez la recherche, réinitialisez la vue latérale Fichiers, puis relancez la recherche dans l’espace voulu. <a class="workflow-map-full" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La page de résultats n’a que les onglets **Tout**, **Fichiers**, **Dossiers**, **Partagés** et **Demandes de fichiers**. Le type peut être écrit dans la recherche avec `ext:pdf` ; cette page n’a pas de filtres de date ou de dossier. Dans Fichiers, le fil d’Ariane, la sélection latérale, le groupe et le champ de recherche sont des restrictions distinctes.

## Étapes

1. Dans les résultats, choisissez **Tout** pour qu’un onglet de catégorie ne masque pas un type valide.
2. Retirez `ext:_type_` au début ou à la fin si vous ne voulez plus cette restriction d’extension.
3. Videz entièrement le champ, puis saisissez le nouveau nom sans guillemets ni ancien suffixe.
4. Si vous utilisez **Fichiers**, videz son champ **Rechercher des fichiers…** et examinez le fil d’Ariane, le groupe et la ligne latérale active.
5. Choisissez **Tout** dans la barre latérale Fichiers, ou **Afficher tous les fichiers** si une autre vue de contenu ou de statut reste active.
6. Relancez la recherche sans ces restrictions dans l’espace voulu et vérifiez les compteurs avant d’ouvrir un élément.

Un élément `ext:` ignore la casse, accepte un point facultatif et doit contenir 1 à 16 lettres ou chiffres. Seuls ceux au début ou à la fin sont interprétés comme filtres. Changer d’onglet modifie l’affichage local ; cela ne lance pas de recherche plus large dans l’espace de travail.

## Résultat attendu

La recherche suivante reflète uniquement le nouveau texte et l’espace de travail actif. Toute restriction restante de dossier ou de type est visible dans le fil d’Ariane ou la barre latérale Fichiers, au lieu d’être attribuée à un filtre imaginaire de la page de résultats.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Filtrer la recherche par type de fichier](/files/search-file-type)
