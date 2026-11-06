---
{
  "articleId": "hc-review-deleted-items",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les éléments supprimés avant nettoyage",
  "summary": "Examinez les noms, les dates de suppression, les dossiers, les droits et le stockage dans Supprimé avant de choisir une restauration réversible ou un nettoyage définitif.",
  "category": "files",
  "articleSlug": "review-deleted-items",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code le 2026-10-14 avec apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts et apps/web/src/lib/folder-purge.ts. Contrôles : visibilité de Supprimé, pagination des seuls fichiers (100 par défaut, 500 maximum), dossiers de corbeille chargés séparément, colonne de suppression, navigation des racines, menus, droits et résultats de restauration/purge, quota, confirmations exactes et purge limitée des dossiers. Code et interface locaux uniquement ; corbeille en production non modifiée.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "examiner les éléments supprimés",
    "corbeille et restauration",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "ed5ceff04228481100f1fa2499247073d4d2feb05e24b416563bfe9869bcbe04"
}
---
Utilisez **Supprimé** pour décider avant restauration ou retrait définitif. Les octets de la corbeille comptent toujours dans le stockage de l’espace, mais la récupération devient impossible dès la purge du fichier ou dossier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" alt="Examen des éléments supprimés : choisir l’espace, vérifier les heures de suppression, parcourir les dossiers de corbeille et choisir restauration ou suppression définitive." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez l’espace et la racine de corbeille, affichez les heures exactes si nécessaire et distinguez la restauration réversible de la purge irréversible. <a class="workflow-map-full" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sélectionnez l’espace, ouvrez **Fichiers**, puis **Supprimé** dans la barre latérale. Cette ligne n’apparaît qu’avec **Supprimer ses propres fichiers** ou **Supprimer n’importe quel fichier** : ces mêmes droits régissent la restauration et la purge.
2. Passez en liste si la date compte. Dans Supprimé, **Modifié** devient la colonne obligatoire **Supprimé** et affiche `deleted_at`. Ouvrez **Colonnes** et activez **Dates exactes** pour afficher la date et l’heure locales complètes plutôt qu’un libellé relatif.
3. Utilisez **Rechercher des fichiers…** et le tri **Plus récents** ou **Plus anciens** pour affiner la liste. Les limites de 100 par défaut et 500 maximum concernent uniquement les fichiers. Les dossiers supprimés sont chargés séparément, sans cette pagination : examinez les pages suivantes avant de conclure qu’un fichier manque.
4. Ouvrez un dossier supprimé pour examiner ses descendants. Chaque dossier propose **Ouvrir** et **Voir les détails**. Seule une racine de corbeille sur laquelle votre rôle peut agir propose aussi **Restaurer** et **Supprimer définitivement** ; un descendant supprimé avec elle doit être traité par cette racine.
5. Faites un clic droit sur un fichier supprimé et vérifiez son menu selon les droits. Un fichier restaurable ou purgeable propose uniquement **Restaurer** et **Supprimer définitivement** ; sinon, uniquement **Voir les détails**. Ces lignes n’ouvrent ni visionneuse ni détails ordinaires et ne proposent jamais de renommer, déplacer, partager, télécharger, verrouiller ou masquer.
6. Pour récupérer, choisissez **Restaurer**. Un fichier dont le dossier reste dans la corbeille renvoie `This file's folder is in the trash - restore the folder first`. Un dossier restauré retrouve son ancien parent actif si possible ; sinon, le message web explique le repli à la racine de l’espace.
7. Pour nettoyer, ne sélectionnez que les lignes vérifiées et choisissez **Supprimer définitivement**. Lisez **Cette action est irréversible.** Un dossier sélectionné inclut tous ses fichiers et sous-dossiers.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé de dosya : fichiers et dossiers à examiner par date, restaurer ou supprimer définitivement." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vue Supprimé limite les commandes de fichiers à l’examen, la restauration ou le retrait définitif selon les droits ; les dossiers restent parcourables. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Avec **Supprimer ses propres fichiers**, un rôle agit uniquement sur les fichiers importés et dossiers créés par l’utilisateur ; **Supprimer n’importe quel fichier** couvre ceux d’autrui. Les règles de visibilité des éléments masqués restent applicables. Un membre limité à un dossier ne peut pas ouvrir Supprimé et reçoit `Trash is not available to a folder-confined member`. `You don't have permission to restore this file`, ou le message équivalent pour un dossier, indique un refus lié au rôle ou à la propriété.

La suppression définitive d’un fichier retire ses objets et métadonnées et libère les octets comptabilisés. Un gros dossier est vidé par requêtes successives limitées ; le dialogue indique les fichiers déjà retirés. L’annulation arrête les nouvelles requêtes une fois celles en cours terminées. Un dossier partiellement vidé reste dans la corbeille et peut nécessiter un autre passage. Une étape de progression terminée ne prouve pas la disparition de toute l’arborescence.

La bannière indique : **Les éléments de la corbeille occupent toujours de l’espace de stockage. Supprimez-les définitivement pour libérer de l’espace.** Restaurer n’exige pas de quota supplémentaire : les octets étaient comptabilisés dans la corbeille. Les fichiers restaurés gardent leur masquage et leurs verrous ; les liens révoqués par la suppression réversible ne sont pas recréés.

Si rien n’est présent, le message exact est **La corbeille est vide**. Si une ligne attendue manque, vérifiez l’espace, les droits de propriété, le périmètre de dossier, la visibilité des éléments masqués, la recherche, la page et l’éventuelle purge déjà effectuée par la conservation planifiée.

## Résultat attendu

Vous pouvez identifier chaque candidat par nom, heure de suppression, dossier de corbeille et action autorisée avant nettoyage. Les éléments restaurés redeviennent actifs ; les éléments purgés et leurs octets sont retirés sans possibilité de récupération.

## Guides associés

- [Restaurer les éléments supprimés](/files/restore-deleted)
- [Supprimer définitivement les fichiers](/files/permanently-delete-files)
