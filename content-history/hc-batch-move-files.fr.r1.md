---
{
  "articleId": "hc-batch-move-files",
  "locale": "fr",
  "revision": 1,
  "title": "Déplacer plusieurs fichiers ensemble",
  "summary": "Déplacez une sélection de fichiers et dossiers dans dosya. Comprenez les résultats partiels et les paires Live Photo, puis résolvez les conflits de droits ou de destination.",
  "category": "files",
  "articleSlug": "batch-move-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/move.ts et apps/api/src/pages/api/folders/[id]/move.ts. Le fonctionnement en production n’a pas été testé lors de cette mise à jour de la documentation.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "déplacement groupé de fichiers",
    "actions groupées sur les fichiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "de32d9ef2c222d99500b7b60d9c1a54c05261c46a87afa24413b19adbbede757"
}
---
Déplacer une sélection change le parent de chaque élément dans un seul espace de travail, sans copier les octets des fichiers. Une sélection mixte est traitée élément par élément : un refus n’annule pas les déplacements déjà effectués.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" alt="Processus de déplacement groupé dosya : sélection mixte, choix de destination, puis nombres d’éléments déplacés et ignorés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un lot mixte lance un déplacement par ligne sélectionnée et indique le nombre d’éléments déplacés ou ignorés une fois toutes les requêtes terminées. <a class="workflow-map-full" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez **Fichiers** dans l’espace de travail prévu. Le sélecteur y reste : ce processus ne déplace rien entre espaces de travail.
- Déplacer des fichiers exige `upload_files`, des dossiers `rename_folders`. **Déplacer** apparaît si l’un des droits existe. Une sélection mixte peut donc contenir des lignes que votre rôle ne peut pas déplacer.
- Déverrouillez au besoin le fichier sélectionné, ses dossiers ancêtres et la destination. Aucun déplacement n’est permis vers, depuis ou dans une sauvegarde WordPress verrouillée.
- Cherchez les fichiers et dossiers de même nom à destination. dosya ne fusionne ni n’écrase rien lors d’un déplacement.

## Étapes

1. Cochez les fichiers et dossiers. N’utilisez **Tout sélectionner** qu’après avoir vérifié le dossier, les filtres et la page actuels.
2. Lisez le nombre d’éléments sélectionnés dans la barre groupée, puis choisissez **Déplacer**.
3. Dans **Déplacer vers un dossier**, ouvrez la destination ou restez à la racine de l’espace de travail. Le sélecteur omet un dossier déplacé seul, mais peut laisser parcourir ses descendants. Le serveur refuse ce cycle.
4. Choisissez **Déplacer**. Le web lance jusqu’à six requêtes d’éléments simultanées. Une image Live Photo sélectionnée déplace aussi sa vidéo associée, sans l’ajouter au nombre affiché.
5. Lisez la notification finale. Le web indique **Déplacé** si chaque ligne sélectionnée réussit, ou **Déplacement terminé** avec « Éléments déplacés : N. Éléments ignorés : M » après réussite partielle. Ces nombres excluent la requête vidéo Live Photo supplémentaire. **Déplacé** peut donc apparaître même si cette vidéo n’a pas été déplacée.
6. Ouvrez source et destination. Vérifiez que chaque élément prévu apparaît une fois, que les deux éléments de chaque paire Live Photo sont arrivés ensemble et que toute ligne ignorée reste à la source.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Vue Fichiers dosya pour comparer la source d’un déplacement groupé à la destination choisie." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’emplacement final dans la liste de fichiers actualisée. Les déplacements réussis ne sont pas annulés si un autre élément est ignoré. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque fichier déplacé garde son identifiant, ses octets, ses versions et son stockage utilisé. Sa référence de dossier change. Un dossier déplacé emporte toute son arborescence sous le nouveau parent. Les liens gardent les mêmes identifiants, et les listes de synchronisation ou WebDAV s’actualisent aux deux emplacements.

## Dépannage

- **« File is already in this folder » ou « Folder is already here. »** Choisissez une autre destination. L’élément reste où il était.
- **Un élément de même nom bloque le déplacement.** Un fichier renvoie **A file with this name already exists in the target folder**, un dossier **A folder with this name already exists in the target folder**. Renommez un élément avant de réessayer.
- **Un dossier est ignoré.** Ne choisissez ni ce dossier ni un descendant. Les erreurs de cycle exactes sont **Cannot move a folder into itself** et **Cannot move a folder into its own subfolder**.
- **Seule une partie de la sélection a bougé.** Droits, confinement, masquage, verrous et conflits de destination sont vérifiés par élément. Corrigez les lignes ignorées, sélectionnez celles encore à la source et relancez un déplacement.
- **Une Live Photo est répartie entre deux dossiers malgré « Déplacé ».** Le résultat web ignore la requête vidéo ajoutée. Trouvez les deux composants, déplacez celui resté ailleurs vers la bonne destination et vérifiez la paire.
- **L’application sur ordinateur annonce des éléments déplacés après des erreurs individuelles.** Elle intercepte actuellement ces erreurs et continue le lot. Fiez-vous aux listes source et destination actualisées.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer les fichiers](/files/move-and-rename)
