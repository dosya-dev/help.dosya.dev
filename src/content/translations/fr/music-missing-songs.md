---
{
  "articleId": "hc-music-missing-songs",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger les morceaux absents ou mal regroupés dans Musique",
  "summary": "Découvrez pourquoi un morceau n’est pas dans Musique, s’affiche avec Artiste inconnu ou se retrouve dans le mauvais album, et corrigez-le avec la liste Tags manquants et les tags du fichier.",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts et apps/api/src/pages/api/upload/[sessionId]/complete.ts. La relecture des tags d’une version remplacée d’un morceau n’a pas été confirmée.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "morceau absent de Musique",
    "Artiste inconnu",
    "Album inconnu",
    "tags manquants",
    "mauvais album",
    "la musique ne s’affiche pas",
    "morceaux qui n’apparaissent pas"
  ],
  "sourceRevision": 1,
  "sourceHash": "1ddb7a7eea39e3cd85eb6e7e4e8fc28de0dffe653f6942cca5749b1166c95ea0"
}
---
Musique construit sa bibliothèque à partir des fichiers de Fichiers et des tags qu’ils contiennent. Quand un morceau manque ou se trouve au mauvais endroit, la cause figure presque toujours parmi les vérifications ci-dessous.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="Quatre volets : vérifier le format du fichier, ouvrir Tags manquants, corriger les tags et réimporter le fichier, puis rechercher dans Morceaux." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La plupart des morceaux manquants ou des albums éclatés viennent des tags contenus dans les fichiers. <a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Un morceau est totalement absent de Musique

- **Le format n’est pas pris en charge.** Musique lit les formats MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA et MKA. Les autres fichiers audio restent dans Fichiers.
- **Il se trouve dans les éléments supprimés.** Restaurez-le et il revient, y compris dans les playlists. Consultez [Restaurer des fichiers et dossiers supprimés](/files/restore-deleted).
- **Vous ne pouvez pas l’ouvrir.** Musique suit vos droits d’accès dans Fichiers. Un dossier restreint, un dossier verrouillé ou un fichier masqué exclut un morceau de votre bibliothèque.
- **Il vient d’arriver.** Les importations faites depuis dosya apparaissent en quelques secondes. Les fichiers ajoutés par synchronisation, SFTP, WebDAV, S3 ou importation sont pris en compte en quelques minutes.
- **La bibliothèque est très volumineuse.** Chaque espace de travail utilise jusqu’à 10 000 morceaux, les plus récents en premier.

## Étapes

1. Ouvrez le morceau dans Fichiers et comparez son extension à la liste ci-dessus.
2. Dans Musique, ouvrez **Morceaux** et saisissez une partie de son titre ou de son nom de fichier dans **Rechercher dans vos morceaux**.
3. Sélectionnez le filtre **Tags manquants** pour voir les morceaux dont nous n’avons pas pu trouver ou lire les tags.
4. Corrigez les tags avec un éditeur de tags sur votre ordinateur, par exemple celui de votre application de musique.
5. Importez de nouveau le fichier corrigé pour que Musique lise les nouveaux tags.
6. Recherchez de nouveau dans **Morceaux** et vérifiez que le titre, l’artiste et l’album sont corrects.

Musique ne modifie jamais les tags de vos fichiers, et **Modifier l’album** non plus.

## Artiste inconnu ou Album inconnu

Un morceau sans tag d’artiste est listé sous **Morceaux** mais pas sous **Artistes**. Les cartes et les pages qui ont besoin d’un nom affichent **Artiste inconnu** ou **Album inconnu**. Ajoutez le tag manquant au fichier pour corriger cela.

## Un album éclaté en plusieurs

Des morceaux forment un même album seulement si le nom de l’album et l’artiste de l’album correspondent. Un artiste invité sur une piste, ou un nom d’album légèrement différent, crée un second album. Donnez à toutes les pistes le même tag **artiste de l’album**, par exemple le groupe principal, et le même nom d’album. Les majuscules et les espaces en trop ne comptent pas.

## Pas de pochette ou pas de paroles

Les pochettes et les paroles viennent de l’intérieur du fichier. Intégrez l’illustration ou les paroles avec votre éditeur de tags, puis importez de nouveau le fichier. Consultez [Corriger des métadonnées audio absentes](/files/audio-troubleshoot-missing-metadata).

## Résultat attendu

Le morceau est listé sous **Morceaux**, figure dans le bon album et chez le bon artiste, et n’apparaît plus sous **Tags manquants**.

## Guides associés

- [Écouter votre musique dans dosya](/files/music-listen)
- [Créer un album dans Musique ou utiliser les albums issus de vos tags](/files/music-albums)
