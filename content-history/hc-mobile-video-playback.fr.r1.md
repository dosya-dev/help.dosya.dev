---
{
  "articleId": "hc-mobile-video-playback",
  "locale": "fr",
  "revision": 1,
  "title": "Lire une vidéo dans la visionneuse mobile",
  "summary": "Lisez et parcourez une vidéo avec les commandes natives. Comprenez l’URL de flux valable une heure, l’attente de 15 secondes et les recours pour les codecs non pris en charge.",
  "category": "files",
  "articleSlug": "mobile-video-playback",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/videoSupport.ts, apps/mobile/src/viewer/useFilePreview.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "lecture vidéo mobile",
    "consultation de médias sur mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "91b9c7fddcb1e96efdc7127a4528551dd3c49bc344a632a413e4ac9a5bab59d2"
}
---
La vidéo mobile utilise les commandes natives si le conteneur est pris en charge, ou libVLC intégré pour les conteneurs connus comme incompatibles avec iOS si le module est disponible. Les URL de flux sont demandées pour une heure, afin de dépasser l’ancienne limite de cinq minutes en lecture longue.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" alt="Processus vidéo mobile : ouvrir la vidéo, attendre sa première image, changer de position avec libVLC si utilisé, enregistrer le fichier indécodable si autorisé, vérifier l’image et le son." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus vidéo mobile : ouvrez la vidéo, attendez sa première image, changez de position avec libVLC si utilisé, enregistrez le fichier indécodable si autorisé, puis vérifiez l’image et le son. <a class="workflow-map-full" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La vue native permet le plein écran et l’image dans l’image. Sur iOS, MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB et TS évitent AVPlayer. Android essaie d’abord son lecteur. Une source en lecture seule ne peut pas être confiée à libVLC, qui ne peut joindre l’en-tête d’authentification.

## Étapes

1. Ouvrez la vidéo depuis **Fichiers** et attendez une image avant de juger l’écran noir initial.
2. Utilisez les commandes natives de lecture, pause, position, plein écran ou image dans l’image lorsqu’elles apparaissent.
3. Dans libVLC, utilisez le bouton de lecture et touchez la barre de position une fois la durée détectée.
4. Si **Chargement…** apparaît après 15 secondes sans première image, choisissez **Réessayer** sur une connexion stable.
5. Si le téléphone ne décode pas le format, choisissez **Enregistrer sur le téléphone** et ouvrez le fichier dans un lecteur compatible. Les fichiers en lecture seule peuvent ne pas proposer Enregistrer.
6. Vérifiez la lecture au-delà de la position choisie et écoutez le son avant de considérer le fichier utilisable sur cet appareil.

Le message après 15 secondes ne prouve pas que le fichier est corrompu. Il couvre une mauvaise connexion ou un décodeur sans image. Les erreurs libVLC affichent **Impossible de lire cette vidéo.** et proposent Réessayer ou Enregistrer si autorisé. L’enregistrement crée une copie sur l’appareil sans modifier l’original cloud.

## Résultat attendu

Un fichier pris en charge se lit avec image et son, atteint la position choisie et utilise les modes d’affichage natifs. Une lecture incompatible ou bloquée propose Réessayer ou Enregistrer plutôt qu’un écran noir indéfini.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Télécharger sur mobile](/files/mobile-download-file)
