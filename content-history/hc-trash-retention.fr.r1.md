---
{
  "articleId": "hc-trash-retention",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre la conservation automatique de la corbeille",
  "summary": "Sachez quand la corbeille Free ou payante devient admissible à la purge quotidienne, comment le forfait change ce délai, l’effet sur le stockage et la fin des possibilités de récupération.",
  "category": "files",
  "articleSlug": "trash-retention",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code le 2026-10-14 avec apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.unit.test.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/files/purge.ts, apps/cron/src/index.ts, apps/cron/wrangler.jsonc, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts et apps/api/src/pages/api/folders/[id]/index.ts. Contrôles : délais de 7/30 jours selon le forfait effectif du propriétaire, nettoyage quotidien limité, course avec restauration, retrait des dossiers vides feuilles d’abord, quota, purge manuelle irréversible et limites de restauration. Code et tests locaux uniquement ; exécution de la tâche planifiée en production non observée.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "conservation de la corbeille",
    "corbeille et restauration",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "16a481ec0ee6894eda964c30d30bc98b50d622af3e8cdc8bac3526d10b8c726e"
}
---
dosya purge automatiquement la corbeille ancienne selon le forfait effectif du propriétaire de l’espace : sept jours avec Free, 30 jours avec un forfait payant. L’ancienneté part de `deleted_at` de chaque élément. La purge rend la récupération définitivement impossible ; ce n’est pas un niveau d’archivage.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-retention-workflow-map-2026-10-14.webp" alt="Conservation de la corbeille : admissibilité après sept jours avec Free ou 30 jours avec un forfait payant, purge quotidienne et fin de restauration." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez le forfait effectif du propriétaire et l’heure de suppression pour estimer l’admissibilité, puis restaurez avant que le nettoyage quotidien applicable puisse supprimer définitivement l’élément. <a class="workflow-map-full" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers → Supprimé** dans le bon espace. L’entrée latérale exige **Supprimer ses propres fichiers** ou **Supprimer n’importe quel fichier**.
2. Passez en liste et trouvez la date **Supprimé**. Sous **Colonnes**, activez **Dates exactes** si la valeur relative manque de précision.
3. Déterminez le forfait effectif du propriétaire, statut d’abonnement et délai de grâce compris. Un droit payant effectif donne 30 jours ; un propriétaire évalué Free donne sept jours.
4. Comptez depuis l’heure de suppression. Le serveur choisit les lignes antérieures au seuil applicable : l’élément devient admissible après sept ou 30 jours complets, pas au début de ce jour calendaire.
5. Restaurez ce qui est nécessaire avant l’admissibilité. Choisissez **Restaurer** sur un fichier ou dossier racine de corbeille. La restauration conserve le stockage utilisé : la corbeille comptait déjà ces octets.
6. Si vous devez libérer immédiatement de l’espace et pouvez vous passer des données, choisissez **Supprimer définitivement**, lisez la confirmation et ne continuez qu’avec une copie indépendante. La purge manuelle peut mettre fin à la récupération avant le délai automatique.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé de dosya pour examiner l’heure de suppression avant le délai de purge lié au forfait." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’heure de suppression lance la durée de conservation ; la modification du fichier, l’importation et la dernière consultation ne fixent pas l’échéance de purge. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le planificateur de production lance le nettoyage de la corbeille chaque jour. L’admissibilité ne garantit pas une minute exacte : la tâche traite des lots limités, réessaie les échecs aux passages suivants et peut accumuler du retard. Considérez la durée du forfait comme le dernier délai sûr pour restaurer, sans garantie de grâce supplémentaire.

Le forfait est évalué lors du nettoyage. Un abonnement résilié mais encore dans son délai de grâce reconnu reste effectivement payant. Dès que le propriétaire est effectivement Free, les éléments de corbeille de plus de sept jours peuvent être purgés au passage suivant, même supprimés initialement sous abonnement payant. Une mise à niveau peut appliquer les 30 jours aux éléments non encore purgés, mais ne récupère pas ceux déjà retirés.

Les fichiers sont revérifiés juste avant purge. Si une restauration a gagné la course et que la ligne n’est plus dans la corbeille, le nettoyage l’ignore. La purge retire les données, les versions conservées et les métadonnées associées par le processus partagé, réduit le stockage de l’espace et ne peut recréer les liens révoqués lors de la suppression réversible.

Les dossiers ne sont retirés qu’après leur contenu. La tâche automatique supprime d’abord les feuilles vides admissibles : une arborescence profonde peut disparaître sur plusieurs jours. Un dossier attribué comme racine à un membre est volontairement conservé, sans changer silencieusement son périmètre. Les clés API limitées à un dossier sont retirées lors de la purge finale de leur dossier admissible.

La bannière de la page Supprimé indique que la corbeille utilise toujours du stockage. Si l’espace est plein, attendre la durée de conservation laisse le quota occupé jusqu’à la réussite réelle de la purge ; la suppression définitive permet de le récupérer plus tôt.

## Résultat attendu

La corbeille d’un propriétaire Free devient admissible après sept jours, celle d’un propriétaire payant après 30 jours ; une tâche quotidienne limitée retire ensuite définitivement les données admissibles. Avant purge, les membres autorisés peuvent restaurer sans second décompte sur leur quota.

## Guides associés

- [Restaurer les éléments supprimés](/files/restore-deleted)
- [Supprimer définitivement les fichiers](/files/permanently-delete-files)
