---
{
  "articleId": "hc-album-memories",
  "locale": "fr",
  "revision": 1,
  "title": "Voir, enregistrer ou désactiver les Souvenirs",
  "summary": "Comprenez quelles photos Souvenirs sélectionne, lisez un souvenir, enregistrez-le comme album, masquez un souvenir, un jour ou une photo, et désactivez Souvenirs.",
  "category": "files",
  "articleSlug": "album-memories",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* et apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. La sélection quotidienne a été vérifiée d’après le code de sélection ; les souvenirs d’une vraie bibliothèque couvrant plusieurs années n’ont pas été examinés.",
  "related": [
    "hc-album-get-started",
    "hc-album-archive",
    "hc-album-create"
  ],
  "keywords": [
    "Souvenirs",
    "ce jour-là",
    "photos d’il y a quelques années",
    "masquer un souvenir",
    "désactiver les souvenirs",
    "enregistrer un souvenir comme album",
    "temps forts photos"
  ],
  "sourceRevision": 1,
  "sourceHash": "e98dc9a2dbfb745daf5c7d19dff7fadd32ec0ac89b4ee0b069ae99bfafcf5900"
}
---
Les Souvenirs font remonter les photos prises ce jour-là les années précédentes, vos voyages récents et le mois dernier. Ils s’affichent sous forme de bandeau de cartes en haut de l’onglet **Photos** d’Album. Vous seul voyez vos souvenirs, et nous n’envoyons ni e-mail ni notification push à leur sujet.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-memories-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-memories-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-memories-help-workflow-2026-12-18.webp" alt="Quatre volets : le bandeau Souvenirs dans Photos, la lecture d’un souvenir, le masquage d’un jour et l’ouverture des paramètres des souvenirs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Les Souvenirs sont personnels : vous seul voyez ceux qui sont créés pour vous. <a class="workflow-map-full" href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-memories-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Les différents souvenirs

| Carte | Nécessite au moins |
|---|---|
| « Il y a {n} ans » ou « Cette semaine, il y a {n} ans » | 3 photos |
| Un lieu, il y a quelques années | 8 photos |
| « Votre voyage : » suivi d’un lieu, de 3 à 14 jours après la fin du voyage | 10 photos |
| « Temps forts de » suivi du mois dernier, du 1er au 7 du mois | 20 photos |

Vous voyez au plus six souvenirs par jour, chacun avec 30 photos au maximum. Les captures d’écran, les quasi-doublons et les photos en rafale superflues sont ignorés, et vos favoris passent en premier. Les photos archivées ne sont jamais utilisées.

## Étapes

1. Dans Album, ouvrez **Photos** et regardez le bandeau **Souvenirs**.
2. Sélectionnez une carte pour la lire en plein écran. Chaque photo s’affiche pendant cinq secondes.
3. Utilisez **Pause**, **Photo suivante** et **Photo précédente** pour la parcourir.
4. Ouvrez le menu **⋯** et choisissez **Enregistrer comme album** pour la conserver sous forme d’album Récit privé.
5. Ou choisissez **Masquer ce souvenir**, **Ne pas afficher cette photo dans Souvenirs** ou **Ne pas afficher les souvenirs de ce jour**.
6. Vérifiez le résultat : un souvenir enregistré affiche **Ouvrir l’album**, et un souvenir masqué disparaît du bandeau.

## Désactiver Souvenirs ou rétablir des éléments

Sélectionnez l’icône d’engrenage à côté du bandeau pour ouvrir **Paramètres des souvenirs**.

- Désactivez **Afficher les souvenirs** pour ne plus les voir. Les autres membres gardent les leurs.
- Sous **Souvenirs masqués**, **Jours masqués** et **Photos masquées**, sélectionnez **Afficher à nouveau** pour annuler un masquage.

Si le bandeau indique **Aucun souvenir aujourd’hui**, il n’y avait pas assez de photos de ce jour les années précédentes. C’est normal pour une bibliothèque récente, et le bandeau se remplit à mesure que vos photos couvrent davantage d’années.

Si le bandeau n’apparaît jamais, Souvenirs est peut-être désactivé pour l’espace de travail. Contactez l’assistance et nous vérifierons.

## Résultat attendu

Le bandeau n’affiche que des photos que vous pouvez encore ouvrir, et rien de ce que vous avez masqué ne revient tant que vous ne sélectionnez pas **Afficher à nouveau**.

## Guides associés

- [Parcourir vos photos et vidéos dans Album](/files/album-photos)
- [Archiver des photos pour alléger la chronologie](/files/album-archive)
