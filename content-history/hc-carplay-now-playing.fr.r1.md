---
{
  "articleId": "hc-carplay-now-playing",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser les commandes Now Playing en voiture",
  "summary": "Contrôlez l’audio dosya actif dans CarPlay, comprenez la file et les métadonnées, puis reprenez sans risque après un échec de lecture en flux ou d’accès à la session.",
  "category": "files",
  "articleSlug": "carplay-now-playing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/player/controller.ts, apps/mobile/src/player/service.ts et apps/mobile/src/player/metadata/triggers.ts le 2026-10-14. Les commandes du véhicule n’ont pas été testées en production.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay Now Playing",
    "audio en voiture",
    "Aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "4b55be5eeedddc8ce883c4872fbb54ce583b415c08b594ae050f34cffd077c47"
}
---
CarPlay utilise l’écran Now Playing partagé d’Apple pour la session audio dosya active. dosya fournit la file et les métadonnées. Le véhicule définit la présentation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" alt="Now Playing CarPlay : URL audio actives, commandes de lecture, métadonnées et une relance avant de sauter la piste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez une piste cloud dans la file native, puis utilisez les commandes du véhicule pendant que dosya résout les URL et les métadonnées. <a class="workflow-map-full" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Comportement de lecture

Cette fonction iOS exige l’autorisation audio CarPlay d’Apple. La vue s’ouvre pendant la lecture ou la mise en mémoire tampon. dosya désactive ses boutons Up Next et album-artiste.

Le service propose lecture, pause, suivant, précédent et déplacement dans la piste. La commande distante Next boucle en fin de file non vide. Les pistes active et suivante reçoivent des URL actives ; les autres au besoin. Une file de dossier ne contient que des audios déverrouillés, au plus 500.

Titre, artiste, image, progression et état passent par le centre multimédia natif. Sans métadonnées, le nom sans extension finale et le nom du dossier ou de la source servent de repli. Les tags ID3 ou MP4 en cache peuvent remplacer titre, artiste et image.

## Étapes

1. Garez-vous, connectez l’iPhone et ouvrez **dosya**.
2. Choisissez un audio déverrouillé et attendez la mise en mémoire tampon.
3. Ouvrez Now Playing et vérifiez le titre.
4. Testez Pause, Play et le déplacement dans la piste si disponibles.
5. Avec plusieurs pistes, utilisez Next et vérifiez l’audio et les métadonnées.
6. Rangez le téléphone avant de conduire.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu sur téléphone pour vérifier la source si CarPlay affiche des métadonnées audio inattendues." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez la source sur le téléphone si CarPlay affiche un nom de fichier par défaut ou ne passe pas à la piste attendue. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La voiture et le téléphone contrôlent une session native. Les commandes agissent sur la même file sans modifier les fichiers cloud.

Après un échec, dosya obtient une nouvelle URL et réessaie une fois à la position précédente. Si l’essai échoue, le téléphone affiche **Impossible de lire « title », passage à la piste suivante.** et avance si possible. L’audio en cache peut survivre à une coupure. Sans cache, les éléments exigent un accès.

## Dépannage

- **Now Playing ne s’ouvre pas.** Lancez d’abord un audio.
- **Up Next est absent.** dosya le désactive explicitement.
- **Seul un nom de fichier apparaît.** Attendez la mise en cache et l’extraction des tags.
- **dosya est absent de la voiture.** Vérifiez la version iOS autorisée et la compatibilité CarPlay. Android Auto n’est pas implémenté ici.

## Guides associés

- [Commandes d’aperçu multimédia](/files/media-preview-controls)
- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
