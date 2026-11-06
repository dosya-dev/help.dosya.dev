---
{
  "articleId": "hc-media-compare-preview-details",
  "locale": "fr",
  "revision": 1,
  "title": "Comparer les métadonnées d’aperçu aux détails du fichier",
  "summary": "Comparez l’aperçu et les détails du fichier par nom, taille, type et version, en traitant les dimensions et la durée décodées comme des données propres à la visionneuse.",
  "category": "files",
  "articleSlug": "media-compare-preview-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/stages/VideoStage.tsx et apps/web/src/components/file-detail-panel.tsx. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "comparer aperçu et détails des médias",
    "détails d’inspection des métadonnées média",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "da0945897711937d5402d855537db6d0bea402ada425988332ff45080909ec95"
}
---
Les métadonnées d’aperçu et **Détails du fichier** répondent à des questions distinctes. Comparez d’abord l’identité commune ; traitez ensuite les dimensions et la durée comme des valeurs décodées par la visionneuse active.

<figure class="help-screenshot"><a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp"><img src="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp" alt="Processus sombre en quatre étapes : Fichiers, comparaison de l’aperçu, vérification des détails et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les cartes indiquent d’ouvrir un fichier média, de comparer le nom, l’identifiant, la taille, le type et la date, de vérifier les deux vues et de rouvrir le résultat. <a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce que sait chaque vue**

La fiche fournit le nom, la taille en octets, le type, les dates et la version. L’image mobile peut ajouter ses dimensions naturelles après décodage ; la vidéo mobile sa durée après chargement de l’état de lecture. Ces valeurs propres aux médias ne sont pas des champs généraux de l’API des fichiers et ne sont pas garanties dans Détails du navigateur.

## Étapes

1. Dans **Fichiers**, choisissez l’élément exact et notez le nom, le dossier et la version actuelle avant ouverture.
2. Ouvrez l’aperçu. Comparez le nom, le type lisible, la taille et la date de création à la ligne de liste. Attendez le chargement avant d’évaluer une dimension ou durée absente.
3. Ouvrez **Détails du fichier** dans le client disponible. Comparez l’identité, la taille de stockage, les dates et les versions avec l’élément prévisualisé.
4. Une dimension d’image ou durée vidéo vient du décodeur. Elle peut manquer si le format, le réseau ou le décodeur de la plateforme ne permet pas de l’obtenir ; cela ne prouve pas à soi seul une fiche corrompue.
5. Si les champs communs diffèrent, actualisez la liste et rouvrez la version actuelle. Une vue périmée après renommage, remplacement ou changement de version peut afficher d’anciennes métadonnées.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png ouvert dans l’aperçu web, panneau Détails à droite." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre l’aperçu web réel et Détails pour comparer l’identité du fichier et les métadonnées de stockage. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Résolvez les écarts courants**

La taille est le nombre d’octets stockés, pas les dimensions d’une image ni la durée vidéo. Création et modification répondent aussi à des questions distinctes. Pour HEIC, le mobile peut décoder un dérivé généré : ses dimensions ne prouvent donc pas la grille de pixels originale.

L’aperçu ne réécrit pas le fichier. Si la mauvaise version est ouverte, revenez à sa fiche et choisissez volontairement la bonne, plutôt que d’importer un doublon pour forcer l’actualisation.

## Résultat attendu

L’aperçu et les détails identifient le même fichier et la version actuelle par les champs communs. Les dimensions ou la durée n’apparaissent que si la visionneuse concernée les décode.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Détails du fichier](/files/file-details)
