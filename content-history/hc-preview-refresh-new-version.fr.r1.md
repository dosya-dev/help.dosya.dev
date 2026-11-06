---
{
  "articleId": "hc-preview-refresh-new-version",
  "locale": "fr",
  "revision": 1,
  "title": "Actualiser un aperçu après remplacement d’un fichier",
  "summary": "Actualisez l’aperçu après une importation homonyme, choisissez la ligne Dernière et ne prenez pas une ancienne version choisie volontairement pour du contenu périmé.",
  "category": "files",
  "articleSlug": "preview-refresh-new-version",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/versions.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "actualiser l’aperçu d’une nouvelle version",
    "détails de dépannage des aperçus de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc2917eb1629e4751827672f0c52111e4788e905f323396f1c1d6b872c31c086"
}
---
Importer un fichier homonyme crée une version sur la fiche existante. La visionneuse liste les versions de la plus récente à la plus ancienne et marque la première **Dernière**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" alt="Processus de nouvelle version : actualiser Fichiers, rouvrir la ligne de référence, choisir Dernière et vérifier le contenu modifié et le numéro de version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de nouvelle version : actualisez Fichiers, rouvrez la ligne de référence, choisissez Dernière et vérifiez le contenu modifié et le numéro de version. <a class="workflow-map-full" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les URL d’aperçu brut et PDF incluent la version choisie. Si vous sélectionnez volontairement une ancienne version dans **Versions**, fermer puis rouvrir est le moyen le plus clair de revenir à la version actuelle après actualisation de la liste.

## Étapes

1. Terminez le remplacement, attendez la réussite de l’importation et n’actualisez que lorsque la nouvelle version existe.
2. Fermez la visionneuse pour ne pas confondre sa version choisie avec la liste actualisée.
3. Actualisez Fichiers avec **Actualiser** dans le menu d’une zone vide ou rechargez la page, puis rouvrez la même ligne de fichier de référence.
4. Ouvrez **Versions** et choisissez la première ligne portant **Dernière**.
5. Vérifiez le numéro de version, l’heure d’importation, la taille et un changement connu dans l’aperçu.
6. Si l’ancien contenu reste, vérifiez que l’importation a créé une version de ce fichier, pas un fichier distinct au nom de conflit, puis actualisez une fois encore.

L’action **Restaurer** sur la ligne d’une ancienne version est une opération d’écriture : son contenu devient actuel, ce n’est pas une simple actualisation. Choisir l’ancienne version seule ne modifie rien. Les aperçus actuels en cache dépendent du fichier et de sa version : une version correctement incrémentée reçoit une autre URL source.

## Résultat attendu

La visionneuse rouverte affiche Dernière et son nouveau contenu. Les versions historiques restent sélectionnables, sans restauration ni importation supplémentaire pour une simple actualisation.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Gérer les aperçus non pris en charge](/files/preview-unsupported-download)
