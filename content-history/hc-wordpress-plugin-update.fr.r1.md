---
{
  "articleId": "hc-wordpress-plugin-update",
  "locale": "fr",
  "revision": 1,
  "title": "Mettez à jour le plug-in WordPress dosya",
  "summary": "Mettez à jour le plug-in WordPress dosya, vérifiez la mise à niveau de sa base de données, puis testez la planification conservée et la connexion à l’espace de travail.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-update",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/wordpress/dosya-backup.php, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/readme.txt, apps/web/src/pages/integrations/wordpress.tsx. Le comportement en production de « Mettez à jour le plug-in WordPress dosya » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "mise à jour du plug-in WordPress",
    "dépannage des sauvegardes WordPress",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "08b723e6491dbd3ca8bd029508f91a3bec9a407503bdf612cbe1bb2d2af65ae6"
}
---
La version actuelle du dépôt se présente comme dosya Backup 0.3.0. Lors d’un changement de version, le plug-in installe ou met à niveau sa table des tâches et conserve les paramètres. Si le site n’a jamais enregistré de paramètres, la planification automatique reste désactivée, sans activer par surprise des sauvegardes quotidiennes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" alt="Quatre vues : relevé des paramètres et de la connexion, installation du paquet officiel, contrôle de la planification et de l’espace de travail conservés, puis sauvegarde de test de la base de données." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : relevé des paramètres et de la connexion, installation du paquet officiel, contrôle de la planification et de l’espace de travail conservés, puis sauvegarde de test de la base de données. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Avant la mise à jour, ouvrez **dosya Backup → Schedule**. Notez la planification, l’heure, le nombre de copies locales à garder, les exclusions, le choix de copie de sécurité et les options d’e-mail. Relevez l’espace de travail et le dossier connectés dans l’onglet **dosya**.
2. Vérifiez que le serveur remplit toujours les conditions : WordPress 6.0+, PHP 7.4+, PHP 64 bits et MySQL ou MariaDB. Créez une sauvegarde utilisable du site avant de modifier le code du plug-in.
3. Utilisez **Plugins → Add New → Upload Plugin** avec le fichier officiel `dosya-backup.zip`, ou la commande habituelle de mise à jour WordPress si elle propose ce même paquet. Ne supprimez pas les données du plug-in pour le mettre à jour.
4. Distinguez l’activation d’une migration de version ultérieure. Un échec d’activation, notamment avec PHP non 64 bits si `PHP_INT_SIZE < 8`, une base de données non prise en charge ou un échec d’installation de la table des tâches, désactive le plug-in et provoque l’arrêt avec `wp_die`. Lors de l’initialisation habituelle `plugins_loaded`, un échec de migration de cette table enregistre plutôt une erreur d’initialisation et laisse le plug-in inactif pour cette requête.
5. Rouvrez **dosya Backup** et vérifiez la planification enregistrée et les informations de connexion. Si **Connection to dosya lost** apparaît, reconnectez-vous au lieu de coller ou de copier la clé du site.
6. Lancez une sauvegarde manuelle de la base de données, puis examinez son badge final et son journal. Ce test vérifie l’accès à la table des tâches, la création d’archives et l’identifiant distant existant avec peu de données.

La désactivation supprime les hooks Action Scheduler planifiés et en attente. Gardez donc le plug-in actif si des sauvegardes automatiques sont attendues. La mise à jour ne vérifie pas qu’une ancienne sauvegarde permet une restauration. Gardez la copie faite avant la mise à jour.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Illustration de « Mettez à jour le plug-in WordPress dosya » : présentation du plug-in." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Illustration de « Mettez à jour le plug-in WordPress dosya » : présentation du plug-in. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le plug-in mis à jour se charge, conserve la configuration enregistrée voulue et termine une sauvegarde contrôlée. La migration n’enregistre la nouvelle version de sa base de données qu’après l’installation réussie de la table des tâches.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes](/integrations/wordpress-backups)
