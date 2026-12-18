---
{
  "articleId": "hc-music-playlists",
  "locale": "fr",
  "revision": 1,
  "title": "Créer, partager et ordonner des playlists",
  "summary": "Créez une playlist dans Musique, ajoutez des morceaux depuis Fichiers, réordonnez-les ou retirez-les, partagez la playlist avec des membres de l’espace de travail et supprimez-la sans perdre de morceaux.",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts et apps/api/src/pages/api/upload/[sessionId]/complete.ts. Le retour dans sa playlist d’un morceau restauré depuis les éléments supprimés a été déduit des requêtes, pas testé.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "playlist",
    "créer une playlist",
    "partager une playlist",
    "réordonner une playlist",
    "supprimer une playlist",
    "ajouter des morceaux à une playlist",
    "playlist collaborative"
  ],
  "sourceRevision": 1,
  "sourceHash": "ce51ff5a5ba80608db2e18a73d348ead50ccdd21b9c7b7d0f42810a3e4088d3d"
}
---
Une playlist est votre propre liste de morceaux, venant de n’importe où dans l’espace de travail. Les morceaux restent à leur place dans Fichiers. La liste ne fait que pointer vers eux : déplacer ou renommer un fichier ne la casse donc pas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="Quatre volets : créer une playlist, ajouter des morceaux depuis Fichiers, la partager avec un rôle et vérifier l’ordre des morceaux." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Une playlist ne fait que pointer vers des morceaux : les fichiers restent à leur place dans Fichiers. <a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans Musique, sélectionnez **Nouvelle playlist** dans À l’écoute ou dans l’onglet Playlists.
2. Saisissez un nom (120 caractères au plus) et, si vous le souhaitez, une description, puis sélectionnez **Créer**. La nouvelle playlist s’ouvre.
3. Sélectionnez **Ajouter des morceaux**. Faites une recherche dans la liste **Audio dans Fichiers**, cochez des morceaux ou utilisez **Tout sélectionner**, puis sélectionnez le bouton d’ajout.
4. Faites glisser les lignes pour changer l’ordre, ou utilisez **Monter** et **Descendre** dans le menu d’une ligne.
5. Pour retirer un morceau, ouvrez le menu de sa ligne et choisissez **Retirer de la playlist**.
6. Sélectionnez **Lire** ou **Aléatoire**, puis vérifiez que le premier morceau est bien celui attendu.

Les morceaux déjà présents dans la playlist portent la mention « Dans la playlist » et ne peuvent pas être ajoutés deux fois. Une playlist contient jusqu’à 5 000 morceaux. Quand elle est pleine, vous voyez **Cette playlist est pleine**.

## Partager une playlist

Les nouvelles playlists sont privées. La boîte de dialogue indique **Vous seul voyez cette playlist tant que vous ne la partagez pas.** Les propriétaires et administrateurs de l’espace de travail ne voient pas non plus vos playlists privées.

1. Ouvrez la playlist et sélectionnez **Partager**. Seul son propriétaire peut la partager.
2. Ajoutez des personnes par leur nom ou leur adresse e-mail, ou activez **Tout le monde dans cet espace de travail**.
3. Attribuez à chaque personne **Peut écouter**, **Peut ajouter des morceaux** ou **Peut modifier**.

Une playlist peut être partagée avec 100 personnes au plus. Il n’existe pas de lien public pour les playlists. Une personne qui ne peut pas ouvrir un morceau dans Fichiers ne le voit pas, et la playlist lui indique combien de morceaux sont masqués.

Si deux personnes modifient la même playlist en même temps, vous pouvez voir **Cette playlist a changé. Nous l’avons rechargée, réessayez.** Refaites votre modification sur la version à jour.

## Renommer ou supprimer

Ouvrez **Autres actions** sur la playlist. **Renommer** est accessible au propriétaire et aux éditeurs. **Supprimer la playlist** est réservé au propriétaire et demande d’abord **Vous confirmez ?**. Supprimer une playlist ne supprime jamais les fichiers des morceaux.

## Sur le téléphone et l’ordinateur

- **Application mobile :** réordonnez avec Monter et Descendre, et utilisez **Enregistrer hors ligne** pour garder une playlist sur le téléphone.
- **Application de bureau :** activez **Garder sur ce Mac** sur une playlist pour l’écouter sans connexion. Les morceaux conservés sont listés sous **Sur ce Mac**.

## Résultat attendu

La playlist affiche les morceaux dans votre ordre, les personnes avec qui vous l’avez partagée voient les bonnes commandes, et les fichiers des morceaux restent intacts.

## Guides associés

- [Écouter votre musique dans dosya](/files/music-listen)
- [Créer un album dans Musique ou utiliser les albums issus de vos tags](/files/music-albums)
