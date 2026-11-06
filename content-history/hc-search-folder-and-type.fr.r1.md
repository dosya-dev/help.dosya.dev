---
{
  "articleId": "hc-search-folder-and-type",
  "locale": "fr",
  "revision": 1,
  "title": "Combiner un dossier et un filtre de type de fichier",
  "summary": "Combinez le fil d’Ariane d’un dossier actif, le type de la barre latérale Fichiers et la recherche locale, en sachant quand Images, Vidéos et Documents couvrent tout l’espace.",
  "category": "files",
  "articleSlug": "search-folder-and-type",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/files-params.ts, apps/web/src/lib/files-request.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication. Correction ciblée du libellé de recherche vérifiée le 2026-10-22 avec apps/web/src/pages/files.tsx et apps/web/src/components/library/library-view.tsx : les bibliothèques ont un texte indicatif propre au type ; le dossier ordinaire utilise Rechercher des fichiers. L’étape 4 nomme le champ de la vue actuelle sans prétendre qu’un même texte convient à toutes. La date de revue de l’article complet et les captures conservent leur périmètre d’origine. Aucune recherche en production effectuée.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "rechercher par dossier et type",
    "détails de recherche avancée de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "802316ca2bedc13689deaad0244d740d048e51e554049f0860c6b7a619a81759"
}
---
Les restrictions de dossier et de type relèvent de la page web **Fichiers**, pas des résultats de recherche globale. L’URL Fichiers contient explicitement le dossier, le filtre, la recherche et la page.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" alt="Processus dossier et type : accéder au dossier voulu par le fil d’Ariane, tenir compte des bibliothèques couvrant l’espace, vérifier le périmètre affiché et ouvrir seulement le résultat du bon périmètre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus dossier et type : accédez au dossier voulu par le fil d’Ariane, tenez compte des bibliothèques couvrant tout l’espace, vérifiez le fil d’Ariane ou le libellé tous les dossiers et n’ouvrez que le résultat du bon périmètre. <a class="workflow-map-full" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un filtre serveur ordinaire reste appliqué lors de la navigation entre dossiers. **Images**, **Vidéos** et **Documents** sont des bibliothèques couvrant volontairement tous les dossiers ; leur en-tête indique **Tous les dossiers**. L’ancien paramètre de dossier est conservé uniquement pour y revenir en quittant la bibliothèque.

## Étapes

1. Ouvrez **Fichiers** et accédez au dossier voulu par le fil d’Ariane.
2. Choisissez le type dans la barre latérale et lisez l’en-tête principal avant de supposer que le dossier limite encore la vue.
3. Pour **Images**, **Vidéos** ou **Documents**, acceptez le périmètre explicite **Tous les dossiers** ou revenez à **Tout** pour une vraie liste de dossier.
4. Saisissez une partie du nom dans le champ de la vue actuelle et attendez la mise à jour de l’URL après 300 ms.
5. Examinez ensemble le fil d’Ariane ou le libellé **Tous les dossiers** de la bibliothèque et la ligne latérale active.
6. Ouvrez le résultat seulement si le périmètre visible et le type de fichier correspondent à la tâche voulue.

Entrer dans **Supprimé** ou en sortir efface le dossier actif : les dossiers de la corbeille ont un sens différent. Ouvrir un groupe efface la sélection de dossier et le filtre, car les groupes sont des ensembles sans arborescence. Les pages sont réinitialisées à chaque changement de recherche ou de navigation.

## Résultat attendu

La liste reflète le périmètre nommé sur la page Fichiers. Une liste de dossier ordinaire se limite au dossier indiqué par le fil d’Ariane ; une bibliothèque de type indique bien qu’elle recherche dans tous les dossiers.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Filtrer la recherche par type de fichier](/files/search-file-type)
