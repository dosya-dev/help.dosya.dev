---
{
  "articleId": "hc-upload-prepare-file-names",
  "locale": "fr",
  "revision": 1,
  "title": "Préparez les noms de fichiers avant l’importation",
  "summary": "Préparez les noms en tenant compte du nettoyage dosya, de la limite de 255 caractères, des règles d’extension et des versions de même nom avant d’importer un gros lot.",
  "category": "uploading",
  "articleSlug": "upload-prepare-file-names",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/lib/upload-limits.ts, apps/web/src/lib/validation-policy.generated.ts, apps/web/src/lib/dropped-entries.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/workspace-do/durable-object.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "préparer les noms de fichiers avant importation",
    "préparation et test d’importation",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "4d4cdaab75b1c862bf45c7ed9e22c8636e4f0f6383d02b10fca6cbdabac42411"
}
---
L’importateur web nettoie les noms avant validation. Les espaces aux extrémités sont retirés, `/` et `\\` deviennent `_`, les caractères de contrôle ASCII sont supprimés et les noms complets `.` ou `..` deviennent `_`. Le résultat ne doit pas dépasser 255 caractères.

Les règles d’importation de l’espace de travail peuvent autoriser ou bloquer des extensions. dosya déduit l’extension du dernier suffixe en minuscules. Dans la même destination, un fichier de même nom devient normalement une nouvelle version du fichier existant. Renommez d’abord une source si les deux doivent rester des éléments actifs distincts.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" alt="Test des noms de fichiers en quatre étapes : conflits de nom, limite de 255 caractères, règles d’extension de l’espace de travail et contrôle du nom stocké d’un échantillon." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez les conflits, la longueur et les extensions avant d’importer le lot. Importez ensuite un échantillon et confirmez son nom stocké avec <strong>Voir le fichier</strong>. <a class="workflow-map-full" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez le dossier dosya final et comparez les noms source à ceux des fichiers actifs existants. Choisissez de nouveaux noms si vous ne voulez pas créer de nouvelles versions.
2. Limitez chaque nom à 255 caractères après retrait des espaces aux extrémités, extension comprise. Un résultat plus long est refusé avec **Le nom dépasse 255 caractères.**
3. Remplacez vous-même les séparateurs de chemin et caractères de contrôle ASCII si l’orthographe stockée exacte compte. Sinon, l’importation les nettoiera automatiquement.
4. Gardez les guillemets ordinaires, apostrophes, `<` et `>` si la plateforme locale le permet. La règle actuelle de segment unique dosya ne refuse pas ces caractères.
5. Vérifiez que chaque suffixe final respecte la liste des extensions autorisées ou bloquées de l’espace de travail. Sans extension, le fichier est signalé par **(no extension)** si la liste d’autorisation en exige une.
6. Importez un échantillon, attendez **Terminé** et choisissez **Voir le fichier** pour examiner le nom stocké. Renommez la source locale avant le gros lot si le nettoyage a modifié le nom voulu.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vue Fichiers de dosya : noms existants et bouton Importer mis en évidence, à utiliser après vérification des conflits." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Examinez les noms existants dans la destination avant d’utiliser <strong>Importer</strong>. Un conflit exact crée une nouvelle version. <a href="/screenshots/files-upload-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque ligne acceptée a un nom valide et reconnaissable et une extension autorisée. Des noms source distincts créent des éléments actifs distincts. Une correspondance exacte voulue met à jour l’historique des versions de l’élément existant.

Les importations de dossiers ignorent automatiquement `.DS_Store`, `Thumbs.db`, `desktop.ini` et les noms AppleDouble commençant par `._`. Un suffixe bloqué laisse une ligne d’erreur : **L’extension .ext n’est pas autorisée dans cet espace de travail.** Hors liste d’autorisation, elle indique **Impossible d’utiliser les fichiers de type .ext dans cet espace de travail**. Corrigez le nom local, retirez la ligne refusée et ajoutez la source renommée comme nouvelle importation, sans utiliser Réessayer sur l’entrée inchangée.

## Guides associés

- [Importez des fichiers et dossiers dans dosya](/uploading/files-and-folders)
- [Lisez les états de refus et de fin des fichiers renommés](/uploading/progress-and-states)
