---
{
  "articleId": "hc-upload-preserve-folder-structure",
  "locale": "fr",
  "revision": 1,
  "title": "Conservez l’arborescence des dossiers lors d’une importation",
  "summary": "Utilisez Sélectionner un dossier ou le glisser-déposer, laissez dosya recréer les parents d’abord et vérifiez les sous-arborescences omises pour éviter une importation à plat.",
  "category": "uploading",
  "articleSlug": "upload-preserve-folder-structure",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/folder-upload.ts, apps/api/src/pages/api/folders/index.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "conserver l’arborescence des dossiers importés",
    "préparation et test d’importation",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4bb39c624cea4ceb963010f513774cff38bdfb13a9821f8025a274614e9c674"
}
---
Utilisez **Sélectionner un dossier** ou déposez un dossier sur **Déposez des fichiers ou des dossiers ici pour les importer**. Le navigateur fournit le chemin relatif de chaque fichier. dosya crée les parents avant les enfants, puis envoie chaque fichier dans son dossier résolu. La sélection de fichiers isolés ne transmet pas d’arborescence.

Une opération d’importation de dossier accepte les 2 000 premiers fichiers. Le glisser-déposer d’un répertoire peut conserver les dossiers vides via l’API FileSystem Entry. **Sélectionner un dossier** reconstruit les répertoires seulement à partir des chemins relatifs des fichiers : les répertoires entièrement vides sont absents. `.DS_Store`, `Thumbs.db`, `desktop.ini` et les entrées AppleDouble `._` sont ignorés. Il faut `access_upload`, `upload_files` et `create_folders`. Sans droit de création de dossiers, dosya omet les fichiers des sous-arborescences concernées, au lieu de les placer à plat dans la destination.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" alt="Importation de dossiers en quatre étapes : destination, sélection ou glisser-déposer conservant les dossiers vides, examen des lignes imbriquées et comparaison des chemins finaux." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez <strong>Sélectionner un dossier</strong> pour les chemins représentés par des fichiers, ou le glisser-déposer si les répertoires entièrement vides comptent. Examinez ensuite les lignes imbriquées et les chemins obtenus. <a class="workflow-map-full" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Importations** et utilisez **Dossier**, sous **Options d’importation**, pour choisir le parent qui doit contenir le dossier de premier niveau importé.
2. Choisissez **Sélectionner un dossier** pour reconstruire les répertoires représentés par des chemins de fichiers, ou glissez-déposez le répertoire pour conserver aussi les dossiers entièrement vides. N’utilisez pas **Choisir des fichiers** si les chemins relatifs sont nécessaires.
3. Autorisez l’accès au dossier demandé par le navigateur et gardez l’onglet ouvert pendant que dosya indique **Recréation de N dossiers, puis importation**.
4. Développez **File d’importation** pour examiner les lignes de dossiers imbriquées, le nombre de fichiers, le total d’octets et les échecs. Au-delà de 50 lignes visibles, seul le premier niveau s’ouvre au départ.
5. Si dosya affiche **Impossible de créer certains dossiers.**, notez les nombres de dossiers en échec et de fichiers omis. Corrigez le problème indiqué de droit, verrou ou nom, puis réessayez l’importation de cette sous-arborescence.
6. Une fois tous les fichiers attendus à l’état **Terminé**, choisissez **Aller à l’emplacement** sur des lignes représentatives et comparez les chemins parent/enfant à l’arborescence source.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vue Fichiers de dosya avec un dossier de livraison client et l’action Importer mise en évidence avant le choix d’une arborescence." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Ouvrez l’emplacement voulu dans Fichiers avant de lancer l’importation de dossier, pour recréer l’arborescence sous le bon parent. <a href="/screenshots/files-upload-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La destination choisie contient la hiérarchie prise en charge représentée par l’entrée sélectionnée. Les fichiers acceptés suivent leurs chemins relatifs. Les répertoires vides sont conservés seulement si le navigateur les expose par glisser-déposer de répertoire. Les fichiers source de l’appareil ne sont ni déplacés ni supprimés.

**Trop de fichiers à la fois.** signifie que seuls les 2 000 premiers ont été mis en file. La notification indique combien ont été omis : ajoutez-les séparément. **You don't have permission to create folders** exige qu’un propriétaire ou admin change le rôle. L’échec d’un parent entraîne celui de ses descendants et laisse leurs fichiers hors de la file, ce qui évite une mise à plat silencieuse de l’arborescence.

## Guides associés

- [Importez des fichiers et dossiers dans dosya](/uploading/files-and-folders)
- [Suivez les lignes imbriquées de la file d’importation](/uploading/progress-and-states)
