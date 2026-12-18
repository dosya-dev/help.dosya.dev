---
{
  "articleId": "hc-album-create",
  "locale": "fr",
  "revision": 1,
  "title": "Créer et gérer des albums",
  "summary": "Créez un album Galerie, Voyage, Récit ou Planche, ajoutez ou importez des photos, retirez des photos sans risque et supprimez un album sans perdre de fichiers.",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* et apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Ce que voient les autres membres d’un dossier d’album privé dans Fichiers a été confirmé dans le code uniquement, pas sur un espace de travail réel.",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "créer un album",
    "nouvel album",
    "album photo",
    "supprimer un album",
    "retirer une photo d’un album",
    "type d’album",
    "album de voyage",
    "album récit",
    "album planche"
  ],
  "sourceRevision": 1,
  "sourceHash": "fffb39a32e12dd3db7d46fb52afb69abb8f76dedbfb4314e125e0e23be200497"
}
---
Un album rassemble des photos et des vidéos venant de n’importe où dans l’espace de travail, sans les déplacer. Vous pouvez en créer un pour un voyage, un événement ou un projet, changer son apparence plus tard et le partager quand vous êtes prêt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="Quatre volets : choisir un type d’album, lui donner un nom, ajouter des photos depuis la bibliothèque et vérifier l’album terminé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ajouter des photos ne fait que les lier. Importer dans un album enregistre le fichier dans le dossier de l’album. <a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choisir un type

Quand vous sélectionnez **Nouvel album**, la boîte de dialogue vous demande quelle apparence donner à l’album. Vous pouvez la modifier à tout moment avec **Changer le type**, sans que vos photos changent.

- **Galerie :** toutes les photos dans une grille, par date.
- **Voyage :** une carte de l’itinéraire avec les photos classées par lieu. Les photos sans position se placent à la fin, sous « Sans lieu ».
- **Récit :** de grandes photos avec des légendes, jour après jour. Les propriétaires et les éditeurs peuvent ajouter à chaque photo une légende de 280 caractères au plus.
- **Planche :** une mosaïque d’idées sans dates, les dernières importations en premier.

Pour créer un album, vous devez avoir le droit de créer des dossiers, car chaque album a son propre dossier (voir plus bas).

## Étapes

1. Dans Album, ouvrez l’onglet **Albums** et sélectionnez **Nouvel album**.
2. Choisissez Galerie, Voyage, Récit ou Planche.
3. Saisissez un **Nom** (120 caractères au plus) et, si vous le souhaitez, une description.
4. Sélectionnez le bouton de création, par exemple **Créer la galerie** : l’album s’ouvre.
5. Sélectionnez **Ajouter des photos** pour choisir dans votre bibliothèque, ou **Importer** pour envoyer de nouvelles photos depuis cet ordinateur.
6. Vérifiez le nombre de photos dans l’en-tête et ouvrez une photo pour confirmer que c’est bien celle que vous vouliez.

Les nouveaux albums sont privés. La boîte de dialogue indique **Vous seul voyez cet album tant que vous ne le partagez pas**. Pour le partager, consultez [Partager un album avec votre équipe ou par lien](/files/album-share).

## Le dossier de l’album

Chaque album a un dossier dans Fichiers, sous **Albums**. Tant que l’album est privé, ce dossier s’appelle simplement « Album », pour que son titre reste caché. Au premier partage de l’album, le dossier prend le nom de l’album.

- **Ajouter des photos** ne déplace ni ne copie jamais un fichier. L’album pointe vers la photo là où elle se trouve déjà.
- **Importer** enregistre les nouvelles photos dans le dossier de l’album.
- Ce dossier est un dossier ordinaire. Les membres qui peuvent ouvrir le dossier Albums dans Fichiers voient les photos que vous y importez, même si l’album lui-même est privé. Gardez vos photos privées dans un dossier restreint et ajoutez-les à l’album depuis ce dossier.

## Retirer des photos

Sélectionnez des photos dans l’album et choisissez **Retirer de l’album**. Les fichiers restent dans Fichiers. Les photos stockées dans le dossier de l’album ne peuvent pas simplement être retirées. Une boîte de dialogue intitulée **Stocké dans le dossier de cet album** propose **Sortir de cet album**, qui les déplace vers le dossier de votre choix, ou **Supprimer**, qui les envoie dans les éléments supprimés.

## Supprimer un album

Seul le propriétaire de l’album peut le supprimer. Sélectionnez l’icône de corbeille, puis **Supprimer l’album**. L’option **Conserver le dossier de l’album et ses fichiers** est cochée par défaut : aucune photo n’est donc supprimée. Décochez-la pour envoyer aussi le dossier dans les éléments supprimés. Les liens de partage de l’album cessent alors de fonctionner.

## Quand un membre part

Un propriétaire ou un administrateur voit **Albums de membres partis** dans l’onglet Albums. Sélectionnez **Reprendre** pour devenir propriétaire de l’album, afin que quelqu’un puisse de nouveau le renommer, le partager ou le supprimer.

## Résultat attendu

L’album liste les photos choisies, chaque photo s’ouvre toujours depuis son dossier d’origine, et la carte de l’onglet Albums affiche **Vous seul voyez cet album** jusqu’à ce que vous le partagiez.

## Guides associés

- [Parcourir vos photos et vidéos dans Album](/files/album-photos)
- [Voir vos photos par lieu et par voyage](/files/album-places)
- [Restaurer des fichiers et dossiers supprimés](/files/restore-deleted)
