---
{
  "articleId": "hc-selection-preflight-batch-move",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un déplacement groupé avant de le lancer",
  "summary": "Vérifiez la sélection de la page, la destination, les droits, les verrous et les conflits de nom avant de déplacer fichiers ou dossiers, puis contrôlez chaque résultat.",
  "category": "files",
  "articleSlug": "selection-preflight-batch-move",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/api/src/pages/api/files/[id]/move.ts et apps/api/src/pages/api/folders/[id]/move.ts le 2026-10-14. Le fonctionnement en production n’a pas été interrogé. Cette révision attend sa publication.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "vérification avant déplacement groupé",
    "opérations de sélection de plusieurs fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dadfc34b13cc9fadd0c87ca65b4201929c14f9494c35e5aa26f6629b279f161a"
}
---
Un déplacement groupé agit sur les lignes sélectionnées dans la vue Fichiers actuelle. Vérifiez la page exacte et la destination : changer de page, dossier, filtre, recherche, bibliothèque ou espace de travail efface la sélection.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" alt="Schéma adapté au thème en quatre étapes : vérifier les lignes sélectionnées, ouvrir le déplacement, choisir la destination et examiner les éléments déplacés ou ignorés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma distingue la vérification de la sélection limitée à la page de celles de la destination et des résultats. <a class="workflow-map-full" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Droits et blocages.** Déplacer un fichier exige `upload_files`, un dossier `rename_folders`. Un membre limité à un dossier ne peut pas déplacer du contenu hors de l’arborescence attribuée. Verrouillage complet du fichier, ancêtres verrouillés, destinations masquées, cibles verrouillées et sauvegardes WordPress verrouillées peuvent bloquer l’opération.

## Étapes

1. Dans **Fichiers**, ouvrez le dossier source et la page des éléments voulus. Effacez toute recherche ou retirez tout filtre qui masque une ligne à déplacer.
2. Sélectionnez chaque fichier ou dossier par case, Ctrl-clic ou Command-clic. Lisez **Sélection : N**. **Tout sélectionner** ne couvre que les lignes chargées de la page et ignore un fichier en verrouillage complet s’il n’est pas déverrouillé.
3. Vérifiez la destination avant de commencer. Un fichier ou dossier de même nom provoque un refus `409`. Déplacer vers le dossier actuel est refusé comme déjà à cet emplacement.
4. Choisissez **Déplacer**, puis utilisez **Rechercher des dossiers…**, l’arborescence ou **Racine**. La recherche attend 250 ms avant de demander les résultats. Le sélecteur ne change jamais d’espace de travail.
5. Choisissez la destination et **Déplacer**. dosya déplace les éléments simultanément. Une image Live Photo emporte aussi sa vidéo associée, même si sa ligne n’était pas sélectionnée.
6. Lisez la notification finale. **Déplacé** indique le nombre d’éléments sélectionnés déplacés avec succès. **Déplacement terminé** indique les nombres d’éléments déplacés et ignorés. Rouvrez source et destination avant de réessayer une ligne ignorée.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Liste de fichiers : 2 lignes sélectionnées et leur badge, avec actions de téléchargement ZIP, partage, déplacement, suppression, sélection totale et effacement." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barre d’outils de Fichiers montre le nombre et les actions groupées exactes utilisant la sélection actuelle. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Corrigez le refus avant de réessayer.** Les API peuvent renvoyer `This file is locked and cannot be moved`, `Target folder is locked`, `A file with this name already exists in the target folder`, `Folder is already here` ou `Cannot move a folder into its own subfolder`. Renommez ou déplacez l’élément en conflit, déverrouillez la source ou destination concernée, ou choisissez un emplacement dans l’arborescence autorisée.

## Résultat attendu

Chaque élément déplacé avec succès apparaît une fois dans le dossier choisi et quitte la source. Un élément ignoré reste en place. Corrigez sa cause précise : verrou, droits, cycle ou conflit de nom, sans déplacer à nouveau les lignes réussies.

## Guides associés

- [Sélectionner plusieurs fichiers pour une action](/files/select-multiple-files)
- [Effacer une sélection sans modifier les fichiers](/files/clear-file-selection)
