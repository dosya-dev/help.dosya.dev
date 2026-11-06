---
{
  "articleId": "hc-map-expand-clusters",
  "locale": "fr",
  "revision": 1,
  "title": "Zoomer et déplier les groupes de photos sur la carte",
  "summary": "Dépliez les groupes denses, comprenez le zoom et les coordonnées identiques selon les clients dosya, puis ouvrez le bon fichier ou dossier.",
  "category": "files",
  "articleSlug": "map-expand-clusters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-14 dans apps/web/src/lib/map-cluster.ts, apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx et apps/mobile/src/map/mapHtml.generated.ts ; les interactions des groupes de repères en production n’ont pas été répétées.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "déplier les groupes de la carte",
    "processus de carte photo",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "52e1d69d7daaa4cb9a4e17650d479a4af23f8625992b3f2503b44dff105a44d9"
}
---
Carte regroupe les coordonnées proches en groupes de repères pour éviter des centaines de commandes superposées dans une zone dense. Le badge indique le nombre d’éléments ; au-delà de 999, il est abrégé en milliers entiers, comme `1k`.

<figure class="help-screenshot"><a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp"><img src="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp" alt="Processus de dépliage des groupes : repère numéroté, zoom automatique, repères séparés et solution de repli pour les coordonnées identiques." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Choisissez un groupe de repères numéroté pour zoomer vers ses éléments, puis utilisez le comportement de repli si des repères aux mêmes coordonnées ne peuvent pas se séparer. <a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Carte** et repérez un badge affichant un nombre supérieur à un.
2. Sélectionnez le groupe de repères. dosya calcule le niveau de dépliage et y déplace la carte ; sur mobile, cette animation dure 350 millisecondes.
3. Recommencez tant que le groupe peut se déplier. Le regroupement utilise un rayon de 60 pixels et ne calcule plus de nouveaux niveaux après le zoom 16.
4. Quand les repères individuels apparaissent, choisissez la vignette ou l’icône de fichier ou de dossier voulue.
5. Si le groupe ne zoome plus, ses éléments partagent des coordonnées ou restent dans le rayon de 60 pixels au zoom 16. Sur le web et sur ordinateur, il ouvre le premier fichier de l’échantillon ; un groupe dont l’échantillon n’a que des dossiers ne réagit pas. Le mobile ouvre le premier élément individuel, fichier ou dossier.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Référence mobile dosya : sélectionner un groupe pour animer le zoom de dépliage avant d’ouvrir un repère individuel." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le mobile déplie un groupe de repères séparable par un mouvement de carte de 350 ms, puis ouvre l’écran de fichier ou de dossier de l’élément individuel choisi. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Avec le zoom, les positions proches se séparent en petits groupes de repères puis en repères individuels. Le web et l’application de bureau créent une couverture avec six éléments échantillonnés au maximum, en privilégiant une vignette de photo matricielle si elle est présente. Un groupe d’origines approximatives d’importation peut rester uni : les éléments peuvent partager les mêmes coordonnées réseau.

Choisir un groupe de repères ne modifie ni les coordonnées ni le contenu des fichiers. Cela ne fait que déplacer la carte ou ouvrir un élément selon la plateforme, comme décrit plus haut.

## Dépannage

- **Le nombre ne se divise pas malgré les zooms.** Les éléments partagent des coordonnées ou restent trop proches dans le rayon de 60 pixels au zoom 16. Utilisez le comportement de repli de la plateforme ou ouvrez Fichiers pour les identifier par dossier et nom.
- **Un groupe de repères de dossiers ne s’ouvre pas sur le web ou sur ordinateur.** Le repli cherche un fichier parmi les éléments échantillonnés. Zoomez, ajustez le dossier ou les dates ou ouvrez le dossier via Fichiers.
- **Le repère attendu est hors du groupe.** Effacez les dates restrictives ou choisissez un dossier plus large ; les fichiers masqués, supprimés et verrouillés sont absents.
- **Les importations approximatives se concentrent en un point.** Désactivez **Afficher les positions approximatives** sur le web ou sur ordinateur pour garder les repères GPS EXIF.

## Guides associés

- [Explorer les fichiers sur la carte](/files/file-map)
- [Prévisualiser les fichiers](/files/preview-files)
