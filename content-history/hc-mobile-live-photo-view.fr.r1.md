---
{
  "articleId": "hc-mobile-live-photo-view",
  "locale": "fr",
  "revision": 1,
  "title": "Regarder une Live Photo sur mobile",
  "summary": "Lisez une Live Photo associée sur mobile par un toucher ou un appui de 400 ms. Comprenez la lecture unique sans son et recherchez un contexte d’association manquant.",
  "category": "files",
  "articleSlug": "mobile-live-photo-view",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/LivePhotoStage.tsx, apps/mobile/src/files/livePhotos.ts, apps/mobile/src/files/FileRow.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "regarder une Live Photo sur mobile",
    "consultation de médias sur mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "70fc52239f115fc537bf6e5455c3a3f8a3cbd139c94507e78d1714d5829335c5"
}
---
dosya affiche une Live Photo seulement si la ligne de la liste identifie la vidéo associée à l’image fixe. L’image apparaît immédiatement. La couche vidéo n’est montée que pendant la lecture.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" alt="Processus Live Photo : badge Live dans Fichiers, image fixe, appui de 400 ms ou toucher du bouton LIVE, mouvement sans son et vérification de l’association." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus Live Photo : ouvrez l’image fixe depuis sa liste de fichiers, vérifiez le badge **Live**, appuyez 400 ms ou touchez **LIVE**, regardez le mouvement sans son et vérifiez la paire. <a class="workflow-map-full" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La grille masque la vidéo associée sous l’image fixe. La liste affiche l’image avec une pastille **Live**, puis une ligne **Vidéo Live Photo** en retrait juste dessous.

## Étapes

1. Ouvrez **Fichiers** dans le bon espace de travail et trouvez une image marquée **Live**.
2. Ouvrez-la depuis cette liste pour transmettre l’identifiant de sa vidéo associée à la visionneuse.
3. Attendez son chargement, puis appuyez sur l’image pendant 400 millisecondes.
4. Maintenez l’appui pour regarder sans son. Relâchez pour mettre en pause immédiatement.
5. Sinon, touchez le badge **LIVE** pour une lecture unique depuis le début.
6. Revenez à la liste et vérifiez que l’image et sa ligne **Vidéo Live Photo** forment la paire attendue.

### Fonctionnement de la lecture

Le mouvement est muet, sans boucle, et repart à zéro à chaque lecture. Le lecteur natif détecte la fin et réaffiche automatiquement l’image fixe. La vidéo utilise `contain` : ni l’image ni la vidéo ne sont recadrées pour remplir la vue.

Une ouverture par lien profond, notification ou résultat de recherche peut manquer du contexte d’association de la liste de dossier. Le point de terminaison de détail ne fournit alors pas `live_video_id`. dosya affiche une image ordinaire, même si une paire existe ailleurs sur le serveur.

### Mouvement absent ou incorrect

Sans pastille **Live** ni ligne vidéo associée, vérifiez que les deux fichiers existent dans l’espace de travail et ouvrez l’image depuis la liste du dossier. Importer une courte vidéo séparément ne suffit pas : l’API doit avoir associé les identifiants des fichiers.

Mettre l’image à la corbeille depuis la visionneuse demande **Supprimer la photo ?** et **Supprimer aussi la vidéo de la Live Photo ?** Choisissez délibérément **Conserver la vidéo** ou **Supprimer les deux**. Ce choix de suppression est distinct de la lecture.

## Résultat attendu

L’image fixe s’ouvre aussitôt. Un appui de 400 ms ou un toucher sur **LIVE** lit une fois le mouvement associé sans son. Relâcher ou atteindre la fin réaffiche l’image. Sans paire ou contexte, l’ouverture reste un aperçu d’image ordinaire.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Télécharger sur mobile](/files/mobile-download-file)
