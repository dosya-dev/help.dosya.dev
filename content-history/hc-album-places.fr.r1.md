---
{
  "articleId": "hc-album-places",
  "locale": "fr",
  "revision": 1,
  "title": "Voir vos photos par lieu et par voyage",
  "summary": "Utilisez l’onglet Lieux pour voir les photos géolocalisées regroupées en voyages, ouvrir un voyage sur sa carte d’itinéraire et comprendre pourquoi une photo manque.",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* et apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Le regroupement en voyages a été vérifié d’après le code de regroupement, pas sur une vraie bibliothèque de photos volumineuse.",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "Lieux",
    "voyages photo",
    "photos sur une carte",
    "photos GPS",
    "album de voyage",
    "photos par lieu",
    "position manquante"
  ],
  "sourceRevision": 1,
  "sourceHash": "942386f5fdbc7d3910c2707ad79a276c28824c514da3f6a9388135d6ab787024"
}
---
Lieux regroupe vos photos et vidéos en voyages, à partir de la position que votre appareil photo ou votre téléphone a enregistrée dans chaque fichier. Une carte de voyage affiche quelques photos de couverture, une petite carte de l’itinéraire, les dates et le nombre d’éléments.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir Lieux, choisir une carte de voyage, suivre la carte de l’itinéraire et vérifier une photo sans lieu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Seules les photos et vidéos qui portent une vraie position apparaissent dans Lieux. <a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Comment les voyages sont formés

- Seuls les éléments dont les données EXIF contiennent de vraies coordonnées GPS sont pris en compte. Les photos sans position n’apparaissent jamais ici.
- Des éléments restent dans le même voyage tant qu’aucun écart de plus de deux jours ne les sépare, et un voyage dure au plus un mois environ.
- Chaque voyage porte le nom des villes les plus proches, par exemple « Kaş · Kalkan +2 ».
- Les photos archivées sont exclues. Consultez [Archiver des photos pour alléger la chronologie](/files/album-archive).
- Si plus de 20 000 de vos éléments ont un lieu, seuls les 20 000 plus récents sont regroupés, et la page le signale.

## Étapes

1. Dans Album, ouvrez l’onglet **Lieux**.
2. Faites défiler les cartes de voyage. Le titre indique combien de voyages nous avons trouvés.
3. Sélectionnez un voyage pour ouvrir sa carte d’itinéraire, avec une section numérotée par lieu.
4. Ouvrez une photo, ou faites un clic droit dessus pour **Ajouter à l’album** ou **Archiver**.
5. Pour conserver un voyage, sélectionnez ses photos dans la chronologie et ajoutez-les à un album **Voyage**, qui affiche le même type de carte d’itinéraire.
6. Vérifiez la photo attendue. Si elle manque, ouvrez ses détails dans Fichiers et cherchez une position.

## Quand une photo n’est pas dans Lieux

- **Le fichier ne contient pas de position.** Beaucoup d’applications retirent la position quand vous partagez ou exportez une photo. Importez plutôt l’original.
- **Elle est archivée.** Désarchivez-la depuis l’onglet **Archives**.
- **Vous ne pouvez pas l’ouvrir.** Lieux suit les mêmes règles d’accès que Fichiers.

Si un voyage ouvert indique **Ce voyage n’est plus là.**, ses photos ont été déplacées, archivées ou supprimées depuis la création de la liste. Revenez à **Lieux** pour voir les voyages actuels.

## Résultat attendu

Chaque photo géolocalisée que vous pouvez ouvrir appartient à un voyage, et les voyages sont listés du plus récent au plus ancien.

## Guides associés

- [Rechercher vos photos par personne, lieu ou date](/files/album-search)
- [Créer et gérer des albums](/files/album-create)
