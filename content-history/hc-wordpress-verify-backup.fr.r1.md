---
{
  "articleId": "hc-wordpress-verify-backup",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez une sauvegarde WordPress terminée",
  "summary": "Confirmez la fin d’une sauvegarde WordPress locale, distinguez importation et vérification distante, puis contrôlez si besoin l’intégrité des volumes locaux.",
  "category": "integrations",
  "articleSlug": "wordpress-verify-backup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Cli.php, apps/wordpress/src/Archive/VolumeReader.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ListPayload.php. Le comportement en production du guide « Vérifiez une sauvegarde WordPress terminée » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "wordpress vérifier sauvegarde",
    "détails sauvegarde WordPress",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b4925cd8c4b95dbbbfc303d8ed6d7c8a470362a8bf135077b666b59a2962e6f7"
}
---
Archive terminée, importation réussie et vérification distante sont trois états distincts. Vérifiez d’abord les actions disponibles et l’état de stockage de la ligne, puis utilisez WP-CLI pour contrôler les octets des volumes locaux si nécessaire.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" alt="Quatre volets : repérez la sauvegarde terminée, distinguez les états distants, vérifiez chaque volume local avec wp dosya verify et testez la restauration sur un site jetable." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets montrent comment repérer la sauvegarde terminée, distinguer les états distants, vérifier chaque volume local avec wp dosya verify et tester la restauration sur un site jetable. <a class="workflow-map-full" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez **dosya Backup → Backups** et repérez la ligne par sa date de création, sa note, son type et son contenu. Une ligne en erreur n’offre ni Restore ni Download et n’est pas une sauvegarde terminée.
2. Vérifiez la confirmation locale : la ligne d’une sauvegarde terminée normalement indique la taille et propose les téléchargements de volumes et **Restore**. **local** signifie que la copie existe seulement sur ce serveur WordPress.
3. Lisez l’état distant. **dosya · uploading** indique une importation inachevée. **dosya · not verified** indique que la fin d’importation a été acceptée, sans confirmation de tous les volumes par dosya. **dosya · verified** confirme la vérification distante.
4. Si la ligne de commande est disponible, lancez `wp dosya list`, copiez l’identifiant exact, puis lancez `wp dosya verify <backup-id>`. La commande lit tous les volumes locaux et vérifie leur SHA-256 et la structure de l’archive.
5. **N volumes verified.** prouve uniquement l’intégrité locale. **Volume N is missing or damaged.** nomme le premier volume local en échec, sans changer l’état distant.
6. Pour vous assurer de la récupération, gardez la ligne et ses dépendances, puis testez une restauration contrôlée sur une installation jetable. La vérification ne prouve pas que l’application restaurée fonctionne correctement.

La finalisation distante valide au plus 2 000 volumes et 2 000 références. Elle vérifie que les fichiers ne sont pas supprimés, sont dans les bons dossiers et ont la bonne taille. Les références doivent viser des sauvegardes importées ou vérifiées du même site.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vue d’ensemble du module WordPress dosya, pour vérifier une sauvegarde terminée." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble du module WordPress dosya, pour vérifier une sauvegarde terminée. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La ligne de la sauvegarde locale terminée est utilisable, l’état distant est identifié et, si WP-CLI a été exécuté, l’intégrité des volumes locaux est confirmée. Vous savez si la copie est uniquement locale, importée en attente de vérification ou vérifiée à distance.

## Guides associés

- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
- [Vérifiez l’état des sauvegardes](/integrations/wordpress-review-backup-status)
