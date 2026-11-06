---
{
  "articleId": "hc-clear-file-filters",
  "locale": "fr",
  "revision": 1,
  "title": "Effacer les filtres qui masquent des fichiers",
  "summary": "Effacez la recherche, les filtres latéraux, les vues de groupes et les filtres de date ou dossier de la carte pour retrouver la liste de fichiers voulue dans dosya sur le web.",
  "category": "files",
  "articleSlug": "clear-file-filters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts, apps/web/src/components/files-sidebar.tsx et apps/web/src/components/map-filter-panel.tsx le 2026-10-14 ; les filtres en production n’ont pas été modifiés.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "effacer les filtres de fichiers",
    "recherche tri et vues",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "8912fc2e24b1db55120b350e26b5a151cd11ff3e2b291a666a4c738a07d598d7"
}
---
La page web Fichiers gère séparément la recherche, le dossier, le filtre latéral et le groupe. Aucun bouton ne les efface tous : retirez ce qui masque l’élément en conservant le périmètre encore nécessaire.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" alt="Processus pour retrouver les fichiers : effacer la recherche, choisir Tout, naviguer entre dossiers, réinitialiser les pages et utiliser Effacer sur la carte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Retirez chaque restriction séparément, puis comparez le dossier actuel et les paramètres de l’URL avant de conclure qu’un fichier manque. <a class="workflow-map-full" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez d’abord le fil d’Ariane. Si le mauvais dossier est ouvert, choisissez le niveau voulu ou **Dossier racine**. La navigation conserve le texte de recherche et le filtre de type : poursuivez les vérifications.
2. Videz le champ **Rechercher des fichiers…**. La page attend 300 millisecondes avant d’appliquer la recherche vide et rétablit automatiquement la page 1.
3. Dans la barre latérale, choisissez **Tout** pour quitter **Documents**, **Vidéos**, **Images**, **Partagés**, **Supprimé** ou **Masqué** et fermer une vue de groupe active. **Tout** conserve le dossier et la recherche actuels. Entrer dans **Supprimé** ou en sortir ramène à la racine de la vue : les identifiants des dossiers supprimés ont un sens distinct.
4. Vérifiez que l’URL ne contient plus de valeur q, filter ou group indésirable. Le dossier est représenté séparément : conservez-le ou retirez-le selon le périmètre voulu.
5. Ne réinitialisez pas la disposition, la taille des vignettes, les colonnes ou le tri, sauf pour changer la présentation : ce sont des préférences de vue, pas des filtres.
6. Si l’élément masqué était sur **Carte**, utilisez son bouton **Effacer**. Sur la carte, **Effacer** retire le dossier sélectionné, **De** et **À**, mais laisse **Afficher les positions approximatives** inchangé.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Résultats de recherche Fichiers de dosya : champ de recherche, liste actuelle et commandes pour retirer les restrictions d’affichage." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Effacez la recherche par nom dans cette zone de résultats, puis utilisez **Tout** et le fil d’Ariane si un filtre latéral ou un dossier restreint encore la vue. <a href="/screenshots/search-files-results-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La liste Fichiers affiche le dossier choisi sans recherche, groupe ni filtre latéral actif. Les changements de recherche, de filtre et de dossier réinitialisent la pagination : la première page s’affiche. Effacer ces réglages ne modifie aucune donnée, ne restaure pas de fichier supprimé, ne déverrouille pas les fichiers protégés et ne révèle rien hors de l’arborescence attribuée au membre.

## Dépannage

- **Des fichiers manquent encore après Tout.** Videz **Rechercher des fichiers…**, vérifiez le fil d’Ariane et si l’élément est supprimé, masqué ou entièrement verrouillé.
- **Des dossiers restent pendant une recherche.** C’est normal. La recherche par nom filtre les lignes de fichiers directs ; les dossiers sont chargés séparément.
- **Le résultat indique Aucun fichier ne correspond à votre recherche.** Effacez ou modifiez la recherche par nom. Si le chargement est impossible, utilisez **Réessayer** sous **Impossible de charger ce dossier.**
- **Un repère reste masqué après Effacer.** Activez **Afficher les positions approximatives** si l’élément n’a qu’une position liée à l’origine de l’importation.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Organiser les fichiers](/files/organize-files)
