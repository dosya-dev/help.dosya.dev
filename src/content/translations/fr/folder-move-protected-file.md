---
{
  "articleId": "hc-folder-move-protected-file",
  "locale": "fr",
  "revision": 1,
  "title": "Déplacer un fichier protégé entre dossiers",
  "summary": "Déplacez un fichier protégé après vérification de son verrou, des parents, de la destination, de la racine attribuée, des droits et des conflits de nom.",
  "category": "files",
  "articleSlug": "folder-move-protected-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/api/src/pages/api/files/[id]/move.ts, apps/web/src/pages/files.tsx et apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "déplacer un fichier protégé entre dossiers",
    "détails de protection et d’accès des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "49dd1f0cfe1305c23eba2c7322df731052eb3716480767318abaa5cff0bed008"
}
---
Déplacer un fichier change son dossier parent sans copier ses octets ni créer de version. La protection est évaluée à la source et à destination : testez le résultat comme membre concerné.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" alt="Schéma clair : vérifier la source et la destination, déplacer un fichier, tester l’accès hérité et confirmer le résultat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez ce parcours : notez l’état des deux dossiers, effectuez un déplacement, testez l’accès à destination comme membre et confirmez qu’une seule copie reste. <a class="workflow-map-full" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de déplacer le fichier**

Le membre doit avoir le droit de déplacement de fichiers dans l’espace. S’il est limité à un dossier, il doit atteindre la source et la destination. Le fichier ne doit pas avoir de verrou propre, ses parents ne doivent plus être entièrement verrouillés pour ce lecteur et la destination ne doit pas être entièrement verrouillée. Renommer en même temps exige aussi le droit de renommer.

## Étapes

1. Dans **Fichiers**, notez le nom, le dossier actuel, l’état de verrouillage et le chemin de destination. Vérifiez qu’aucun fichier homonyme n’y existe.
2. Si la source est protégée par mot de passe, déverrouillez le parent concerné dans la session web actuelle. L’accès personnel dure une heure ; cela ne retire pas la protection du dossier pour autrui.
3. Ouvrez le menu d’actions, choisissez le déplacement, une destination autorisée et confirmez. Si le web affiche **Déplacement impossible** et **Impossible de déplacer le fichier.**, examinez la cause API ci-dessous.
4. Actualisez les deux dossiers. Vérifiez que le fichier quitte la source et apparaît une seule fois à destination, avec la même taille et la même version.
5. Connectez-vous comme membre prévu et retestez l’affichage, l’aperçu, le téléchargement et l’importation selon les règles héritées de la destination.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Verrou du fichier Launch review.pdf dans dosya : Déverrouillé, Lecture seule et Mot de passe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le dialogue de fichier illustré montre les trois modes servant à identifier la protection des dossiers source et destination avant déplacement. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Motifs exacts de refus**

Pour les fichiers et dossiers, le serveur peut renvoyer **This file is locked and cannot be moved**, **This file is inside a locked folder. Unlock the folder to move it.**, **Target folder is locked**, **File is already in this folder** ou **A file with this name already exists in the target folder**. Les limites d’accès peuvent produire **This file is outside the folder you're confined to**, **You cannot move a file outside the folder you're confined to**, **You don't have permission to move files** ou **Target folder not found**.

Ne retirez pas un verrou de destination seulement pour réussir le déplacement, sauf si l’élargissement de l’écriture est voulu. La réussite modifie le parent et l’activité ; elle ne laisse pas de copie récupérable dans l’ancien dossier. Déplacez le fichier en sens inverse si le résultat est erroné.

## Résultat attendu

Le fichier existe uniquement à destination, conserve ses octets et versions et suit immédiatement les règles héritées de verrouillage, de masquage, de rôle et de racine attribuée de la destination.

## Guides associés

- [Verrouiller un dossier](/files/lock-folder)
- [Comprendre les restrictions héritées des dossiers](/files/folder-restriction-inheritance)
