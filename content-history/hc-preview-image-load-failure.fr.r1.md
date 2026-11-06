---
{
  "articleId": "hc-preview-image-load-failure",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un problème d’affichage d’image en aperçu",
  "summary": "Diagnostiquez l’échec du chargement de la vignette ou de l’original, ou du décodage HEIC sur le web, puis conservez et testez la source téléchargée sans la modifier.",
  "category": "files",
  "articleSlug": "preview-image-load-failure",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/file-preview-image.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/thumb.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "résoudre une erreur d’aperçu d’image",
    "détails de dépannage des aperçus de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb96dda868c2907bf50946c0e03fe4384b0e419c695eb97cd96e790957029c93"
}
---
La visionneuse web essaie plusieurs voies. Pour les images ordinaires, elle demande une vignette serveur puis l’original brut ; pour HEIC, d’abord une vignette WebP puis, si nécessaire, le décodage dans le navigateur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" alt="Processus image : vérifier le fichier et la version, rouvrir une fois, tester la source téléchargée dans une application fiable et signaler les faits exacts de l’échec." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus image : vérifiez le fichier et la version, rouvrez une fois, testez la source téléchargée dans une application fiable et signalez les faits exacts de l’échec. <a class="workflow-map-full" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si toutes les voies échouent, l’image cède la place à l’icône du type de fichier, sans bouton Réessayer dédié ni erreur détaillée. Ouvrir un autre fichier ou une autre version réinitialise l’échec d’aperçu.

## Étapes

1. Vérifiez le nom, la version choisie et la taille affichée dans les détails de l’aperçu.
2. Laissez finir les replis : la conversion HEIC ou le chargement d’un gros original peut être plus lent qu’une vignette ordinaire.
3. Après vérification du réseau et de la session active, fermez et rouvrez une fois cette même version d’image.
4. Si l’icône remplace encore l’image, utilisez **Télécharger** dans l’en-tête pour conserver les octets originaux.
5. Ouvrez le fichier téléchargé dans une application d’image fiable et vérifiez le décodage en pleine résolution.
6. Signalez le nom, la version, le format, la taille et si l’original téléchargé s’ouvre ou non ; ne réenregistrez pas par-dessus la source pendant le diagnostic.

Un téléchargement fonctionnel avec aperçu impossible indique un problème de vignette ou de décodage web. Un téléchargement qui échoue ou produit un fichier illisible pointe vers un problème d’accès, des octets incomplets, une extension trompeuse ou une source endommagée. Le budget mémoire Worker de 128 Mo peut faire basculer les très gros HEIC vers le décodage web ; ce repli est attendu, pas une perte de données.

## Résultat attendu

L’aperçu s’affiche à partir d’une vignette, de l’original brut ou du décodage HEIC, ou l’original est téléchargé intact et l’échec isolé avec assez de détails de version et de format pour enquêter.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Gérer les aperçus non pris en charge](/files/preview-unsupported-download)
