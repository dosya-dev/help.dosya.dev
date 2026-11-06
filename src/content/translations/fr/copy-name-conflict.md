---
{
  "articleId": "hc-copy-name-conflict",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un conflit de nom lors d’une copie de fichier",
  "summary": "Résolvez un conflit sans écraser le fichier de destination. Comprenez le nom Copy of, puis réessayez avec un nom unique ou un autre dossier.",
  "category": "files",
  "articleSlug": "copy-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/api/src/pages/api/files/[id]/copy.ts, apps/api/src/lib/repo/file-copy.ts et apps/web/src/pages/files.tsx le 2026-10-14. Aucune copie en production n’a été tentée.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "conflit de nom de copie",
    "détails et copie de fichier",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ca2cde9e053c2fe5fc2fad639d3f296223a05c761f15a1fabc78e1f80342cff8"
}
---
dosya ne remplace jamais silencieusement un fichier existant pendant une copie. La page web Fichiers copie immédiatement dans le dossier actuel, sans boîte de résolution de conflit ni demande de destination.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre en quatre étapes : ouvrir Fichiers, copier, examiner le conflit de nom et vérifier que la destination n’a pas été écrasée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma adapté au thème montre le contrôle des conflits et l’obligation de garder les deux éléments sous des noms distincts. <a class="workflow-map-full" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Le nom automatique.** Une copie dans le dossier source prend par défaut le nom `Copy of {filename}`. Une copie demandée depuis un autre client ou l’API dans un autre dossier garde par défaut le nom d’origine. Si le nom cible existe déjà, l’API renvoie `A file with this name already exists in the target folder` avec le statut 409.

## Étapes

1. Dans **Fichiers**, ouvrez le dossier source. Vérifiez si `Copy of {filename}` existe déjà avant de choisir **Copier** dans le menu contextuel de la source.
2. Sans conflit, choisissez **Copier**. Une copie web réussie indique **Copié — Une copie a été ajoutée à ce dossier.**
3. Si la page web indique **Copie impossible — Impossible de copier le fichier.**, actualisez le dossier et cherchez le nom automatique. La notification web n’expose pas le détail du conflit de l’API.
4. Pour garder les deux fichiers, renommez ou déplacez l’élément `Copy of …` existant, puis réessayez. Un client acceptant un nom de copie explicite ou un dossier cible peut fournir un nom de destination unique.
5. Vérifiez que l’identifiant et le contenu du fichier déjà présent à destination restent inchangés. Ouvrez la nouvelle copie séparément et confirmez son identité distincte.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu de Campaign overview.png : taille, type, région, auteur de l’importation, dates et origine dans les détails." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La visionneuse de référence montre les métadonnées permettant de distinguer un fichier existant à destination d’une copie nouvellement créée. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Droits et stockage.** Copier exige `upload_files`, une source et une destination visibles, et assez de quota dans l’espace de travail pour toute la taille du fichier. Un verrou de fichier ou de dossier parent peut bloquer la source. Une destination de sauvegarde WordPress protégée refuse tout nouveau contenu. Un confinement à un dossier ne permet la copie que si source et destination restent dans le périmètre autorisé.

**Autres échecs de copie.** L’API peut renvoyer `This file is locked and cannot be copied`, `This file is inside a locked folder. Unlock the folder to copy it.`, `You don't have permission to copy files`, `Target folder not found`, une erreur de quota ou de limite de taille de l’identifiant, `Source file not found in storage` ou `Could not copy file in storage`. Corrigez la condition indiquée au lieu de supprimer la destination existante.

## Résultat attendu

Le fichier d’origine à destination est conservé octet pour octet. Une nouvelle tentative réussie crée une copie d’identité distincte sous un nom unique et consomme autant de stockage que l’objet copié.

## Guides associés

- [Prévisualiser les deux fichiers avant de résoudre le conflit](/files/preview-files)
- [Renommer ou déplacer le fichier existant à destination](/files/organize-files)
