---
{
  "articleId": "hc-mobile-image-zoom-pan",
  "locale": "fr",
  "revision": 1,
  "title": "Zoom et déplacement dans une image sur mobile",
  "summary": "Examinez l’image mobile entière. Le pincement et le déplacement ne sont pas implémentés : utilisez Télécharger ou Partager via… pour inspecter les détails.",
  "category": "files",
  "articleSlug": "mobile-image-zoom-pan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/src/files/saveToDevice.ts. Comportement en production non testé ; révision en attente de publication. Vérification ciblée du libellé inférieur le 2026-10-23 : apps/mobile/src/viewer/ViewerActions.tsx:61 utilise ringLabel de apps/mobile/src/files/downloadModel.ts:171. L’action au repos est Télécharger. ImageStage n’a pas d’action de secours Enregistrer distincte. Comportement inchangé.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "zoom et déplacement image mobile",
    "consultation de médias sur mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e84f235c37b0f93a85ab03be601eadd15bc8d02b797a8b817e1ee1ec4551d9"
}
---
La vue d’image mobile actuelle ajuste l’image entière à la visionneuse avec `contain`. Elle ne gère ni zoom par pincement ni déplacement par glissement. Ces gestes ne révèlent donc pas plus de détails dans dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" alt="Processus d’inspection d’image mobile : aperçu entier ajusté, toucher pour masquer les commandes, absence de zoom par pincement, Télécharger ou Partager via…, inspection dans une autre application." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’inspection mobile : ouvrez l’aperçu entier ajusté, masquez les commandes pour gagner de la place, tenez compte de l’absence de zoom, exportez si autorisé et vérifiez les détails ailleurs. <a class="workflow-map-full" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La visionneuse affiche les dimensions originales en pixels après le chargement natif réussi. Les images sans restriction peuvent être mises en cache sur disque. Celles en lecture seule ou entièrement verrouillées restent en mémoire.

## Étapes

1. Ouvrez l’image et vérifiez son nom, son type, sa taille et son badge de verrouillage.
2. Attendez la disparition de l’indicateur de chargement et lisez les dimensions mesurées dans les métadonnées.
3. Touchez l’image une fois pour masquer les commandes du haut et du bas et utiliser toute la zone d’affichage disponible.
4. Ne comptez pas sur le pincement ou le glissement. La version publiée ne gère ni zoom ni déplacement dans l’image.
5. Si les téléchargements sont autorisés, utilisez **Télécharger** ou **Plus** → **Partager via…**, puis ouvrez la copie locale dans une application photo avec zoom détaillé.
6. Comparez les détails examinés au nom et aux dimensions d’origine avant toute action sur le fichier cloud.

### Si l’image ne se décode pas

La visionneuse distingue l’échec du transfert d’un décodage non pris en charge. Si la récupération du contenu échoue, **Réessayer** est proposé. Si le format est indécodable, enregistrez le fichier et ouvrez-le dans une application compatible au lieu de réessayer sans cesse. Android peut ne pas décoder les fichiers TIFF ou d’anciens fichiers HEIC alors que dosya reconnaît le fichier comme une image.

**Lecture seule** désactive volontairement Télécharger et Partager via…. Un aperçu réduit peut rester visible et les captures d’écran restent possibles. Une image entièrement verrouillée doit être déverrouillée avant l’accès à son contenu.

### Balayer change de fichier

Depuis une liste de dossier, un balayage horizontal passe aux fichiers voisins sans déplacer l’image actuelle. Les images voisines peuvent être préchargées, mais seule la page active charge sa vue complète. Vérifiez le fichier actuel dans le panneau inférieur ou avec son nom.

## Résultat attendu

dosya affiche l’image entière sans recadrage et ses dimensions si le décodage réussit. Le zoom détaillé exige une visionneuse externe après Télécharger ou Partager via… si autorisé. Les fichiers restreints restent visibles sans commande d’export.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Télécharger sur mobile](/files/mobile-download-file)
