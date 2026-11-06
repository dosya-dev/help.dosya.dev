---
{
  "articleId": "hc-wordpress-backups",
  "locale": "fr",
  "revision": 1,
  "title": "Gérez les sauvegardes WordPress",
  "summary": "Lancez une sauvegarde WordPress au contenu choisi, lisez les états locaux et dosya, consultez journaux et téléchargements, puis vérifiez la conservation avant de supprimer une copie.",
  "category": "integrations",
  "articleSlug": "wordpress-backups",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 2026-10-14. Aucune sauvegarde, restauration ni suppression de production exécutée. Informations contrôlées dans apps/wordpress/src/Wp/Admin/templates/backups.php, apps/wordpress/src/Wp/Admin/templates/partials/status-card.php, apps/wordpress/src/Wp/Admin/templates/partials/backup-row.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/ListAssembler.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/assets/js/backups.js, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Jobs/BackupJob.php et apps/wordpress/tests/e2e/remote.sh. Les schémas de processus décrivent le comportement confirmé dans les sources.",
  "related": [
    "hc-wordpress-connect",
    "hc-storage-usage"
  ],
  "keywords": [
    "historique sauvegardes WordPress",
    "déconnecter WordPress",
    "sauvegarde de site",
    "importation de fichier"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d634d6fb184ce5b719f02a2739e42b861e366fae254c6df5492044daeebdb21"
}
---
Dans WordPress, utilisez **Backups** pour sauvegarder la base de données et les fichiers, la base seule ou les fichiers seuls, et distinguer la copie locale du serveur de celle stockée dans dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" alt="Gestion des sauvegardes WordPress : contenu choisi, progression, états de stockage, journaux et contrôles avant suppression." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez le contenu de la sauvegarde. Laissez la tâche reprenable se terminer et lisez **Stored** avant tout téléchargement, restauration ou suppression. <a class="workflow-map-full" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Dans wp-admin, ouvrez **dosya Backup**. Seul un administrateur de site unique (`manage_options`) ou de réseau multisite (`manage_network_options`) peut utiliser ces commandes.
2. Dans **Backups**, lisez la carte d’état avant de relancer une tâche. **No backup yet**, **Backed up on this server**, **Uploading to dosya**, **Uploaded to dosya, not yet verified** et **Verified restorable** correspondent à des étapes distinctes.
3. Cliquez sur **Back up now**, puis choisissez **Database and files**, **Database only** ou **Files only** sous **What to back up**.
4. Vous pouvez remplir **Note (optional)**. Le module garde au plus 80 caractères et affiche la note sous la date de création.
5. Cliquez sur **Start backup**. Une seule sauvegarde ou restauration peut s’exécuter à la fois. La page désactive les lancements concurrents pendant l’avancée par courtes étapes reprenables.
6. Attendez la bannière de résultat, puis repérez la ligne par **Created** et **Type**. Le tableau indique aussi **Contents**, **Size** et **Stored**. Il affiche 20 lignes par page, avec **Newer backups** et **Older backups**.
7. **local** signifie « stocké uniquement sur ce serveur ». Préférez **dosya · verified** avant de compter sur la copie externe. **dosya · not verified**, **dosya · uploading** et **dosya · upload failed** demandent plus d’attention.
8. Ouvrez **More actions** pour **Download manifest**, les volumes numérotés `v0001.dosya`, **View log** ou **Delete**. Télécharger une sauvegarde incrémentale exige sa chaîne antérieure. Utilisez une sauvegarde complète pour migrer.

La première sauvegarde distante est une sauvegarde complète. Les suivantes peuvent être des sauvegardes incrémentales si la chaîne déjà importée est admissible. La ligne indique `incremental, <size> new`. La taille des volumes est de 64 Mio par défaut ; les valeurs autorisées vont de 16 à 256 Mio. La conservation locale va de 1 à 30 sauvegardes. Schedule propose 3, 5 et 10, sauf autre valeur enregistrée.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Écran de clé API Zapier rappelant que les commandes de sauvegarde WordPress se trouvent dans wp-admin, pas dans cette page de configuration." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Ne gérez pas les fichiers de sauvegarde WordPress depuis cette référence Zapier. Ouvrez **dosya Backup → Backups** pour suivre les tâches, télécharger, restaurer ou supprimer une copie locale. <a href="/screenshots/zapier-setup-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La ligne de la sauvegarde terminée indique le contenu et la taille en octets. **Stored** précise si la copie récupérable est locale, en transfert ou vérifiée par dosya. Le pied de page totalise toutes les sauvegardes et tous les octets conservés sur ce serveur WordPress.

## Résolvez une action refusée ou bloquée

- **Last backup failed: _cause_** garde la précédente sauvegarde valide visible. Ouvrez **View log**, corrigez la cause, puis cliquez sur **Retry now**. Le nouvel essai reprend le même contenu sélectionné.
- **dosya connection lost, uploads paused** signifie que la copie locale peut exister, mais que le transfert externe exige **Connect again**.
- **A backup or restore is running.** Attendez la fin avant de supprimer une autre sauvegarde locale.
- Si **Delete** est désactivé, le message indique combien de sauvegardes incrémentales plus récentes dépendent de cette base. Supprimez d’abord ces dépendances. Cette page supprime la copie du serveur et garde celle de dosya.
- Les tâches automatiques peuvent commencer après l’heure choisie : WP-Cron démarre lors d’une visite. **Backup overdue** n’apparaît qu’après 1,5 intervalle planifié, lorsqu’une exécution entière a été manquée.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Comprenez l’usage du stockage](/uploading/storage-usage)
