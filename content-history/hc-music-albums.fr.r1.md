---
{
  "articleId": "hc-music-albums",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un album dans Musique ou utiliser les albums issus de vos tags",
  "summary": "Comprenez les deux sortes d’albums de Musique, créez votre propre album avec une pochette et des informations, et sachez que le modifier ne change jamais vos fichiers audio.",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts et apps/api/src/pages/api/upload/[sessionId]/complete.ts. Les choix de suppression d’album ont été lus dans le code des applications de bureau et mobile ; les boîtes de dialogue de bureau et du téléphone n’ont pas été ouvertes.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "album de musique",
    "album d’après les tags",
    "créer un album",
    "modifier un album",
    "pochette d’album",
    "EP",
    "single",
    "Vos albums"
  ],
  "sourceRevision": 1,
  "sourceHash": "3348e9251e55f7e6996cdbc8ff037a600f075390de121dafdb5ff659d7ff0d44"
}
---
L’onglet **Albums** de Musique comporte deux sections. Elles se ressemblent mais ne fonctionnent pas de la même façon.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="Quatre volets : l’onglet Albums, la création d’un album, l’ajout de morceaux et la vérification des informations de l’album." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Les albums issus de vos tags sont créés pour vous. Vos albums sont ceux que vous créez et modifiez vous-même. <a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

- **D’après les tags des morceaux** regroupe des albums créés pour vous à partir des tags d’album et d’artiste de l’album présents dans vos fichiers. Vous ne pouvez ni les modifier, ni les partager, ni en changer l’ordre. Pour en changer un, modifiez les tags dans les fichiers eux-mêmes.
- **Vos albums** sont les albums que vous ou un membre de votre équipe avez créés avec **Nouvel album**. Vous choisissez la pochette, les informations, les morceaux et qui peut les voir.

## Comment les albums issus des tags sont regroupés

Des morceaux forment un même album quand ils partagent un nom d’album et un artiste de l’album, ou l’artiste s’il n’y a pas d’artiste de l’album. Les majuscules et les espaces en trop sont ignorés. Les pistes sont listées dans l’ordre des disques et des pistes. Les morceaux sans tag d’album ne font partie d’aucun album issu des tags, mais ils apparaissent toujours sous **Morceaux**. Consultez [Corriger les morceaux absents ou mal regroupés dans Musique](/files/music-missing-songs).

## Étapes

1. Dans Musique, ouvrez **À l’écoute** ou **Albums** et sélectionnez **Nouvel album**. Si le bouton est grisé, votre rôle ne permet pas de créer des albums, car il ne permet pas de créer des dossiers.
2. Ajoutez une pochette, un titre et un artiste.
3. Choisissez un type : Album, EP, Single, Live, Mixtape ou Compilation, et ajoutez si vous le souhaitez une date de sortie, un genre et une description.
4. Ajoutez des morceaux, puis choisissez qui peut voir l’album : vous seul, des personnes choisies ou tout l’espace de travail.
5. Enregistrez, puis ouvrez l’album depuis **Vos albums**.
6. Vérifiez l’ordre des pistes et sélectionnez **Lire** pour confirmer le premier morceau.

## Ce que change la modification

**Modifier l’album** ne change que l’album dans dosya. Les tags de vos fichiers audio restent les mêmes : les morceaux restent donc aussi regroupés dans leur album d’origine issu des tags. Renommer un album renomme aussi son dossier.

Chaque album que vous créez a son propre dossier dans Fichiers, sous **Musique**, qui porte le nom de l’album.

## Supprimer un album

- **Application web :** supprimer un album conserve son dossier et les morceaux qu’il contient.
- **Applications de bureau et mobile :** vous choisissez **Supprimer l’album, garder le dossier** ou **Supprimer l’album et son dossier**. La seconde option envoie le dossier et ses morceaux dans les éléments supprimés, d’où vous pouvez les restaurer.

## Résultat attendu

Votre album apparaît sous **Vos albums** avec votre pochette et votre ordre, et les albums issus des tags continuent de correspondre aux tags des fichiers.

## Guides associés

- [Écouter votre musique dans dosya](/files/music-listen)
- [Créer, partager et ordonner des playlists](/files/music-playlists)
- [Lire le titre et l’artiste dans les métadonnées audio](/files/audio-metadata)
