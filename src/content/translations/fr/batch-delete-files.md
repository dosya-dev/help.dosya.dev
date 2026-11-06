---
{
  "articleId": "hc-batch-delete-files",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer plusieurs éléments ensemble",
  "summary": "Supprimez plusieurs fichiers et dossiers dosya, comprenez les limites par bloc, les refus liés aux verrous et les résultats partiels, puis vérifiez chaque élément dans Supprimé.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts et ses tests unitaires, ainsi que apps/desktop/src/renderer/pages/FileBrowserPage.tsx. Le nettoyage quotidien de la corbeille applique le forfait effectif du propriétaire de l’espace de travail : conservation de 7 jours avec Free, 30 jours avec les autres forfaits. Le comportement en production n’a pas été testé lors de cette mise à jour.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "supprimer des fichiers par lots",
    "actions groupées sur les fichiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "a67bef9bf12ae5a6747839871162828a7f4dfce54678f2b713944228d39c1443"
}
---
La suppression groupée ordinaire est réversible : les fichiers sélectionnés et les dossiers avec tout leur contenu passent dans **Supprimé**. Leurs octets comptent dans le stockage de l’espace de travail jusqu’à leur suppression définitive.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Suppression groupée dosya : nombre d’éléments sélectionnés, confirmation, progression par blocs et vérification dans Supprimé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La suppression réversible confirme la sélection visible, traite des blocs de taille limitée et conserve des éléments racines récupérables dans la corbeille pour vérification. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- `delete_any_file` autorise la suppression quel que soit le créateur. `delete_own_files` s’applique uniquement aux éléments appartenant à l’utilisateur connecté et aux arborescences dont le contenu satisfait ce même contrôle de propriété.
- Un fichier sélectionné verrouillé, ou un fichier actif sous un dossier parent verrouillé, provoque le refus du bloc API entier. Les lignes masquées sont exclues du traitement.
- Le verrou d’une sauvegarde WordPress active fait l’objet d’un contrôle préalable distinct. Si un fichier ou dossier sélectionné touche l’arborescence protégée, l’API renvoie HTTP 423 avec `error: backup_locked` et refuse toute la requête mixte avant toute écriture. Après ce contrôle, un dossier refusé pour une raison de propriété, de verrou propre ou sur un parent, ou d’autorisation de son arborescence est ignoré ; les dossiers admissibles sont traités.
- Sélectionner un dossier inclut tous ses sous-dossiers et fichiers actifs dans l’instantané autorisé. La confirmation nomme les racines sélectionnées, pas chaque descendant.
- L’API accepte au plus 500 identifiants de fichiers par requête. Le web divise la sélection en blocs séquentiels de 20 identifiants de fichiers et dossiers confondus pour actualiser la progression.

## Étapes

1. Dans **Fichiers**, sélectionnez les lignes à supprimer. Sélectionner la photo d’une Live Photo inclut automatiquement sa vidéo associée dans la requête ; la confirmation indique le nombre de vidéos supplémentaires incluses.
2. Choisissez **Supprimer** dans la barre de sélection.
3. Lisez **Supprimer les éléments sélectionnés ?** et vérifiez les nombres distincts de fichiers et de dossiers. Si des dossiers sont inclus, lisez l’avertissement : leur contenu sera aussi supprimé.
4. Appuyez sur **Supprimer**. La suppression réversible ne peut plus être annulée une fois lancée ; attendez la fin de tous les blocs.
5. Lisez **Supprimé** en cas de réussite complète, ou **Certains éléments n’ont pas pu être supprimés** avec les nombres d’éléments supprimés et en échec par bloc.
6. Ouvrez **Supprimé** et vérifiez chaque fichier ou dossier racine prévu. Les descendants d’un dossier restent rattachés à cette racine dans la corbeille et sont restaurés avec elle, sans apparaître comme racines distinctes.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Liste Fichiers de dosya avec cases de sélection et zone d’actions groupées avant une suppression réversible." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comparez les lignes sélectionnées à la vue Supprimé après l’opération, surtout si votre rôle ne vous permet de supprimer que vos propres importations. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les lignes supprimées quittent la liste active et restent récupérables pendant la durée de conservation fixée par le forfait effectif du propriétaire de l’espace de travail : 7 jours avec Free, 30 jours avec les autres forfaits. Un nettoyage quotidien supprime définitivement les données admissibles après ce délai, mais une file d’attente peut retarder la suppression d’un élément. Jusque-là, les octets comptent dans le stockage de l’espace de travail. Les liens de partage des fichiers et dossiers sont révoqués lors de leur mise à la corbeille. Vous pouvez choisir **Supprimer définitivement** plus tôt : cette action distincte supprime les octets et est irréversible.

## Dépannage

- **« This file is locked and cannot be deleted. »** Un fichier visible du bloc a le mode `view_only` ou `full_lock`. Retirez-le de la sélection ou demandez au propriétaire de modifier le verrou.
- **« This file is inside a locked folder. Unlock the folder to delete it. »** Déverrouillez le dossier parent, puis sélectionnez à nouveau les lignes restantes.
- **La réponse est HTTP 423 avec `error: backup_locked`.** Au moins un fichier ou dossier demandé touche une sauvegarde WordPress active protégée. Rien n’a été supprimé dans cette requête mixte ; attendez l’heure `locked_until` renvoyée avant de sélectionner à nouveau le lot.
- **Un dossier reste actif malgré la fin de la requête.** La suppression groupée des dossiers se poursuit malgré certains refus. Elle ignore une racine si le rôle n’a pas les droits sur un descendant requis, si l’arborescence est verrouillée ou si le dossier est masqué. Supprimez-le séparément pour obtenir le refus précis.
- **Le nombre de réussites dépasse celui de la vue Supprimé.** Le web compte chaque requête réussie de 20 éléments comme un bloc complet, mais l’API peut omettre les lignes masquées, absentes, déjà supprimées ou non autorisées. Vérifiez les racines réelles dans la corbeille et réessayez uniquement les éléments encore visibles.
- **Vous avez besoin de stockage immédiatement.** Ouvrez **Supprimé**, sélectionnez les éléments vérifiés de la corbeille, puis choisissez **Supprimer définitivement**. Cette action distincte est irréversible ; les gros dossiers peuvent nécessiter plusieurs passes de purge limitées.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer les fichiers](/files/move-and-rename)
