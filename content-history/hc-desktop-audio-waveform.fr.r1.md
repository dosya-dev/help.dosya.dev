---
{
  "articleId": "hc-desktop-audio-waveform",
  "locale": "fr",
  "revision": 1,
  "title": "Naviguer dans l’audio avec la forme d’onde sur ordinateur",
  "summary": "Naviguez précisément dans un aperçu audio sur ordinateur, utilisez les raccourcis et voyez quand le lecteur passe à un simple curseur pour les pistes volumineuses ou non prises en charge.",
  "category": "desktop",
  "articleSlug": "desktop-audio-waveform",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources locales examinées le 2026-10-14 : apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/Waveform.tsx, apps/desktop/src/renderer/components/files/audio/usePeaks.ts, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, packages/audio-player/src/peaks/extract.ts et apps/desktop/tests/e2e/audio-viewer.spec.ts. Points vérifiés : plafond d’analyse de 80 Mio, sauts au clavier de cinq et quinze secondes, pics en cache, commande de position de remplacement et erreur de décodage. Le comportement en production n’a pas été retesté.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "forme d’onde audio sur ordinateur",
    "lecture multimédia sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "1206ac3e97dcc1062c6026f8a1f99c3739998b1ad3013b84c6d2c4f668c45a4b"
}
---
L’aperçu audio sur ordinateur affiche une forme d’onde interactive pour les pistes analysables. Cette aide à la lecture ne change que la position dans le lecteur, jamais le fichier audio ni ses métadonnées dans le cloud.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp" alt="Aperçu audio avec forme d’onde interactive, temps écoulé et conditions d’affichage du curseur Seek de remplacement." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Utilisez les barres affichées pour naviguer avec précision. Au-delà de 80 Mio ou si l’analyse échoue, utilisez le curseur accessible **Position** à la place. <a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez un fichier audio que vous pouvez consulter dans l’espace de travail actif. dosya utilise ce lecteur pour les extensions MP3, WAV, OGG/OGA, Opus, FLAC, AAC, M4A, MKA et WMA, mais la lecture exige que Chromium dispose du codec requis. L’analyse de la forme d’onde est limitée à **80 Mio**.

## Étapes

1. Dans **Fichiers**, ouvrez un fichier audio et attendez que sa durée s’affiche.
2. Survolez la forme d’onde pour lire le temps correspondant, puis cliquez ou faites glisser jusqu’au point voulu. La partie pleine indique l’audio déjà lu. La tête de lecture verticale marque la position actuelle.
3. Placez le focus sur la forme d’onde, puis appuyez sur **Left Arrow** ou **Right Arrow** pour avancer ou reculer de cinq secondes. En lecture normale, **J** et **L** font des sauts de 15 secondes. **Espace** ou **K** alterne entre lecture et pause. Les raccourcis sont ignorés si le focus est dans un champ de formulaire.
4. Comparez le temps écoulé, à gauche de la forme d’onde, à la durée totale, à droite.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue Files de dosya sur ordinateur pour ouvrir le bon fichier audio avant de tester la navigation." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ouvrez la piste voulue dans le cloud depuis cette vue des fichiers sur ordinateur, puis comparez la tête de lecture aux indications de temps. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le lecteur met les pics calculés en cache par identifiant et version du fichier. Au-delà de 80 Mio, si le téléchargement pour analyse échoue ou si le flux est indécodable, un curseur standard **Position** remplace la forme d’onde. Ce remplacement n’arrête pas à lui seul la lecture audio.

## Résultat attendu

La tête de lecture rejoint la position choisie et la lecture y reprend. Aucun fichier, aucune version ni aucun événement d’activité n’est créé : la position de lecture reste un état local du lecteur.

## Dépannage

Si le lecteur affiche **« This app can't decode this audio format. Download the file to play it in another app. »**, téléchargez le fichier et ouvrez-le dans un lecteur compatible. C’est fréquent avec les fichiers WMA ou ceux dont l’extension masque un codec non pris en charge.

Si un simple curseur reste affiché, vérifiez que le fichier ne dépasse pas 80 Mio et réessayez avec une connexion stable. Le curseur permet toujours de naviguer, même si la génération des pics est indisponible.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Gérer la file d’attente audio](/files/audio-queue)
