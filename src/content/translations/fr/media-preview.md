---
{
  "articleId": "hc-media-preview",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser les commandes d’aperçu image, audio et vidéo",
  "summary": "Prévisualisez images, audio et vidéo dans dosya, utilisez les commandes propres à chaque format, comprenez les limites du navigateur et dépannez sans modifier les originaux.",
  "category": "files",
  "articleSlug": "media-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-preview-image.tsx, apps/web/src/lib/helpers.ts et apps/mobile/src/viewer/useFilePreview.ts. Diffusion d’aperçu en production non testée, aucune action de production. Contrôle ciblé le 2026-10-23 avec apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts et packages/video-player/src/player.ts : la vidéo web utilise les commandes dosya, sauts de dix secondes, vitesse et repères de commentaires sur la chronologie, pas les commandes natives du navigateur. Le téléchargement de l’en-tête vise toujours la version actuelle ; les liens des lignes de versions servent aux téléchargements historiques. Date de revue de l’article complet conservée ; aucune action média en production.",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "aperçu d’image",
    "aperçu vidéo",
    "aperçu audio",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5a470505b6a9468ad51ad1e05384eebca51f22220f7d06c064b28e4ec0e6545"
}
---
dosya prévisualise les médias stockés sans remplacer leurs octets. L’aperçu peut lire l’original ou une vignette générée ; la lecture, le zoom, le changement de position ou de panneau ne créent pas de version du fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" alt="Processus de visionneuse dosya : zoom image, lecture vidéo web, commandes audio et téléchargement du fichier original en solution de repli." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez les commandes du type actuel, puis Télécharger si le navigateur ne décode pas le format stocké. <a class="workflow-map-full" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez **Fichiers** dans l’espace contenant le média. Le périmètre de dossier, le masquage et le mot de passe du **verrouillage complet** contrôlent toujours l’accès aux octets.
- Vérifiez le nom, l’extension, la taille affichée et la version. La visionneuse peut ouvrir une ancienne version depuis **Versions** : le contenu n’est pas nécessairement le plus récent.
- La lecture dépend du conteneur et du codec. dosya reconnaît notamment PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC et HEIF ; reconnaître audio et vidéo ne garantit pas leur décodage par chaque navigateur.

## Étapes

1. Sélectionnez un média dans **Fichiers** pour ouvrir la visionneuse plein écran. Utilisez **Fichier précédent** et **Fichier suivant**, ou les flèches gauche/droite, pour parcourir les fichiers chargés.
2. Pour une image, utilisez **Zoom arrière**, **Zoom avant** et **Adapter à l’écran**. Dans le navigateur sur ordinateur, le zoom avance par 25 points, de 25 % à 300 % ; **Adapter à l’écran** revient à 100 %. Ces commandes d’en-tête sont masquées sur écran étroit.
3. Pour la vidéo, utilisez les commandes dosya de lecture/pause, de chronologie, de volume, de vitesse et de plein écran. Le lecteur propose aussi des sauts de dix secondes dans les deux sens. La lecture démarre automatiquement si le navigateur l’autorise.
4. Pour l’audio, utilisez **Lire** ou **Pause**, le déplacement dans la piste, les sauts de 15 secondes, le volume et la vitesse. L’analyse de forme d’onde est omise au-delà de 80 Mio ; un curseur simple reste disponible.
5. Ouvrez **Détails** pour vérifier le type, la région, l’auteur de l’importation et la taille. **Télécharger** dans l’en-tête crée une copie locale de la version actuelle. Choisir un ancien aperçu ne change pas ce lien : utilisez l’icône de téléchargement de sa ligne dans les détails Fichiers pour les octets historiques.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="PNG compatible ouvert dans dosya, image centrée près du panneau Détails du fichier." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’aperçu garde le nom et les métadonnées visibles ; le zoom ne change que le rendu à l’écran. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Erreurs de décodage et confidentialité

Si la vidéo n’est pas décodable, dosya indique **Ce navigateur ne peut pas décoder cette vidéo. Téléchargez-la et ouvrez-la dans un lecteur comme VLC, qui décode tous les formats.** L’audio utilise **Ce navigateur ne peut pas décoder ce format audio. Téléchargez le fichier pour le lire dans une autre application.** Une vignette HEIC impossible à générer est remplacée par l’icône du fichier, sans changer l’original.

Les aperçus utilisent la session connectée. Télécharger crée une copie locale hors du contrôle de stockage dosya ; une suppression, une révocation ou un remplacement ultérieur dans le cloud ne la retire pas. L’action **Modifier** est distincte et peut importer une nouvelle version : ne l’utilisez pas pour une simple inspection.

## Résultat attendu

Le fichier reste inchangé pendant que la visionneuse compatible répond au zoom, au déplacement dans la piste ou à la lecture. Un décodage impossible propose explicitement le téléchargement, sans écran vide indéfini.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Télécharger les fichiers](/uploading/download-files)
