---
{
  "articleId": "hc-live-photos",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les Live Photos et leurs médias associés",
  "summary": "Repérez les paires Live Photo dosya, lisez leur mouvement, déplacez ou copiez les deux fichiers et évitez de séparer photo et vidéo lors d’une suppression ou d’un téléchargement.",
  "category": "files",
  "articleSlug": "live-photos",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/api/src/lib/repo/repo-d1/live-pairs.ts, apps/web/src/components/live-photo-stage.tsx, apps/web/src/lib/live-photos.ts et apps/web/src/pages/files.tsx. Aucun média de production n’a été déplacé ou supprimé et aucune action n’a été effectuée en production.",
  "related": [
    "hc-preview-files",
    "hc-download-files",
    "hc-move-rename"
  ],
  "keywords": [
    "gestion des Live Photos",
    "médias associés",
    "vidéo HEIC",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0d1f9d0a8ef7e0bb96ceea34af02c26f2674dd09e6986f2fa5d45e52779c8f0"
}
---
dosya déduit une paire Live Photo si une photo HEIC, HEIF, JPG ou JPEG et une vidéo MOV ou MP4 partagent le même nom sans extension, sans distinction de casse, dans le même dossier. Le fichier vidéo ne dépasse pas 40 Mio. L’association est recalculée depuis la liste actuelle, pas stockée définitivement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/live-photos-workflow-map-2026-10-14.webp" alt="Processus Live Photo : noms associés sans extension, lecture animée, déplacement en paire, téléchargements séparés et case de suppression vidéo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez le nom et la taille de la vidéo associée avant de déplacer, télécharger ou supprimer un des composants. <a class="workflow-map-full" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Gardez les deux fichiers dans le même dossier avec le même nom sans extension, comme IMG_0042.HEIC et IMG_0042.MOV. Renommer ou déplacer un seul fichier rompt l’association au prochain chargement de la liste.
- Si plusieurs vidéos admissibles ont ce nom, la requête choisit le plus petit identifiant de fichier. Au-delà de 41 943 040 octets, une vidéo reste ordinaire et n’est pas associée comme mouvement.
- Une paire occupe le stockage de deux fichiers indépendants. Télécharger la photo ne télécharge pas automatiquement sa vidéo.

## Étapes

1. Repérez la photo portant le badge **Live Photo**. La grille et la bande de vignettes regroupent la paire en un seul élément ; la liste garde la vidéo juste sous la photo avec **Vidéo Live Photo**.
2. Ouvrez la photo. Sur le web, survolez-la pour lire le mouvement sans son une fois, ou choisissez **Lire la Live Photo**. Quitter la zone met en pause et rembobine ; si les animations réduites sont activées, seul le bouton lance la lecture.
3. Sur mobile, maintenez l’appui 400 ms pour lire tant que vous appuyez, ou touchez **LIVE** pour une lecture entière. La vidéo reste muette et ne boucle pas.
4. Dans **Détails**, trouvez **Vidéo Live Photo**. Vérifiez le nom et la taille, puis utilisez sa commande **Télécharger** et la commande **Télécharger** habituelle de la photo pour obtenir la paire locale complète.
5. Déplacer ou copier la photo demande à dosya de déplacer ou copier la vidéo séparément. Vérifiez les deux lignes à destination : la seconde requête peut échouer après la réussite de l’opération sur la photo.
6. Pour une suppression ordinaire, gardez **Supprimer aussi _nom de la vidéo_** coché pour envoyer les deux à la corbeille. Décochez seulement si vous voulez garder le fichier vidéo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visionneuse d’image dosya affichant la photo fixe sous le mouvement superposé d’une Live Photo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La photo reste visible à la fin du mouvement ou si la vidéo associée ne peut pas se charger. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Échecs et actions irréversibles

Si la vidéo ne se charge pas, **Lire la Live Photo** est désactivé avec **Vidéo indisponible** ; la photo reste utilisable. La copie peut afficher **Copié** avec **Photo copiée, mais impossible de copier la vidéo associée**. La suppression peut afficher **Supprimé** avec **Photo supprimée, mais impossible de supprimer la vidéo associée**. Vérifiez les deux dossiers après un résultat partiel.

La suppression définitive n’inclut jamais automatiquement la vidéo associée mémorisée : la liste de corbeille n’expose pas les champs d’association. Supprimez définitivement chaque composant voulu explicitement ; c’est irréversible. La suppression ordinaire garde chaque fichier dans la corbeille, où il occupe du stockage jusqu’à purge.

## Résultat attendu

La photo représente une Live Photo, le mouvement provient du fichier associé et les deux composants arrivent dans le dossier ou la corbeille voulus. Les téléchargements séparés restent des fichiers locaux séparés.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Télécharger les fichiers](/uploading/download-files)
- [Déplacer les fichiers](/files/move-and-rename)
