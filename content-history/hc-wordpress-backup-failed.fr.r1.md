---
{
  "articleId": "hc-wordpress-backup-failed",
  "locale": "fr",
  "revision": 1,
  "title": "Dépannez une sauvegarde WordPress en échec",
  "summary": "Lisez l’erreur exacte de sauvegarde WordPress, distinguez copie locale et échec d’importation cloud, corrigez la cause puis relancez le même périmètre en sécurité.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-failed",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Remote/RemoteStage.php, apps/wordpress/assets/js/api.js. Le comportement en production de « Dépannez une sauvegarde WordPress en échec » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "sauvegarde WordPress en échec",
    "dépannage des sauvegardes WordPress",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "287526476d58e2169d2470738b745374ea65f59f6553c4c044a582651834684d"
}
---
Une exécution peut échouer avant de produire une sauvegarde utilisable, ou terminer l’archive locale puis échouer lors de son envoi à dosya. La carte d’état de **Backups** et les badges des lignes distinguent ces cas. Gardez le texte de l’erreur avant de réessayer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" alt="Quatre vues : titre de l’exécution en échec, classification via View log, correction de la cause en gardant la dernière bonne sauvegarde, puis une relance du même périmètre avec badge de fin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : titre de l’exécution en échec, classification via View log, correction de la cause en gardant la dernière bonne sauvegarde, puis une relance du même périmètre avec badge de fin. <a class="workflow-map-full" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans wp-admin de WordPress, ouvrez **dosya Backup → Backups**. Il faut un administrateur sur un site unique ou un administrateur réseau en multisite. Les autres rôles ne peuvent ni lancer ni examiner les tâches.
2. Lisez le titre d’état et choisissez **View log**. Notez l’heure, le périmètre demandé et l’erreur exacte. Une ligne **Failed · …** n’a aucune archive restaurable. **dosya · upload failed** signifie que l’archive locale existe et que seule sa copie hors site a échoué.
3. Corrigez la cause indiquée avant de relancer. Libérez de l’espace disque pour les erreurs d’archive, rétablissez le HTTPS sortant pour les erreurs dosya ou reconnectez-vous si l’onglet dosya affiche **Connection to dosya lost** ou **This site was disconnected from dosya.dev**.
4. Si le stockage est presque plein, revoyez d’abord les exclusions ou la capacité. Le plug-in avertit à 90 % d’utilisation. Une fois plein, l’importation suivante est ignorée et sa sauvegarde reste uniquement sur ce serveur.
5. Choisissez **Retry now** une seule fois. La carte d’état reprend le périmètre `full`, `db` ou `files` de l’exécution en échec, sans modifier discrètement le contenu demandé.
6. Gardez la page ouverte pendant la tâche. Les requêtes interrogent le serveur environ toutes les 300 ms, ralentissent à 3 secondes s’il est occupé et retentent une connexion perdue après 1, 3 puis 10 secondes avant d’afficher un échec.

Ne supprimez pas la dernière bonne sauvegarde pendant le diagnostic. Les répertoires de travail incomplets de plus de 24 heures peuvent être nettoyés. Les sauvegardes locales terminées suivent le paramètre distinct **Keep on this server**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Illustration de « Dépannez une sauvegarde WordPress en échec » : présentation du plug-in dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Illustration de « Dépannez une sauvegarde WordPress en échec » : présentation du plug-in dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

À la fin de l’exécution, la nouvelle ligne affiche **local**, **dosya · not verified** ou **dosya · verified**, sans badge d’échec. Si seule l’importation échoue, la copie locale reste téléchargeable et restaurable. Réessayez une fois la connexion rétablie. Une sauvegarde ultérieure réussie efface l’état persistant d’échec de sauvegarde.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes](/integrations/wordpress-backups)
