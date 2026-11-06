---
{
  "articleId": "hc-search-distinguish-same-name",
  "locale": "fr",
  "revision": 1,
  "title": "Distinguer les fichiers de même nom",
  "summary": "Distinguez les résultats de même nom par l’espace de travail, le dossier de destination, la taille, l’auteur de l’importation, la date et la version avant de modifier le fichier voulu.",
  "category": "files",
  "articleSlug": "search-distinguish-same-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/lib/listing/file-search-core.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "distinguer les fichiers de même nom",
    "détails de recherche avancée de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "938d65b99bcd8075d529f6fa759e9fc5095f7ed37002ebd1e172acd6dfd21c57"
}
---
dosya autorise un même nom de fichier dans différents dossiers. Les résultats n’affichent pas le chemin complet : comparez d’abord leurs métadonnées, puis ouvrez le dossier de destination ou les détails de la visionneuse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" alt="Processus pour noms identiques : rechercher le nom complet dans le bon espace, examiner les dossiers, vérifier dossier et version, puis agir uniquement sur le fichier vérifié." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus pour noms identiques : recherchez le nom complet dans l’espace voulu, examinez le dossier de chaque candidat, vérifiez les informations de dossier et de version, puis utilisez une action uniquement sur le fichier vérifié. <a class="workflow-map-full" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La page complète affiche la taille, l’auteur de l’importation et la date de création. Choisir un fichier ouvre son dossier parent. La recherche compacte de l’en-tête affiche la taille et l’auteur de l’importation, avec au plus cinq fichiers dans son menu : utilisez la page complète si cet aperçu ne montre pas tous les candidats.

## Étapes

1. Avant de rechercher les noms identiques, vérifiez l’espace de travail actif et saisissez le nom complet, extension comprise.
2. Dans les résultats, comparez la taille, l’auteur de l’importation et la date de création de chaque fichier homonyme.
3. Ouvrez un candidat pour accéder à son dossier parent, puis lisez son **fil d’Ariane**.
4. Ouvrez la visionneuse et examinez la version actuelle, la taille, la région de stockage, l’auteur de l’importation et les horodatages disponibles.
5. Répétez avec le candidat restant jusqu’à ce que le dossier et la version correspondent au fichier voulu.
6. Utilisez **Renommer**, **Déplacer**, **Partager**, **Restaurer** ou **Supprimer** uniquement après avoir identifié le bon fichier dans la visionneuse et le fil d’Ariane.

La recherche porte sur une portion du nom : des lignes apparemment exactes peuvent inclure des noms proches. Toutes les vues n’affichent pas un propriétaire ou un chemin complet stable pour chaque résultat ; les identifiants de fichiers ne figurent normalement pas dans la liste. Le dossier de destination et les détails de la visionneuse font foi.

## Résultat attendu

Le fichier choisi est identifié par son espace de travail, son dossier parent, ses métadonnées et sa version, plutôt que par son seul nom identique. Les autres fichiers homonymes restent inchangés.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Filtrer la recherche par type de fichier](/files/search-file-type)
