---
{
  "articleId": "hc-music-get-started",
  "locale": "fr",
  "revision": 1,
  "title": "Écouter votre musique dans dosya",
  "summary": "Ouvrez Musique pour écouter les morceaux que vous conservez dans Fichiers, avec des albums et des artistes construits à partir de leurs tags, et voyez quels formats et dossiers sont pris en compte.",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts et apps/api/src/pages/api/upload/[sessionId]/complete.ts. Le temps nécessaire pour qu’une grande bibliothèque existante apparaisse après la première ouverture de Musique n’a pas été mesuré en production.",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "Musique",
    "bibliothèque musicale",
    "écouter ma musique",
    "écouter de la musique dans dosya",
    "lecteur de musique",
    "À l’écoute",
    "formats audio pris en charge"
  ],
  "sourceRevision": 1,
  "sourceHash": "ae090654d5ebcf165d87b3b1ee2c9f5ba3886860c8de5d1f837b6dba7e044b1a"
}
---
Musique est un lecteur de musique construit à partir de vos fichiers. Nous trouvons les morceaux que vous conservez dans dosya et créons les albums et les artistes à partir de leurs tags : vous n’avez rien à trier à la main. Les morceaux restent à leur place dans Fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir Musique depuis la barre latérale Fichiers, lire l’écran de présentation, parcourir À l’écoute et lancer un morceau." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Musique trouve les morceaux que vous conservez déjà dans Fichiers et les regroupe selon leurs tags. <a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Musique fait partie de chaque espace de travail qui n’est pas chiffré de bout en bout. Si vous voyez **Musique n’est pas disponible dans cet espace.**, la fonction y est désactivée. Contactez l’assistance et nous vérifierons.
- Votre rôle doit inclure **Accéder à Musique**. Les rôles intégrés Propriétaire, Admin, Membre et Lecteur l’incluent.
- Musique fonctionne dans l’application web, l’application de bureau et l’application mobile. Vos playlists vous suivent de l’une à l’autre, et jusque dans la voiture avec CarPlay.

## Quels morceaux apparaissent

- **Formats :** MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA et MKA.
- **Dossiers :** tous les fichiers audio de l’espace de travail hors éléments supprimés, dans n’importe quel dossier. Vous ne voyez que les morceaux que vous pouvez ouvrir dans Fichiers.
- **Tags :** nous lisons le titre, l’artiste, l’album, l’artiste de l’album, les numéros de piste et de disque, l’année, le genre et la pochette intégrée. Un morceau sans tag de titre affiche son nom de fichier.
- **Taille de la bibliothèque :** jusqu’à 10 000 morceaux par espace de travail. Au-delà, ce sont les importations les plus récentes qui sont utilisées.

## Étapes

1. Dans la barre latérale Fichiers, sélectionnez **Musique**. Elle se trouve juste sous Album.
2. Sur l’écran de présentation, **Toute votre musique au même endroit**, sélectionnez **À l’écoute**. Si vous n’avez pas encore de musique, sélectionnez d’abord **Ajouter des morceaux**.
3. Utilisez les onglets : **À l’écoute**, **Playlists**, **Albums**, **Artistes** et **Morceaux**.
4. Sélectionnez un morceau, un album ou une playlist pour lancer la lecture.
5. Observez la barre du lecteur en bas de l’écran. La ligne Musique de la barre latérale affiche un petit égaliseur pendant la lecture.
6. Vérifiez **Reprendre l’écoute** dans À l’écoute. Le morceau que vous avez écouté doit y figurer en premier.

**Ajouter des morceaux** n’importe que des fichiers audio et les place dans un dossier **Musique** de premier niveau si vous avez le droit de créer des dossiers. Les autres fichiers sont ignorés avec le message **Nous avons laissé de côté les fichiers qui ne sont pas des morceaux.** Les nouvelles importations sont lues en quelques secondes. Les morceaux arrivés autrement, par exemple par synchronisation ou SFTP, apparaissent en quelques minutes.

## À l’écoute

- **Reprendre l’écoute :** les six derniers éléments écoutés.
- **Pour vous :** **Favoris**, **Ajoutés récemment** (30 derniers jours), **Les plus écoutés** (vos 30 derniers jours) et **Tags manquants**.
- **Playlists**, **Vos albums** et **D’après les tags des morceaux**, chacun avec **Voir tout**.

Une écoute est comptée après 30 secondes, ou à la fin d’un morceau plus court.

## Résultat attendu

Vos morceaux apparaissent sous **Morceaux**, regroupés en albums et en artistes selon leurs tags, et se lisent depuis n’importe quelle page de Musique.

## Guides associés

- [Créer, partager et ordonner des playlists](/files/music-playlists)
- [Utiliser le lecteur Musique et l’écran Lecture en cours](/files/music-player)
- [Corriger les morceaux absents ou mal regroupés dans Musique](/files/music-missing-songs)
- [Parcourir votre bibliothèque audio dosya en voiture](/files/carplay-browse-library)
