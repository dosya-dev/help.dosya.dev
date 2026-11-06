---
{
  "articleId": "hc-desktop-video-playback",
  "locale": "fr",
  "revision": 1,
  "title": "Lire une vidéo dans l’application de bureau",
  "summary": "Lisez une vidéo cloud en continu dans la visionneuse de bureau avec les commandes natives et rétablissez la lecture si Chromium ne prend pas en charge le codec vidéo ou audio du fichier.",
  "category": "desktop",
  "articleSlug": "desktop-video-playback",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Source locale vérifiée le 14/10/2026 avec apps/desktop/src/renderer/components/files/FileViewer.tsx et apps/desktop/src/renderer/lib/file-type.ts. Extensions routées, diffusion depuis une URL brute, commandes natives, demande de lecture automatique, message d’échec du codec et solution de téléchargement vérifiés. Aucun test dédié à la lecture vidéo n’a été trouvé ; le comportement en production n’a pas été retesté.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "lecture vidéo sur ordinateur",
    "lecture multimédia sur ordinateur",
    "assistance dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "97052c2e92cc57ccbd322b5e50f98c19872296d28c0eff2abd2ecd3722c91b8b"
}
---
La visionneuse de bureau diffuse le fichier cloud sélectionné dans le lecteur vidéo natif de Chromium. Ouvrir une vidéo ou modifier la position de lecture est en lecture seule et ne crée pas de nouvelle version, mais le téléchargement écrit une copie locale distincte.

<figure class="help-screenshot"><a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp" alt="Visionneuse de fichiers de bureau : lecture vidéo native, barre de lecture, volume, plein écran et recours au téléchargement." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les conteneurs compatibles sont diffusés avec les commandes de Chromium, tandis que l’option de téléchargement s’affiche si un codec n’est pas pris en charge. <a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

dosya dirige les fichiers portant les extensions MP4, MOV, AVI, MKV, WebM, WMV et FLV vers l’interface vidéo. L’extension détermine la visionneuse, mais la lecture dépend toujours des codecs disponibles dans l’environnement d’exécution de bureau installé. Vous devez disposer de l’autorisation d’afficher le fichier dans l’espace de travail actif.

## Étapes

1. Ouvrez la vidéo depuis **Fichiers**. La visionneuse demande la lecture automatique ; les règles du système ou de l’environnement d’exécution peuvent exiger un clic sur **Lire**.
2. Utilisez la barre de lecture native pour changer la position, et la commande du haut-parleur pour régler le volume.
3. Sélectionnez la commande native de plein écran, puis quittez le plein écran avec cette commande ou **Échap**.
4. Vérifiez que la position actuelle reste correcte après un déplacement dans la vidéo et une pause.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue Fichiers de dosya sur ordinateur utilisée pour sélectionner la vidéo source et revenir après la lecture." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Revenir à Fichiers après la lecture confirme que les commandes de lecture n’ont ni remplacé ni modifié la vidéo stockée. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La lecture utilise l’URL brute autorisée du fichier ; dosya n’enregistre pas d’abord la vidéo entière dans un fichier local visible par l’utilisateur. La position, le volume et l’état du plein écran sont des états temporaires de la visionneuse.

## Résultat attendu

Une diffusion compatible répond aux commandes de lecture, de pause, de position, de volume et de plein écran de Chromium. Fermer la visionneuse ne modifie pas l’objet cloud stocké.

## Dépannage

Si l’interface affiche **« Cette application ne peut pas décoder cette vidéo. Téléchargez-la et ouvrez-la dans un lecteur comme VLC, qui décode tous les formats. »**, sélectionnez **Télécharger** et ouvrez la copie dans un lecteur adapté. AVI, WMV ou MKV avec audio DTS ou vidéo 10 bits peuvent être correctement acheminés sans que les codecs soient pris en charge.

Si la lecture s’interrompt sans afficher le message de décodage, vérifiez l’accès au réseau et rouvrez le fichier. Une extension de fichier seule ne garantit pas que chaque flux qu’il contient est pris en charge.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Gérer la file d’attente audio](/files/audio-queue)
