---
{
  "articleId": "hc-carplay-browse-library",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir votre bibliothèque audio dosya en voiture",
  "summary": "Parcourez l’audio dosya dans Apple CarPlay : dossiers de l’espace actif, 20 éléments récents, pages de 100 éléments, profondeur limitée et dépannage sur téléphone.",
  "category": "files",
  "articleSlug": "carplay-browse-library",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/browse.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/incar/carplayNative.ts et apps/mobile/app.config.ts. CarPlay en production n’a pas été testé sur route. Correction ciblée de l’historique racine vérifiée le 2026-10-23 dans apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts et apps/mobile/src/incar/browseScreen.test.ts : les titres actuel et récents sont des lignes de la liste racine, sans commande Recent distincte. Les lignes récentes repartent de zéro, Reprendre l’écoute transmet la position sauvegardée. La date de revue et les captures conservent leur périmètre d’origine. Aucun matériel CarPlay ni service de production utilisé.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay parcourir bibliothèque",
    "audio en voiture",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "9c71d6a6f2a1e38f1748c9280bd402f667133169499f4d8d6434d46b9424020d"
}
---
Le code CarPlay exige iOS 15.1 ou ultérieur et une version iOS de dosya compilée avec `DOSYA_CARPLAY=1`. Les versions de production standard omettent l’intégration tant que l’autorisation restreinte CarPlay Audio d’Apple reste indisponible. dosya n’apparaît donc sur l’écran du véhicule qu’avec une version disposant de cette autorisation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" alt="Processus CarPlay avec autorisation Apple : vérifier dosya dans CarPlay, ouvrir la bibliothèque de l’espace de travail actif, choisir un audio déverrouillé et vérifier l’écran natif Now Playing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus CarPlay avec autorisation Apple : vérifiez dosya dans CarPlay, ouvrez la bibliothèque de l’espace de travail actif, choisissez un audio déverrouillé et vérifiez l’écran natif Now Playing. <a class="workflow-map-full" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Vérifiez d’abord que la version dosya installée apparaît dans CarPlay. Si oui, connectez-vous sur l’iPhone, choisissez l’espace de travail voulu et raccordez-le à l’arrêt.
- La bibliothèque en voiture est en lecture seule. Elle ne permet ni importation, ni déplacement, ni renommage, ni partage, ni suppression de fichiers.
- Seuls les fichiers audio dont `lock_mode` vaut `none` sont lisibles. Les dossiers peuvent apparaître même sans audio admissible.

## Étapes

1. Si dosya apparaît sur l’écran CarPlay, ouvrez-le. Hors connexion au compte, la racine affiche **Ouvrez dosya sur votre iPhone pour vous connecter.**
2. Choisissez **Reprendre l’écoute** si cette ligne apparaît pour reprendre le fichier actuel de cet espace de travail à sa position sauvegardée.
3. Parcourez l’historique récent en haut de la liste racine. Aucun écran ou bouton Recent distinct n’existe. L’appareil conserve jusqu’à 20 entrées récentes tous espaces confondus, puis n’affiche que celles de l’espace actif. Une ligne d’historique démarre à `0:00`. Utilisez **Reprendre l’écoute** pour reprendre l’élément actuel à sa position sauvegardée.
4. Ouvrez un dossier pour charger ses enfants directs. La requête récupère une page d’au plus 100 éléments. Choisir un audio met en file les audios admissibles du niveau reçu et lance la piste choisie.
5. Utilisez l’écran natif **Now Playing** pour la lecture. dosya l’ouvre pendant la lecture ou la mise en mémoire tampon d’une sélection.
6. Respectez la profondeur prise en charge. Après la racine et trois niveaux de dossiers ouverts, la vue suivante indique **Il y a trop de dossiers imbriqués. Parcourez-les sur votre iPhone.**


### Dépannage

Une réponse 401 affiche **Reconnectez-vous sur votre iPhone pour continuer à parcourir vos fichiers.** Les autres échecs de liste affichent **Impossible de charger vos fichiers. Vérifiez votre connexion.** À l’arrêt, reconnectez-vous au compte ou rétablissez la connexion du téléphone, puis rouvrez la vue CarPlay.

L’ouverture d’un élément récent supprimé ou inaccessible peut échouer sans message : l’application journalise seulement l’échec. Vérifiez-le dans **Fichiers** sur le téléphone et choisissez-en un autre. Se déconnecter efface l’historique local.

## Résultat attendu

Avec la version autorisée, le fichier audio déverrouillé choisi entre dans l’écran natif Now Playing avec les audios admissibles du même niveau de dossier chargé. Le parcours et la lecture ne modifient pas la bibliothèque cloud.

## Guides associés

- [Parcourir les fichiers sauvegardés sur mobile](/files/mobile-browse-files)
- [Prévisualiser les médias](/files/media-preview-controls)
