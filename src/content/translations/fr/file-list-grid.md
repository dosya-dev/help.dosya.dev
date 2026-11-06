---
{
  "articleId": "hc-file-list-grid",
  "locale": "fr",
  "revision": 1,
  "title": "Passer de la grille à la liste",
  "summary": "Passez de la grille à la liste dans Fichiers, comparez les Live Photo et les colonnes, puis vérifiez que le dossier, les filtres, la sélection et les données restent intacts.",
  "category": "files",
  "articleSlug": "file-list-grid",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx et apps/web/src/pages/files.test.tsx le 2026-10-14. Le stockage du navigateur en production n’a pas été modifié.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "fichiers liste grille",
    "recherche tri et vues",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "482652cb325758104d7f60fc9d745f5483bbdb3e9c78ccb6d01330398ba050af"
}
---
La grille et la liste changent la présentation du résultat actuel de Fichiers. Le choix est enregistré dans ce navigateur sous `dosya_files_view` ; il ne change ni l’espace de travail ni la préférence d’un autre appareil.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes, clair et sombre : ouvrir Fichiers, changer de vue, comparer noms et actions, vérifier que seule la présentation change." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma adapté au thème montre le changement de vue et la vérification que l’ensemble des fichiers reste identique. <a class="workflow-map-full" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Différences entre les vues.** La grille sépare **Dossiers** et **Fichiers** en cartes et regroupe la photo et la vidéo associée d’une Live Photo. La liste utilise un tableau et peut afficher la vidéo sur une ligne distincte. Ses colonnes par défaut sont **Nom**, **Taille**, **Créé** et **Origine** ; le sélecteur de colonnes peut ajouter des métadonnées, mais **Nom** reste obligatoire.

## Étapes

1. Ouvrez **Fichiers** dans l’espace de travail et le dossier voulus, avec les filtres prévus. Notez quelques noms de fichiers et le nombre de résultats.
2. Utilisez les deux boutons de vue de la barre d’outils pour choisir la grille ou la liste. Dans la vue de dossier ordinaire, ces boutons n’ont actuellement ni texte ni infobulle : repérez les symboles de cartes en grille et de lignes en liste.
3. En liste, ouvrez le sélecteur de colonnes pour afficher plus de métadonnées. Le tri et la pagination continuent de s’appliquer à la même requête.
4. Repassez à l’autre vue et vérifiez que le dossier, les filtres, les éléments sélectionnés, le tri et le résultat API restent inchangés. Une Live Photo peut sembler être un élément en grille et plusieurs lignes en liste du fait de sa présentation en paire.
5. Rechargez la page. Le dernier mode choisi doit être rétabli dans le même profil de navigateur.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Résultats Fichiers en tableau : case de sélection, nom, taille, date de création, origine, boutons de vue et commande Colonnes." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La capture de référence montre la liste plus dense et les commandes de la barre d’outils pour comparer les métadonnées des fichiers. <a href="/screenshots/search-files-results-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce qui peut réinitialiser la préférence.** Effacer les données du site, utiliser une fenêtre privée ou changer de navigateur ou de profil supprime ou isole le paramètre local. L’espace de travail ne synchronise pas cette préférence entre utilisateurs.

**Les ensembles semblent différents.** Effacez la recherche et les filtres, comparez l’URL du dossier actuel et tenez compte des paires Live Photo avant de signaler des données manquantes. Changer de vue n’importe, ne copie, ne déplace, ne renomme ni ne supprime rien. Un élément réellement manquant doit aussi être absent après actualisation du même dossier dans les deux modes.

## Résultat attendu

La disposition choisie est conservée localement ; la requête du dossier actuel et les fichiers stockés restent inchangés. La grille privilégie les cartes visuelles ; la liste offre des lignes plus denses et des métadonnées configurables.

## Guides associés

- [Rechercher dans la vue Fichiers active](/files/search-files)
- [Organiser les éléments après avoir choisi une disposition](/files/organize-files)
