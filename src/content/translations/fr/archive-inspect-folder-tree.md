---
{
  "articleId": "hc-archive-inspect-folder-tree",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les dossiers de l’arborescence d’une archive",
  "summary": "Dépliez l’arbre d’une archive, comprenez ses dossiers déduits et ses chemins nettoyés, puis utilisez le filtre en tenant compte des limites de liste avant d’ouvrir une entrée imbriquée.",
  "category": "files",
  "articleSlug": "archive-inspect-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts et apps/api/src/lib/container/iso/directory.ts. L’indexation d’archives en production n’a pas été testée à nouveau.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "archive examiner arborescence dossiers",
    "Examen et extraction des archives",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d2b858ec73690b910b980935561e2a3676d837e54aea0277dfc11d9e271bb69"
}
---
La visionneuse d’archives construit un arbre sûr à partir des enregistrements du répertoire, avec des dossiers initialement repliés. Elle affiche les dossiers explicites et les parents déduits des chemins d’entrées imbriqués.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" alt="Processus d’examen de l’arbre : ouvrir le conteneur, déplier un niveau de dossiers à la fois, filtrer les entrées reçues et vérifier le chemin complet nettoyé avant d’ouvrir un élément." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’examen de l’arbre : ouvrez le conteneur, dépliez un niveau de dossiers à la fois, filtrez les entrées reçues et vérifiez le chemin complet nettoyé avant d’ouvrir un élément. <a class="workflow-map-full" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- La visionneuse web reconnaît ZIP et les contenus ISO 9660 stockés en `.iso` ou `.img`. EPUB et CBZ ont leurs lecteurs distincts.
- Pour afficher la liste, dosya lit des plages du répertoire de l’archive sans extraire le contenu des entrées. L’examen est en lecture seule.
- Vérifiez la version du fichier choisie. Les réponses d’index sont conservables en cache privé 3 600 secondes. La requête inclut le numéro de version.

## Étapes

1. Ouvrez le conteneur depuis **Fichiers**. Attendez l’affichage du nombre d’entrées, de la taille de l’archive et de son type au-dessus de **Contenu de l’archive**.
2. Dépliez le premier dossier. Continuez un niveau à la fois. Utilisez Entrée ou Espace si une ligne de dossier a le focus clavier.
3. Comparez chaque segment parent avant de choisir un fichier terminal. L’arbre place les dossiers avant les fichiers, puis trie les noms naturellement sans distinction de casse. Une suite comme `2` et `10` reste donc lisible.
4. Utilisez **Filtrer les entrées** pour un long arbre. Le filtre ouvre les parents nécessaires aux résultats, mais ne cherche que dans les entrées reçues du serveur.
5. Choisissez l’entrée terminale voulue. Vérifiez sa position complète, sa taille et son indicateur de disponibilité avant de la prévisualiser, de la télécharger ou de l’enregistrer.


### Présentation des chemins

Les barres obliques inverses deviennent `/`. Les segments vides, `.` et `..` sont retirés, comme les caractères de contrôle et de formatage bidirectionnel dans les noms affichés. Un dossier peut donc être déduit sans enregistrement de répertoire distinct dans l’archive. Les opérations utilisent l’index numérique fourni par le serveur : le chemin affiché décrit l’entrée, pas une destination d’extraction locale.

Le traitement des répertoires ZIP et ISO s’arrête à 20 000 entrées et 16 Mio de données chacun. Les noms décodés partagent un budget de 2 Mio. Le parcours ISO autorise au plus 400 lectures de répertoire. **Affichage des X premières entrées sur Y** signale un arbre incomplet. **Archive trop volumineuse à afficher** impose de télécharger l’original et d’utiliser un outil local de confiance.

## Résultat attendu

Les lignes dépliées identifient l’entrée voulue dans toute sa hiérarchie nettoyée. Déplier, filtrer et sélectionner les nœuds ne crée aucun fichier extrait et ne modifie pas l’objet source.

## Guides associés

- [Examiner une archive avant d’extraire des fichiers](/files/archive-preview)
- [Vérifier les chemins imbriqués d’une archive](/files/archive-review-nested-paths)
