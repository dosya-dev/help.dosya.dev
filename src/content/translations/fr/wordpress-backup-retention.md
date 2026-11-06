---
{
  "articleId": "hc-wordpress-backup-retention",
  "locale": "fr",
  "revision": 1,
  "title": "Comprenez la conservation des sauvegardes WordPress",
  "summary": "Comparez le nombre de sauvegardes locales à l’expiration distante, gardez les dépendances incrémentales et identifiez la copie WordPress qui restera disponible.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-retention",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Admin/templates/schedule.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts et apps/api/src/pages/api/wp/connect/exchange.ts. Le comportement en production du guide « Comprenez la conservation des sauvegardes WordPress » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "wordpress conservation sauvegarde",
    "détails sauvegarde WordPress",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d714f9bd0ac27c0c5a5b69c33bc3c3b78e3e5955016798009a163bfec143b5fb"
}
---
WordPress conserve les sauvegardes locales selon un nombre et les distantes selon une date d’expiration. Ces règles sont indépendantes. Un nettoyage local ne prouve pas l’expiration de la copie dosya. L’expiration distante ne change pas le nombre local du module.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" alt="Quatre volets : nombre de copies locales à garder, conservation distante du site connecté, nettoyage après sauvegarde réussie et conditions de reprise automatique d’une chaîne complète." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets présentent le nombre de sauvegardes locales à conserver, la conservation distante du site connecté, le nettoyage après une sauvegarde réussie et les conditions qui redémarrent automatiquement une chaîne complète. <a class="workflow-map-full" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez **dosya Backup → Schedule** et lisez **Keep on this server**. Le nombre local accepté va de 1 à 30. Une nouvelle installation en garde 3 par défaut.
2. Ouvrez l’onglet **dosya** et lisez **Retention** pour le site connecté. Dans la version actuelle, une nouvelle connexion démarre à 7 jours, même si le forfait autorise davantage.
3. Revenez à **Backups** et comparez chaque date de création aux deux règles. La finalisation distante fixe `expires_at` selon les jours de conservation enregistrés pour le site.
4. Lancez une sauvegarde et attendez sa réussite avant de compter sur le nettoyage local. Le stockage local nettoie après réussite et garde toute copie plus ancienne référencée par une sauvegarde incrémentale conservée.
5. Ne supprimez pas une sauvegarde complète ancienne au seul motif qu’elle dépasse le nombre prévu. L’interface refuse la suppression si des sauvegardes plus récentes en dépendent et en indique le nombre.
6. Une sauvegarde complète ultérieure signale un redémarrage automatique de chaîne. Le module la choisit sans manifeste distant précédent utilisable, avec une base d’au moins 30 jours, une liste antérieure indisponible, des volumes locaux requis manquants ou trop de références. wp-admin n’a pas de commande pour forcer une sauvegarde complète.

Le réglage local retire les anciennes sauvegardes terminées seulement après une exécution réussie. Les sources locales montrent que l’API attribue `expires_at`, mais ne garantissent pas qu’un nettoyage en production supprime la sauvegarde à cette seconde précise.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vue d’ensemble du module WordPress dosya, pour comprendre la conservation des sauvegardes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble du module WordPress dosya, pour comprendre la conservation des sauvegardes. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Vous savez quelles copies dépendent du nombre local et lesquelles ont une expiration distante. Les bases incrémentales nécessaires restent locales tant qu’elles sont référencées. L’enregistrement distant expose l’expiration sans promettre la minute exacte de suppression physique.

## Guides associés

- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
- [Vérifiez l’état des sauvegardes](/integrations/wordpress-review-backup-status)
