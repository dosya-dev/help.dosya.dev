---
{
  "articleId": "hc-video-preview-controls",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser les commandes d’aperçu vidéo",
  "summary": "Lisez une vidéo dosya, déplacez-vous dans sa chronologie, comprenez les différences de décodage web/mobile et résolvez un blocage ou un format incompatible.",
  "category": "files",
  "articleSlug": "video-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/mobile/src/viewer/stages/VideoStage.tsx et apps/mobile/src/viewer/videoSupport.ts. La diffusion en production n’a pas été testée et aucune action n’a été effectuée en production. Vérification ciblée le 2026-10-23 dans apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts et packages/video-player/src/player.ts : le lecteur web actuel utilise les commandes dosya, les sauts de dix secondes, la vitesse de lecture et les repères de commentaires sur la chronologie, plutôt que les commandes natives du navigateur. Le téléchargement dans l’en-tête vise toujours la version actuelle ; les anciennes versions utilisent les liens de leur ligne. Date de vérification complète d’origine conservée ; aucune action sur les médias de production.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "commandes d’aperçu vidéo",
    "aperçus de médias et documents",
    "aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "4c38cde2d79244f780b07506b654d5e832a10711ab7f1def0b873b485033fc71"
}
---
La visionneuse web lit la vidéo stockée avec les commandes dosya et le décodage du navigateur. dosya reconnaît MP4, MOV, AVI, MKV, WebM, WMV et FLV par extension, mais la lecture dépend toujours du navigateur, du système d’exploitation et du codec dans le conteneur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" alt="Processus d’aperçu vidéo : ouvrir le fichier nommé, se déplacer dans la vidéo, vérifier la durée et télécharger après un échec de décodage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez qu’une image réelle et la durée se chargent avant d’utiliser la chronologie ou les commentaires horodatés. <a class="workflow-map-full" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez le nom et la version du fichier dans l’en-tête. L’aperçu d’une ancienne version diffuse celle-ci, sans repasser silencieusement à la version actuelle.
- Gardez assez de bande passante pour les requêtes de plages. Sur mobile, l’URL de diffusion demandée est valable 3 600 secondes pour qu’un gros fichier ne perde pas son autorisation après les cinq minutes ordinaires.
- Déverrouillez d’abord tout fichier entièrement verrouillé. Un fichier en lecture seule peut être prévisualisé via la route brute authentifiée mais pas enregistré si son verrou interdit le téléchargement.

## Étapes

1. Ouvrez la vidéo depuis **Fichiers**. Sur le web, le lecteur tente la lecture automatique et propose lecture/pause, chronologie, volume, vitesse et plein écran. Les boutons de recul et d’avance de dix secondes permettent de revoir un court passage.
2. Lancez ou suspendez la lecture, faites glisser le curseur sur la chronologie vers une scène connue, puis réglez le volume ou passez en plein écran. Attendez les métadonnées de durée avant d’utiliser la chronologie.
3. Si un repère de commentaire apparaît sur la chronologie web, sélectionnez-le pour atteindre cet instant, mettre en pause et ouvrir le commentaire associé.
4. Sur mobile, attendez la première image. Le lecteur natif affiche **Chargement…** après 15 secondes sans image et propose de réessayer ou d’enregistrer.
5. En cas d’échec, utilisez **Télécharger** sur le web ou **Enregistrer sur le téléphone** sur mobile, puis ouvrez la copie locale autorisée dans un lecteur compatible. Télécharger dans l’en-tête web vise la version actuelle, même si l’aperçu est ancien ; pour les anciens octets, utilisez l’icône de téléchargement de la ligne de version dans le panneau Détails de Fichiers.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Enveloppe de la visionneuse de fichier dosya : l’en-tête et l’inspecteur restent accessibles autour de l’aperçu média." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’en-tête commun conserve l’identité du fichier et le téléchargement de secours même si le décodeur vidéo intégré refuse le contenu. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Comportement et erreurs selon la plateforme

Sur le web, **Ce navigateur ne peut pas décoder cette vidéo. Téléchargez-la et ouvrez-la dans un lecteur comme VLC, qui décode tous les formats.** indique que le navigateur refuse le conteneur ou le codec ; cela ne prouve pas que les octets stockés sont endommagés.

Sur iOS, la lecture native considère MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB et TS comme incompatibles avec AVPlayer. Une version avec le module VLC dosya peut orienter les fichiers admissibles à URL présignée vers VLC. Un flux brut en lecture seule ne peut pas utiliser ce recours : VLC ne peut pas joindre l’en-tête d’autorisation requis. Android essaie d’abord son lecteur natif.

Lire ou parcourir la vidéo ne modifie pas le stockage et n’importe pas de version. Enregistrer le fichier crée une copie locale que dosya ne peut plus supprimer.

## Résultat attendu

Un fichier compatible affiche une image, une durée finie, une chronologie réactive et des commandes de son fonctionnelles. En cas d’échec du décodage ou de l’affichage de la première image, une solution identifiée est proposée sans modifier l’objet cloud.

## Guides associés

- [Commandes des aperçus multimédias](/files/media-preview-controls)
- [Prévisualiser les fichiers](/files/preview-files)
