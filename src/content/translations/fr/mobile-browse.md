---
{
  "articleId": "hc-mobile-browse",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir les fichiers sauvegardés sur mobile",
  "summary": "Choisissez le bon espace de travail, parcourez ou recherchez les dossiers cloud, chargez la suite et ouvrez un fichier sauvegardé sans le confondre avec l’original du téléphone.",
  "category": "files",
  "articleSlug": "mobile-browse-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les implémentations locales apps/mobile/src/files/FileBrowser.tsx, WorkspaceHeader.tsx, api.ts, hooks.ts et apps/mobile/app/search.tsx, avec leurs tests. Contenu en production non vérifié : révision en attente de publication.",
  "related": [
    "hc-search-files",
    "hc-preview-files",
    "hc-switch-workspaces",
    "hc-mobile-rename-file",
    "hc-mobile-move-file"
  ],
  "keywords": [
    "parcourir les fichiers sur mobile",
    "aperçu de fichier mobile",
    "photos sauvegardées",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "1be2e36dc837713f527bb2341c81f6e3aad1a17fead4be642198b8fc2d73ba42"
}
---
Fichiers sur mobile liste le contenu de l’espace de travail actif selon vos droits de membre, restrictions de dossier, règles de visibilité, dossier courant et filtre. Le fichier cloud est indépendant de l’original éventuellement conservé dans la photothèque du téléphone.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" alt="Navigation cloud mobile : choisir l’espace de travail, filtrer les dossiers, rechercher, paginer et prévisualiser." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirmez le périmètre de l’espace de travail avant filtrage, recherche ou ouverture d’un fichier depuis la liste cloud. <a class="workflow-map-full" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers**. Touchez le nom de l’espace en haut pour changer si la sauvegarde attendue est ailleurs.
2. À la racine, ouvrez **Mobile Backup**, le nom de l’appareil, **Camera Roll**, puis l’année de prise de vue et le mois sur deux chiffres. Le moteur classe selon le mois local de capture du téléphone.
3. Choisissez **Tout**, **Docs**, **Images**, **Vidéos** ou **Masqué**. Les éléments masqués restent soumis à vos règles de visibilité ; aucun filtre ne révèle un contenu interdit à votre compte.
4. Dans **Tout**, choisissez **Le plus récent**, **Le plus ancien**, **Nom A-Z**, **Nom Z-A**, **Le plus volumineux** ou **Le moins volumineux**. Passez de liste à grille si besoin. Les filtres de bibliothèques multimédias et de documents ont leur présentation et ne proposent pas tous les tris de la liste racine.
5. Dans **Fichiers**, tirez vers le bas après une importation pour actualiser. Approcher de la fin charge automatiquement la page API suivante : la première page n’est pas forcément tout le dossier.
6. Touchez un fichier pour ouvrir sa visionneuse compatible. Précédent/suivant parcourt seulement les fichiers chargés de cette liste ; chargez les pages suivantes avant ouverture pour y inclure un élément ultérieur.
7. Si l’emplacement est inconnu, touchez **Recherche** dans l’en-tête. Saisissez un nom dans **Rechercher des fichiers et des dossiers**, choisissez **Tout**, **Fichiers** ou **Dossiers**, puis triez par **Nom A-Z**, **Nom Z-A**, **Plus récent d’abord** ou **Plus ancien d’abord**.

Recherche et dossiers restent dans l’espace actif. Un membre restreint à un dossier commence à sa racine autorisée et ne peut en sortir par navigation. Le rôle régit aussi **Nouveau dossier**, renommage, déplacement et importation : pouvoir ouvrir un fichier ne signifie pas pouvoir le modifier.

Pour les Live Photos, la grille peut regrouper image fixe et mouvement en un élément visuel. La liste peut afficher le fichier associé dessous. Cela ne crée ni ne retire d’objets stockés.

Si la requête de liste échoue, Fichiers affiche **Impossible de charger les fichiers.** et **Réessayer**. **Ce dossier est vide.** signifie qu’aucun enfant visible ne correspond au dossier et au filtre actuels. **Aucun résultat** signale une recherche non vide sans fichier ni dossier visible correspondant. Revérifiez espace, dossier, orthographe, filtre et rôle avant de conclure à une perte de sauvegarde.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes de téléchargement des clients mobiles avec onglet Fichiers, en-tête d’espace, recherche et visionneuses." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installez le client natif adapté pour parcourir les objets cloud et utiliser ses visionneuses propres à la plateforme. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Actualiser le bon espace et dossier montre l’objet cloud sauvegardé sous le chemin du mois de capture. L’ouverture utilise la visionneuse mobile sans modifier l’original de la photothèque ni les octets cloud stockés.

Pour une sauvegarde récente, comparez nom et destination à l’état de l’onglet Sauvegarde. Supprimer l’original du téléphone ne retire pas la copie cloud ; supprimer ou modifier le fichier cloud est une action distincte soumise aux droits de l’espace.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Prévisualiser des fichiers](/files/preview-files)
- [Changer d’espace de travail](/account/switch-workspaces)
- [Renommer un fichier cloud sur mobile](/files/mobile-rename-file)
- [Déplacer un fichier stocké sur mobile](/files/mobile-move-file)
