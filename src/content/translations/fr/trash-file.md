---
{
  "articleId": "hc-trash-file",
  "locale": "fr",
  "revision": 1,
  "title": "Placer un fichier dans les éléments supprimés",
  "summary": "Placez un fichier dans Supprimé, incluez ou non son composant Live Photo associé, comprenez l’effet sur le stockage et vérifiez cette suppression réversible.",
  "category": "files",
  "articleSlug": "trash-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts et apps/api/src/lib/files/purge.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "mettre un fichier à la corbeille",
    "corbeille et restauration",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "4301b5e2052ab8754fd82d0bda889f9dea8edbfdddd2cabbe0e8d71a5780e52c"
}
---
Supprimer un fichier actif est réversible : sa ligne quitte le dossier ordinaire pour **Supprimé**, mais ses octets utilisent toujours le stockage de l’espace de travail jusqu’à la suppression définitive.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-file-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre du processus : Supprimer un fichier, vérifier nom et composant Live Photo facultatif, confirmer et ouvrir Supprimé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma présente la première suppression réversible, pas la purge définitive ultérieure. <a class="workflow-map-full" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, trouvez le fichier actif précis et vérifiez son nom, son dossier et ses détails. Votre rôle doit avoir `delete_any_file`, ou `delete_own_files` si vous avez importé l’élément.
2. Ouvrez le menu de la ligne ou de la visionneuse et choisissez **Supprimer**. Un fichier verrouillé, sous un dossier à déverrouiller ou dans une sauvegarde WordPress verrouillée est refusé.
3. Dans **Supprimer le fichier ?**, vérifiez le nom. dosya indique que l’élément passe dans la corbeille et continue d’utiliser du stockage jusqu’à sa suppression définitive.
4. Pour la photo d’une Live Photo, choisissez de garder ou non **Supprimer aussi [video name]** coché. Le composant associé est un fichier cloud distinct, même si la bibliothèque regroupe la paire.
5. Choisissez **Supprimer** une seule fois et attendez **Supprimé — Suppression de [name] effectuée.** La confirmation est désactivée pendant la requête pour éviter qu’un second clic purge le fichier à peine supprimé.
6. Ouvrez **Supprimé** et trouvez la ligne. Le dossier d’origine ne doit plus l’afficher ; Restaurer et Supprimer définitivement deviennent les actions disponibles dans cet état.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé de dosya avec trois éléments et l’avertissement que la corbeille compte toujours dans le stockage." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vue Supprimé permet de récupérer un fichier après une suppression ordinaire. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Si la suppression est impossible.** L’API peut renvoyer `This file is locked and cannot be deleted`, `This file is inside a locked folder. Unlock the folder to delete it.` ou `You don't have permission to delete this file`. Résolvez ce refus plutôt que de confirmer en boucle.

## Résultat attendu

Le fichier choisi disparaît du dossier actif, apparaît dans les éléments supprimés et reste récupérable. Le stockage utilisé ne diminue pas à ce stade : les octets supprimés de façon réversible sont encore conservés.

## Guides associés

- [Restaurer un fichier depuis les éléments supprimés](/files/restore-deleted)
- [Comprendre la suppression définitive irréversible](/files/permanently-delete-files)
