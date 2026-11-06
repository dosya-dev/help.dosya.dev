---
{
  "articleId": "hc-sort-files",
  "locale": "fr",
  "revision": 1,
  "title": "Trier les fichiers par nom, taille ou date",
  "summary": "Triez la vue Fichiers avec les six choix de la barre d’outils ou une colonne visible, comprenez le sens au premier clic et vérifiez l’ordre sans modifier les fichiers stockés.",
  "category": "files",
  "articleSlug": "sort-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/web/src/lib/list-sort.ts, apps/api/src/lib/list-sort.ts et apps/web/src/lib/file-columns.tsx le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "trier les fichiers",
    "recherche tri et vues",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "6db34108fddde05cc1bcb23a4e7de339623d4055a9e0b2ce734d6c37a9aac95a"
}
---
Le tri change l’ordre renvoyé pour la vue Fichiers standard active ; il ne renomme, ne déplace ni ne réécrit les éléments stockés. Les vues de dossiers standard, Supprimé et de groupes proposent six choix dans la barre d’outils. La liste permet aussi de trier par colonne visible prise en charge. La photothèque a ses propres choix et son propre état de tri.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sort-files-workflow-map-2026-10-14.webp" alt="Schéma du processus, clair et sombre : ouvrir Fichiers, choisir le champ et le sens du tri, vérifier les premières et dernières lignes, puis l’ordre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre les parcours par la barre d’outils et les en-têtes du tableau pour trier une vue Fichiers active. <a class="workflow-map-full" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Choix prédéfinis.** Hors photothèque, la barre d’outils propose **Plus récents**, **Plus anciens**, **Nom A-Z**, **Nom Z-A**, **Plus gros** et **Plus petits**. Par défaut, les créations les plus récentes viennent en premier.

## Étapes

1. Ouvrez **Fichiers** et accédez au dossier standard, à la vue Supprimé ou au groupe à trier. Appliquez d’abord la recherche si le tri doit porter uniquement sur ses résultats.
2. Ouvrez le menu de tri près du champ de recherche et choisissez l’un des six choix. Le choix reste dans l’état de la page : actualiser ou partager son URL rétablit **Plus récents** dans la vue standard.
3. Pour un autre champ, passez en liste, choisissez **Colonnes** et activez la colonne. Les en-têtes pris en charge incluent Type, Extension, Version, Importé par, Région, Origine, Partages et Commentaires.
4. Cliquez une fois sur un en-tête. Les champs texte commencent en ordre croissant ; les tailles, les dates, les numéros de version et les nombres de partages et de commentaires en ordre décroissant.
5. Cliquez à nouveau sur le même en-tête pour inverser le sens. Sa flèche indique le sens actuel et la barre d’outils affiche un libellé composé, comme **Importé par ↑**.
6. Vérifiez les premières et dernières lignes. Comparez les dossiers et les fichiers dans leurs sections respectives : les dossiers restent au-dessus des fichiers.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Résultats Fichiers pour roadmap, avec le menu Plus récents et la colonne Créé au-dessus d’un résultat PDF." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Cette vue Fichiers présente le tri de la barre d’outils et une colonne Créé permettant de trier les résultats actuels. <a href="/screenshots/search-files-results-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Libellés de date particuliers.** Dans les éléments supprimés, la colonne habituelle Modifié devient **Supprimé** et utilise l’heure de suppression. La photothèque utilise Date de prise de vue : date de capture, puis de création d’origine, puis d’importation. Elle a ses propres choix de tri et son propre état de chargement ; les six choix standard ci-dessus ne la décrivent pas.

## Résultat attendu

La flèche active ou le libellé de tri indique le champ et le sens choisis. Les lignes de chaque section de dossiers ou fichiers suivent cet ordre. Trier la liste ne change ni les métadonnées ni les octets d’un fichier.

## Guides associés

- [Affiner la liste Fichiers par une recherche](/files/search-files)
- [Organiser les fichiers dans une structure durable](/files/organize-files)
