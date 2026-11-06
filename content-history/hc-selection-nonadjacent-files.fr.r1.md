---
{
  "articleId": "hc-selection-nonadjacent-files",
  "locale": "fr",
  "revision": 1,
  "title": "Sélectionner des fichiers non adjacents",
  "summary": "Sélectionnez des fichiers séparés avec leurs cases ou Command/Ctrl-clic. Vérifiez les verrous, les limites liées au mélange de types et le nombre exact d’éléments du lot.",
  "category": "files",
  "articleSlug": "selection-nonadjacent-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source vérifié localement le 2026-10-14 dans apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. Le fonctionnement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "sélection de fichiers non adjacents",
    "opérations de sélection de plusieurs fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "87a5109ca59e0d835133cf17d2d4a8b31b9d3e27fabda34e64cda281c668ecd2"
}
---
Dans Fichiers sur le web, la sélection non adjacente se construit par ajouts. Cochez chaque ligne, ou faites Command-clic sur macOS et Ctrl-clic sur Windows ou Linux, pour inverser la sélection d’éléments séparés sans les ouvrir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" alt="Processus de sélection non adjacente : partir d’un fichier, vérifier les surlignages et le nombre total, choisir une action compatible ou effacer la sélection sans modifier les fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Pour sélectionner des fichiers non adjacents, partez d’un fichier, vérifiez les surlignages et le nombre total, puis choisissez une action compatible. Effacer vide la sélection sans modifier les fichiers. <a class="workflow-map-full" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Dans une liste de dossier ordinaire, cliquer sans touche de modification ouvre les détails au lieu d’ajouter la ligne. Dans une bibliothèque Images, Vidéos ou Documents, un clic ordinaire inverse la sélection une fois ce mode lancé. Un fichier en verrouillage complet reste exclu tant qu’il n’est pas déverrouillé.

## Étapes

1. Commencez la sélection non adjacente avec la case du premier fichier ou Command/Ctrl-clic selon la plateforme.
2. Ajoutez chaque fichier séparé en inversant sa sélection. Laissez les lignes intermédiaires non sélectionnées.
3. Lisez le nombre total `Sélection : _N_` et examinez chaque nom de fichier surligné.
4. Corrigez une erreur en décochant sa case ou en répétant Command/Ctrl-clic sur l’élément pris par erreur.
5. Vérifiez que l’action proposée accepte la sélection. Partager accepte un ensemble de fichiers, mais pas un mélange de fichiers et dossiers.
6. Lancez l’action après vérification seulement, ou utilisez **Effacer** pour vider l’ensemble sans modifier de fichiers.

La sélection appartient à la vue actuelle. Changer de dossier, bibliothèque, recherche ou espace de travail l’efface. Command/Ctrl+A déclenche **Tout sélectionner** sur la vue chargée. Ce n’est pas un raccourci pour ajouter une seule ligne. Supprimer exige toujours sa propre confirmation.

## Résultat attendu

Seuls les fichiers choisis individuellement sont surlignés et le nombre affiché correspond à leur total. Les lignes intermédiaires restent intactes. Vider la sélection ne change aucun contenu cloud.

## Guides associés

- [Sélectionner plusieurs fichiers](/files/select-multiple-files)
- [Effacer une sélection de fichiers](/files/clear-file-selection)
