---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un conflit de nom lors d’une restauration",
  "summary": "Résolvez le refus de restauration d’un fichier homonyme, comprenez la numérotation automatique des dossiers racines et vérifiez la destination sans écraser un autre élément.",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts et apps/api/src/lib/files/purge.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; révision en attente de publication. Contrôle ciblé du code le 2026-10-23 : vérification préalable du fichier et repli sur contrainte d’unicité dans apps/api/src/pages/api/files/[id]/index.ts, refus transactionnel d’arborescence et nom racine de dossier dans apps/api/src/pages/api/folders/[id]/index.ts, tests de conflits à la restauration depuis la corbeille ; ancienne affirmation de coexistence de noms identiques corrigée. Date de revue de l’article complet conservée ; aucune action en production. Contrôle ciblé du code le 2026-10-23 : choix du nom racine disponible dans apps/api/src/lib/folder-trash.ts, apps/api/src/lib/workspace-do/repo/folders.ts et folder-trash.unit.test.ts : les suffixes commencent à (2), pas (1) ; deux exemples corrigés. Date de revue de l’article complet conservée ; aucune action en production.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "conflit de nom à la restauration depuis la corbeille",
    "conservation et nettoyage des éléments supprimés",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "820fce3cfdc591cfccf171eea6a55fe5a5bff19d9d8e32016ed0f5a355a27190"
}
---
La restauration dépend du type. Un fichier actif homonyme à destination provoque `409 name_conflict` : aucun des deux fichiers n’est remplacé ou renommé en silence. Une racine de dossier reçoit un nom disponible comme `Photos (2)`, mais un conflit de fichier dans son arborescence peut encore faire refuser toute la restauration.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="Schéma adapté au thème en quatre étapes : identifier le fichier ou dossier supprimé, vérifier la destination, restaurer et lire le nom obtenu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma distingue le renommage automatique des dossiers du parcours de restauration des fichiers. <a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Supprimé**, déterminez si la cible est un fichier ou un dossier. Comparez les horodatages et les détails avant d’agir sur un nom identique.
2. Vérifiez la destination d’origine si vous la connaissez. Si un dossier de ce nom y existe, le dossier restauré recevra le prochain nom numéroté disponible.
3. Choisissez **Restaurer** sur une seule ligne. Il faut le droit applicable de supprimer ses propres fichiers ou n’importe quel fichier : l’API de restauration réutilise ces contrôles de rôle.
4. Pour un dossier, lisez le nom renvoyé dans la notification. dosya utilise ce nom final choisi par le serveur, pas l’ancien nom de corbeille.
5. Si la restauration d’un fichier signale un nom existant, laissez-le dans la corbeille et examinez le fichier actif à destination. Ne renommez ou déplacez le fichier en conflit qu’après vérification de son identité, puis réessayez Restaurer. Un dossier peut aussi signaler un conflit de fichier interne : ce refus laisse toute l’arborescence dans la corbeille.
6. Ne renommez ou déplacez un élément restauré qu’après avoir distingué les fiches. Les noms de fichiers acceptent jusqu’à 255 caractères ; ceux des dossiers jusqu’à 100 et doivent rester un seul segment de chemin.

**Autres obstacles.** Un fichier dont le dossier est encore dans la corbeille renvoie `This file's folder is in the trash - restore the folder first`. Un dossier supprimé avec un autre dossier doit être restauré par cette racine parente de corbeille.

## Résultat attendu

Une racine de dossier peut revenir sous un nom disponible comme `Name (2)`. Un conflit de fichier actif homonyme est signalé, sans créer de noms en double ni écraser d’octets. Résolvez le conflit concernant le bon fichier actif avant de réessayer et vérifiez la destination finale restaurée.

## Guides associés

- [Examiner les éléments supprimés avant restauration](/files/review-deleted-items)
- [Restaurer les fichiers et dossiers supprimés](/files/restore-deleted)
