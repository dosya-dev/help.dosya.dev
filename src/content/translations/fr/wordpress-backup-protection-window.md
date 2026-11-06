---
{
  "articleId": "hc-wordpress-backup-protection-window",
  "locale": "fr",
  "revision": 1,
  "title": "Comprenez la protection des sauvegardes WordPress",
  "summary": "Lisez l’échéance exacte du verrou d’une sauvegarde WordPress, identifiez les restrictions de sa clé de site et attendez avant de supprimer les données cloud protégées.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-protection-window",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php et apps/api/src/pages/api/wp/connect/exchange.ts. Le comportement en production du guide « Comprenez la protection des sauvegardes WordPress » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "wordpress durée protection sauvegarde",
    "détails sauvegarde WordPress",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a9b4ad07083365bcb7dd8d6fed02a91334a2ceef5195da30994e4d65e235ba7"
}
---
Chaque sauvegarde WordPress distante terminée reçoit une échéance `locked_until`. Avant cette date, la clé du site ne peut supprimer ni modifier la copie protégée. La ligne Backups affiche **🔒 until …**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" alt="Quatre volets : repérez la sauvegarde stockée, vérifiez son état dosya, distinguez l’échéance du verrou distant des restrictions persistantes des routes de la clé du site, puis examinez la suppression locale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets montrent comment repérer la sauvegarde stockée et confirmer son état dosya, distinguer l’échéance du verrou distant des restrictions persistantes des routes de la clé du site, puis différencier la suppression locale. <a class="workflow-map-full" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Dans wp-admin, ouvrez **dosya Backup → Backups**. Repérez la ligne distante par sa date de création et sa note.
2. Vérifiez le stockage hors du serveur : la ligne doit afficher **dosya · not verified** ou **dosya · verified**. Une ligne **local** n’a pas d’échéance de protection dosya.
3. Lisez **🔒 until …** et son infobulle. L’échéance utilise le fuseau horaire WordPress du site et indique uniquement la fin du verrou du dossier de sauvegarde distant. Les restrictions de routes de la clé du site persistent ensuite. L’expiration n’autorise aucune route de modification ou de suppression.
4. Cette échéance est un contrôle du cloud dosya. Elle ne verrouille pas l’archive séparée du serveur WordPress. L’indication ne dit rien sur les dossiers des sauvegardes antérieures référencées.
5. Si l’échéance est future, laissez la copie en place. Déconnecter le site révoque sa clé et garde les sauvegardes. Cela ne raccourcit pas le verrou existant.
6. Distinguez **Delete** dans wp-admin du verrou cloud. Cette action retire le répertoire local et vérifie seulement les dépendances locales plus récentes. Elle n’attend pas l’expiration de la protection et ne supprime pas le dossier distant protégé.

Une nouvelle connexion démarre actuellement avec 24 heures de protection. Le forfait prévoit des plafonds supérieurs, mais l’échéance de la ligne et **Protection** dans l’onglet dosya font foi pour cette connexion.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vue d’ensemble du module WordPress dosya, pour comprendre la protection des sauvegardes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble du module WordPress dosya, pour comprendre la protection des sauvegardes. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La ligne donne l’échéance exacte du verrou du dossier de sauvegarde distant. L’identifiant du site ne peut modifier ce dossier cloud avant cette date. La suppression locale dans wp-admin reste distincte, régie par les dépendances incrémentales locales et non par le délai de protection distante.

## Guides associés

- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
- [Vérifiez l’état des sauvegardes](/integrations/wordpress-review-backup-status)
