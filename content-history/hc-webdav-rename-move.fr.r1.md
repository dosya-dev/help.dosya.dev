---
{
  "articleId": "hc-webdav-rename-move",
  "locale": "fr",
  "revision": 1,
  "title": "Renommer et déplacer des fichiers via WebDAV",
  "summary": "Renommez ou déplacez un fichier dosya via WebDAV avec une clé d’accès total, vérifiez les droits requis du rôle et évitez d’écraser une destination par erreur.",
  "category": "integrations",
  "articleSlug": "webdav-rename-move",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/backup-lock.ts et apps/api/src/pages/webdav/[...path].ts. Aucune ressource renommée ou déplacée en production. Contrôle ciblé le 2026-10-23 : vérification de apps/api/src/lib/webdav/methods/move.ts, de son test move.repo.unit.test.ts, de apps/api/src/lib/repo/repo-d1/files.ts, de apps/api/src/lib/workspace-do/repo/files.ts et du chemin de restauration de apps/api/src/pages/api/files/[id]/index.ts. L’écrasement par MOVE met le fichier remplacé à la corbeille et révoque ses partages. Sa ligne reste restaurable avant purge, après les contrôles d’accès habituels et la résolution d’un conflit de nom avec un élément actif. La restauration ne réactive pas les liens de partage révoqués. L’affirmation générale d’irréversibilité de l’emplacement a été remplacée par cette distinction. Date de revue complète conservée ; aucune écriture en production.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "renommer déplacer WebDAV",
    "opérations sur un lecteur WebDAV monté",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "04d39591c09db3a644a5f082c7cc69d24c3e0456f7a26bed50a77090dfe2169b"
}
---
WebDAV utilise une requête MOVE pour renommer, changer de dossier ou faire les deux. dosya exige une clé API **Accès total**. Le rôle dans l’espace de travail doit autoriser le renommage si le nom change, l’importation si le parent change et la suppression si une destination existante doit être écrasée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : vérifier les droits d’accès total, choisir une destination libre, effectuer un MOVE WebDAV et vérifier les dossiers source et destination." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : vérifier les droits d’accès total, choisir une destination libre, effectuer un MOVE WebDAV et vérifier les dossiers source et destination. <a class="workflow-map-full" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Effectuez l’opération dans **All** ou l’arborescence réelle d’un montage ancré. Sans ancrage, les vues **Documents**, **Videos**, **Images**, **Shared** et **Deleted** sont en lecture seule : elles ne peuvent servir ni de source ni de destination MOVE.

## Étapes

1. Vérifiez que la clé a **Accès total**, inclut WebDAV et atteint l’espace de travail actuel. Le rôle doit autoriser le renommage pour changer le nom, et l’importation pour déplacer le fichier vers un autre dossier.
2. Inspectez la source dans Fichiers de dosya et choisissez un nom final inutilisé à destination. Notez les dossiers source et destination, le nom, la taille et la version actuelle avant l’opération.
3. Vérifiez les verrous de fichier, d’ancêtre, de Vault ou de sauvegarde WordPress sur la cible et les deux arborescences. Une source protégée ou une destination scellée renvoie 423 et doit être déverrouillée dans dosya.
4. Renommez ou faites glisser l’élément une seule fois dans le client WebDAV, puis attendez le résultat MOVE. La destination doit rester sur la même origine WebDAV dosya et dans l’espace de travail ou l’ancrage monté.
5. Actualisez les anciens et nouveaux dossiers. Vérifiez que l’ancien chemin ne se résout plus et qu’un seul élément au nom et à la taille prévus apparaît à destination.
6. Ouvrez Fichiers dans dosya à destination et vérifiez l’élément. Si le client signale 409 ou 412, actualisez et conciliez les modifications simultanées avant un autre déplacement.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Page WebDAV dosya montrant la connexion du lecteur monté et l’étape Browse où commencent les actions sur les fichiers." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Page WebDAV dosya montrant la connexion du lecteur monté et l’étape Browse où commencent les actions sur les fichiers. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

MOVE autorise l’écrasement sauf si le client envoie `Overwrite: F`. Si un fichier existe et est écrasé, dosya met cette destination à la corbeille, révoque ses liens de partage et renvoie 204 après remplacement. Le rôle doit permettre de supprimer ses propres fichiers ou ceux de tous, selon le propriétaire de la destination. Une nouvelle destination renvoie 201. Le fichier remplacé reste récupérable dans la corbeille jusqu’à sa purge définitive, selon les droits habituels de restauration. Résolvez d’abord tout conflit de nom avec un élément actif à son emplacement initial. Le restaurer ne recrée pas ses liens de partage révoqués. Choisissez un nom libre pour éviter de remplacer un autre fichier et de révoquer ses partages.

Des ressources de types différents ne peuvent pas s’écraser mutuellement. Une destination invalide ou absente renvoie 400/409 ; une source masquée, 404 ; un conflit simultané, **Conflict: resource was modified concurrently, retry the move**.

## Résultat attendu

Un MOVE place le fichier dans le dossier voulu, sous le nom voulu. L’ancien chemin disparaît ; WebDAV et Fichiers dans dosya concordent. Aucune destination existante n’a été écrasée sans que cette action et ses effets sur la corbeille et les liens de partage soient explicitement voulus.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Connecter dosya à Cyberduck](/integrations/webdav-cyberduck)
