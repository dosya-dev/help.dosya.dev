---
{
  "articleId": "hc-album-search",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher vos photos par personne, lieu ou date",
  "summary": "Utilisez Rechercher dans vos photos, dans Album, pour retrouver des images par personne nommée, ville ou pays, date, appareil photo, album ou contenu de la photo.",
  "category": "files",
  "articleSlug": "album-search",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* et apps/desktop/src/renderer/pages/album/AlbumLayout.tsx, apps/web/src/components/album/photo-search.tsx. Les forfaits qui incluent la recherche dans le contenu des photos n’ont pas été confirmés ; le guide décrit plutôt les messages de l’application.",
  "related": [
    "hc-album-get-started",
    "hc-album-places",
    "hc-personas",
    "hc-smart-search"
  ],
  "keywords": [
    "rechercher des photos",
    "trouver une photo par lieu",
    "trouver une photo par personne",
    "rechercher une photo par date",
    "rechercher par modèle d’appareil photo",
    "recherche Album"
  ],
  "sourceRevision": 1,
  "sourceHash": "6e2371763ef1a83d3db1f35aca855f1c10ce013cac0c631a1f06e2ec0fc72831"
}
---
Album a son propre champ de recherche, **Rechercher dans vos photos**, en haut de l’onglet Photos. Il ne porte que sur les photos et les vidéos, et il comprend bien plus que les noms de fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-search-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-search-help-workflow-2026-12-18.webp" alt="Quatre volets : saisir du texte dans Rechercher dans vos photos, lire les lignes Lieux et Albums, ouvrir un lieu et vérifier le résultat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La recherche Album porte sur les noms, les lieux, les dates, les appareils photo et les titres d’album. <a class="workflow-map-full" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce que vous pouvez saisir

- **Une personne** que vous avez nommée dans Personas sur cet appareil, par exemple « Ayla ».
- **Un lieu :** une ville ou un pays, comme « Lisbonne » ou « Japon ».
- **Une date :** une année, un mois ou un jour.
- **Un appareil photo**, sa marque ou son modèle, comme « iPhone 15 » ou « X-T5 ».
- **Un album**, par son titre, ou un nom de fichier.
- **Le contenu de la photo**, comme « plage » ou « gâteau », si ce type de recherche est activé pour l’espace de travail.

## Étapes

1. Dans Album, ouvrez **Photos** et sélectionnez **Rechercher dans vos photos**. Dans l’application mobile, touchez l’icône de recherche dans Photos.
2. Saisissez un mot, par exemple le nom d’une ville.
3. Lisez les lignes au-dessus des résultats. Les **Lieux** et les **Albums** correspondants apparaissent en premier.
4. Sélectionnez une carte de lieu pour voir toutes les photos de cette ville ou de ce pays.
5. Sélectionnez **Photos** en haut pour revenir en arrière sans perdre votre recherche.
6. Ouvrez la photo voulue et vérifiez sa date et son lieu dans les détails.

Les photos archivées apparaissent toujours dans les résultats, avec la mention « Archivée ».

## Quand rien ne correspond

Si vous voyez **Aucune photo ne correspond à** suivi de vos mots, essayez un autre mot, un lieu ou une personne. Les noms ne fonctionnent que pour les personnes nommées dans Personas, et les lieux uniquement pour les photos qui portent une position.

La recherche dans le contenu des photos dépend de votre forfait et du paramètre Recherche IA de l’espace de travail. Vous pouvez voir l’un de ces messages :

- **Rechercher selon le contenu des photos**, avec un lien vers Paramètres, quand cette recherche peut être activée.
- **Nous lisons encore** suivi d’un nombre de photos, pendant qu’elle rattrape son retard après de nouvelles importations.
- **Nous ne pouvons pas rechercher dans le contenu des photos pour le moment**, quand elle n’est pas disponible. La recherche par nom, lieu et date fonctionne toujours.

## Résultat attendu

La photo recherchée apparaît dans les résultats, et ses détails correspondent au lieu ou à la date recherchés.

## Guides associés

- [Trouver et nommer des personnes avec Personas](/files/personas)
- [Voir vos photos par lieu et par voyage](/files/album-places)
- [Parcourir vos photos et vidéos dans Album](/files/album-photos)
