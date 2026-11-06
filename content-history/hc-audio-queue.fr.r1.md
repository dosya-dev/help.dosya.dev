---
{
  "articleId": "hc-audio-queue",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer la file d’attente audio",
  "summary": "Utilisez les files d’attente audio web et mobile de dosya : ordre des pistes, plafond mobile de 500 pistes et reprise si une piste ne se décode ou ne se charge pas.",
  "category": "files",
  "articleSlug": "audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/mobile/src/player/queue.ts et apps/mobile/src/player/controller.ts. La lecture en production n’a pas été testée et aucune action n’y a été effectuée.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "file d’attente audio",
    "aperçus multimédias et de documents",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "b63a223d0885d06aff148ec93e8551f5669c31b4c62733a314c50abc106ac9de"
}
---
La visionneuse web crée **À suivre** à partir des fichiers audio de sa liste déjà chargée. Sur mobile, les pages restantes du même dossier peuvent être chargées avec les mêmes filtre et tri, jusqu’à 500 pistes lisibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-workflow-map-2026-10-14.webp" alt="Processus de file d’attente audio : ordre À suivre, indicateur actif, sélection directe, changement de piste et plafond mobile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez d’abord l’ordre affiché, puis choisissez une ligne ou utilisez Piste précédente et Piste suivante pour tester la navigation dans la file. <a class="workflow-map-full" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez un fichier audio sans restriction dans le dossier voulu. Sur mobile, la file exclut les fichiers dont le mode de verrouillage n’est pas **none**. Un fichier audio verrouillé peut avoir un mode de lecture intégré distinct après déverrouillage.
- Vérifiez le tri et le filtre de Fichiers sur mobile : la file conserve cet ordre en chargeant les pages suivantes.
- Le web ne charge pas les pages encore absentes de la liste pour **À suivre**. Une piste absente des fichiers de la visionneuse n’apparaît pas simplement parce qu’elle existe ailleurs dans le dossier.

## Étapes

1. Lancez un aperçu audio et repérez **À suivre**. Le nombre indique les pistes voisines disponibles dans la visionneuse actuelle.
2. Repérez la ligne active. Son numéro est remplacé par trois barres, animées pendant la lecture et fixes en pause.
3. Sélectionnez une autre ligne pour passer directement à cette piste. La source du lecteur, les tags, la forme d’onde, la boucle et l’index actif s’actualisent pour ce fichier.
4. Utilisez **Piste suivante** pour avancer d’une ligne. À la fin naturelle d’une piste, le web passe aussi à la suivante. La commande est désactivée sur la dernière.
5. Utilisez **Piste précédente**. Après plus de 3 secondes de lecture, la piste repart à 0. À 3 secondes ou moins, la commande choisit la ligne précédente et reste désactivée au début de la file.
6. Sur mobile, **Aléatoire** mélange uniquement les pistes après celle en cours et peut rétablir l’ordre initial. **Répéter** passe du mode désactivé à la répétition de la file, puis de la piste. Au-delà de 500 pistes admissibles dans un dossier, le message est **La file d’attente est limitée à 500 pistes.**

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visionneuse multimédia dosya montrant la liste de fichiers dont sont tirées les pistes voisines de la file d’attente audio web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La file web suit les pistes audio voisines de la visionneuse ouverte. Elle ne déplace ni ne duplique leurs objets cloud. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Limites actuelles du web et reprise

La liste web **À suivre** est en lecture seule. Choisir une ligne change la lecture, mais aucune commande ne permet de réordonner par glissement ou de retirer une piste. Les boutons **Lecture aléatoire** et **Répéter la liste** n’ont actuellement aucune action de modification. Vérifiez l’ordre avec les lignes et les commandes de changement de piste, sans supposer que ces boutons l’ont modifié.

Si le web affiche **Ce navigateur ne peut pas décoder ce format audio. Téléchargez le fichier pour le lire dans une autre application.**, la file reste intacte, mais cette piste ne peut pas être lue dans le navigateur. Le téléchargement crée une copie locale distincte. Les opérations sur la file ne déplacent, ne copient, ne renomment ni ne suppriment les fichiers cloud. La file web est reconstruite, pas conservée comme liste de lecture.

## Résultat attendu

La ligne surlignée correspond à la piste audible. La sélection directe et les commandes de changement de piste suivent l’ordre affiché. Sur mobile, la file s’arrête à 500 éléments. Les fichiers cloud restent dans leurs dossiers.

## Guides associés

- [Commandes d’aperçu multimédia](/files/media-preview-controls)
- [Afficher l’aperçu des fichiers](/files/preview-files)
