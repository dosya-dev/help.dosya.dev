---
{
  "articleId": "hc-album-get-started",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir vos photos et vidéos dans Album",
  "summary": "Ouvrez Album, retrouvez toutes les photos et vidéos de l’espace de travail par mois et par jour, filtrez la chronologie et ajoutez une sélection de photos à un album.",
  "category": "files",
  "articleSlug": "album-photos",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* et apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. La vitesse de chargement de la chronologie sur de très grands espaces de travail et l’affichage web sur un écran de téléphone n’ont pas été testés.",
  "related": [
    "hc-album-create",
    "hc-album-search",
    "hc-album-archive",
    "hc-live-photos",
    "hc-google-takeout-import"
  ],
  "keywords": [
    "Album",
    "chronologie des photos",
    "voir toutes mes photos",
    "photos par date",
    "onglet Photos",
    "filtrer les captures d’écran",
    "filtrer les vidéos",
    "galerie photo"
  ],
  "sourceRevision": 1,
  "sourceHash": "788b56b1aed2e86c3cd04a55110ac2762c89a158f954dd9a0e073609a8453c0f"
}
---
Album réunit toutes les photos et vidéos d’un espace de travail au même endroit, classées par date, par personne et par lieu. Il lit les fichiers que vous conservez déjà dans Fichiers. Vos dossiers restent exactement tels quels et rien n’est copié.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-photos-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir Album depuis la barre latérale Fichiers, passer à Photos, filtrer la chronologie et ajouter une sélection à un album." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Album lit les photos déjà présentes dans vos dossiers : rien n’est déplacé ni copié. <a class="workflow-map-full" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Album fait partie de chaque espace de travail qui n’est pas chiffré de bout en bout. Si vous voyez **Album n’est pas disponible dans cet espace de travail.**, la fonction est désactivée dans cet espace de travail. Contactez l’assistance et nous vérifierons pour vous.
- Votre rôle dans l’espace de travail doit inclure le droit **Accès à l'Album**. Les rôles Propriétaire, Admin, Membre et Lecteur l’ont par défaut. Consultez [Choisir les rôles intégrés et personnalisés d’un espace de travail](/workspaces/roles).
- Vous voyez les photos que vous pouvez ouvrir dans Fichiers. Les restrictions de dossier, les dossiers verrouillés et les éléments masqués s’appliquent toujours : deux membres peuvent donc voir une chronologie différente.

## Où trouver Album

- **Web et application de bureau :** dans la barre latérale Fichiers, sélectionnez **Album**. Il se trouve sous Images et Personas. Les onglets sont Albums, Photos, Personnes, Lieux et Archives.
- **Application mobile :** ouvrez le menu Fichiers et touchez **Album**. Sur le téléphone, Photos est le premier onglet.

La première fois que vous ouvrez Album dans un navigateur, un écran d’accueil affiche **Vos photos ont enfin leur place** et indique le nombre de photos trouvées. Sélectionnez **Voir mes photos** pour accéder à la chronologie. Depuis ce même écran, vous pouvez importer des photos, installer l’application mobile pour sauvegarder vos photos ou lancer un transfert depuis Google Photos.

## Ce qu’affiche Photos

Photos liste les photos et vidéos de la plus récente à la plus ancienne, regroupées par mois puis par jour. Sur un grand écran, une barre de défilement par année et par mois, à droite, permet de se déplacer dans le temps.

- **Photos :** JPG, PNG, HEIC, HEIF, WebP, AVIF, GIF, SVG, BMP et TIFF.
- **Vidéos :** MP4, MOV, M4V, WebM, MKV, AVI, 3GP, MPG et WMV.
- Les fichiers RAW d’appareil photo, comme DNG ou CR2, n’apparaissent pas dans la chronologie. Ils restent dans Fichiers.
- Une Live Photo s’affiche en une seule vignette quand son image fixe et sa courte vidéo portent le même nom et se trouvent dans le même dossier. Consultez [Gérer les Live Photos et leurs médias associés](/files/live-photos).

Utilisez les filtres au-dessus de la chronologie pour la restreindre : **Tout**, **Favoris**, **Vidéos**, **Live** et **Captures**. Les captures sont les fichiers PNG dont le nom commence par « screenshot » ou « screen shot ».

## Étapes

1. Sélectionnez **Album** dans la barre latérale Fichiers, puis ouvrez l’onglet **Photos**.
2. Faites défiler la chronologie ou utilisez la barre des années et des mois pour atteindre le bon jour.
3. Choisissez un filtre comme **Vidéos** ou **Favoris** si vous ne voulez voir qu’une partie des éléments.
4. Sélectionnez une ou plusieurs photos. Une barre en bas de l’écran indique combien sont sélectionnées.
5. Choisissez **Ajouter à l’album**, puis sélectionnez un album ou saisissez un nom sous **Nouvel album** et sélectionnez **Créer**.
6. Vérifiez la notification qui nomme l’album, puis ouvrez cet album pour confirmer que les photos y sont.

La même barre propose aussi **Archiver**, **Ajouter aux favoris** et **Effacer**. Faites un clic droit sur une photo pour ouvrir le menu habituel de Fichiers, avec en plus **Ajouter à l’album** et **Archiver**.

## Résultat attendu

La chronologie correspond à ce que vous pouvez ouvrir dans Fichiers, moins ce que vous avez archivé. Les photos ajoutées à un album restent dans leurs dossiers d’origine : l’album ne fait que pointer vers elles.

## Guides associés

- [Créer et gérer des albums](/files/album-create)
- [Rechercher vos photos par personne, lieu ou date](/files/album-search)
- [Archiver des photos pour alléger la chronologie](/files/album-archive)
- [Importer une exportation Google Takeout](/integrations/google-takeout-import)
