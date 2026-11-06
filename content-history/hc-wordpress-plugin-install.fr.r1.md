---
{
  "articleId": "hc-wordpress-plugin-install",
  "locale": "fr",
  "revision": 1,
  "title": "Installez le module de sauvegarde WordPress dosya",
  "summary": "Installez dosya Backup depuis son ZIP officiel, vérifiez la planification par défaut, connectez votre espace de travail et contrôlez la première sauvegarde cloud avant de vous y fier.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 2026-10-14. Aucun compte de production ni installation de client natif utilisé. Informations produit contrôlées dans src/lib/wordpress-integration.ts, src/pages/integration/wordpress.astro, apps/wordpress/dosya-backup.php, apps/wordpress/bin/build, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Scheduler.php, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/SiteKeyStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/templates/partials/status-card.php, apps/wordpress/src/Wp/Admin/AdminPage.php, apps/wordpress/assets/js/backups.js, apps/api/src/lib/wp/connect.ts, apps/api/src/lib/wp/site-auth.ts, apps/api/src/lib/plans.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/wordpress/tests/unit/Wp/ConnectorPkceTest.php, apps/wordpress/tests/unit/Wp/SettingsSchemaTest.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Wp/Admin/Connect.php, apps/api/src/pages/api/wp/connect/exchange.ts et apps/wordpress/src/Wp/Admin/ViewModel/RunningCard.php. Procédure du client externe vérifiée dans https://wordpress.org/documentation/article/manage-plugins/ et https://developer.wordpress.org/plugins/cron/. Les schémas clairs/sombres montrent les contrôles et résultats documentés, sans capture d’interface. Contrôle ciblé des sources le 2026-10-23 : apps/wordpress/src/Wp/SiteKeyStore.php::seal renvoie une valeur plain: si sodium_crypto_secretbox est indisponible. apps/wordpress/src/Wp/Admin/templates/dosya.php affiche l’avertissement de clé non chiffrée. Le texte sur le stockage de la clé conserve désormais cette condition. Date de revue complète d’origine conservée.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "installer module sauvegarde cloud WordPress",
    "archive de sauvegarde dosya-backup.zip",
    "versions WordPress 6.0 PHP 7.4",
    "connexion Connect to dosya",
    "sauvegarde WordPress vérifiée",
    "planification sauvegarde WordPress"
  ],
  "sourceRevision": 6,
  "sourceHash": "973039d6af2e1191bb13731a39f0e33ea7b83b7e726e9428af8c17f5c97582d8"
}
---
Installez **dosya Backup 0.3.0** avec son ZIP officiel dans WordPress. Connectez ensuite le site à dosya pour conserver des copies hors du serveur. Installation, autorisation et première sauvegarde sont des contrôles distincts. Les sauvegardes locales ne nécessitent pas de compte dosya. L’importation cloud exige la connexion du site.

## Vérifiez le site et téléchargez le module

Le module exige **WordPress 6.0+**, **PHP 7.4+**, **PHP 64 bits** et une **connexion MySQL ou MariaDB via mysqli**. Utilisez un administrateur WordPress autorisé à installer et activer des modules. En multisite, gérez-le depuis l’administration réseau : sa page dosya exige `manage_network_options`, contre `manage_options` sur un site unique. Si le service d’hébergement interdit l’importation de modules, il doit l’activer avant cette procédure par ZIP.

Téléchargez [dosya-backup.zip](https://dosya.dev/downloads/wordpress/dosya-backup.zip). Utilisez ce paquet officiel de sauvegarde à installer manuellement, pas un résultat de recherche au nom similaire. Gardez le ZIP compressé pour l’importer dans WordPress. Son dossier racine `dosya-backup` contient `dosya-backup.php` et le planificateur de tâches intégré.

Une première activation programme une sauvegarde **quotidienne à 03:00**, dans le fuseau horaire WordPress du site. Vérifiez vite **Schedule** si vous voulez uniquement des lancements manuels. Par défaut : **3 sauvegardes locales**, volumes de **64 Mio**, copie de sécurité avant restauration et e-mails d’échec activés, e-mails de réussite désactivés. La conservation locale va de **1 à 30** sauvegardes et les volumes de **16 à 256 Mio**. Ces paramètres sont distincts de la conservation cloud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" alt="Sauvegarde WordPress : importez et activez dosya-backup.zip, vérifiez Schedule, connectez dosya et contrôlez la première copie cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’activation lance la planification par défaut. La carte Connected to dosya et la sauvegarde dosya · verified se vérifient séparément. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Installez et activez le module

1. Dans wp-admin de WordPress, ouvrez **Plugins → Add New Plugin** (**Add New** dans certaines versions), puis **Upload Plugin**.
2. Choisissez `dosya-backup.zip` à importer, cliquez sur **Install Now**, attendez la fin et choisissez **Activate Plugin**. En multisite, utilisez la commande d’activation réseau correspondante.
3. Ouvrez le menu **dosya Backup**. Pour connecter le site avant toute sauvegarde, vérifiez d’abord **Schedule** et désactivez les sauvegardes automatiques jusqu’à la fin de la configuration. Sinon, une sauvegarde uniquement locale peut précéder la connexion.
4. Vérifiez la version dans la liste des modules. Si l’activation échoue, corrigez la condition précise en cause au lieu de réinstaller le même ZIP.

Deux erreurs d’activation du module de sauvegarde sont **dosya Backup needs 64-bit PHP.** et **dosya Backup needs a MySQL or MariaDB database connection.** Elles désactivent le module, qui reste inutilisable. Demandez à l’hébergeur de corriger l’architecture PHP ou la connexion à la base de données. Remplacez un ZIP incomplet ou corrompu, ou un planificateur défaillant, par le paquet officiel neuf.

## Connectez le site au stockage cloud

1. Dans **dosya Backup → dosya**, cliquez sur **Connect to dosya**. Connectez-vous sur la page dosya et vérifiez le nom, l’URL du site et l’espace de travail.
2. Choisissez un espace de travail où votre appartenance autorise **Créer des dossiers** et **Importer**. Un membre limité à un dossier ne peut créer le dossier de sauvegarde du site à la racine. Une adresse de site locale ou privée n’est pas valide pour la connexion cloud.
3. Autorisez le site et revenez à wp-admin. Un code à usage unique protégé par le défi PKCE du site est utilisé. Aucune clé API de compte n’est à coller dans WordPress. Avec PHP sodium, le site chiffre son identifiant dédié avec ses clés de sécurité. Sans sodium, le module le stocke sans chiffrement et vous avertit.
4. Vérifiez **Connected to dosya**, le compte, l’espace de travail et **Folder** sur la carte. **Open in dosya ↗** ouvre cette destination.

WordPress garde la connexion en attente **15 minutes**. Après approbation, le code d’échange est valable **5 minutes** et ne sert qu’une fois. En cas d’interruption, relancez Connect to dosya sans renvoyer l’ancien rappel. dosya reçoit l’adresse et le nom du site ainsi que vos sauvegardes. Elles peuvent inclure la base de données et les fichiers du site. Réglez les exclusions ou le chiffrement avant de stocker des données que vous ne souhaitez pas importer.

Chaque site reçoit un identifiant sans droit de suppression, limité à son dossier de sauvegarde. Il ne donne pas d’accès REST, WebDAV ou S3 ordinaire à tout le compte depuis WordPress. Les sauvegardes sous **WordPress Backups** dans l’espace autorisé consomment du stockage dosya. Le forfait effectif plafonne connexions, conservation et protection cloud comme suit. La carte affiche les valeurs configurées.

| Forfait | Sites connectés | Conservation maximale | Durée maximale du verrou après importation |
| --- | ---: | ---: | ---: |
| Gratuit | 1 | 7 jours | 24 heures |
| Starter | 3 | 30 jours | 72 heures |
| Plus | 10 | 90 jours | 168 heures |
| Pro | 25 | 180 jours | 336 heures |
| Business | Illimité | 365 jours | 720 heures |

Les verrous cloud empêchent l’écrasement et la suppression jusqu’à expiration, même depuis votre compte. N’importez pas de test confidentiel si vous voulez l’effacer aussitôt. **Your dosya plan does not allow another connected site.** exige de libérer une place de connexion ou de changer de forfait avant de réessayer.

## Vérifiez une première sauvegarde

Dans **Backups**, choisissez **Back up now**, puis **Database and files** pour contrôler tout le site, et cliquez sur **Start backup**. Gardez la page ouverte pour suivre la progression. Action Scheduler gère le travail en arrière-plan. La page admin ouverte peut aussi le faire avancer si l’exécution en arrière-plan ou en boucle locale est indisponible. Une tâche en attente ne prouve aucun transfert vers dosya.

Attendez une ligne correspondant à une sauvegarde terminée et vérifiez **Stored**. **dosya · verified** signifie que dosya a confirmé tous les volumes. **dosya · not verified** signifie que l’importation a eu lieu, mais attend leur confirmation. Une sauvegarde locale reste sur votre serveur. Si l’importation a échoué ou le stockage est plein, ce n’est pas une copie hors serveur. Ouvrez la destination via Open in dosya et gardez une copie téléchargée pour un test indépendant de restauration avant de vous y fier.

Dans **Schedule**, choisissez arrêt, quotidien ou hebdomadaire et vérifiez la prochaine exécution. Le planificateur WordPress dépend de l’hôte/cron : 03:00 est l’heure cible, pas une garantie de fin. Vérifiez les exclusions, la conservation locale et la réception des e-mails d’échec. Un créneau est sauté si une autre tâche tourne. La restauration est une opération distincte et destructive qui peut écraser la base et les fichiers actuels. N’utilisez pas Restore pour vérifier l’installation.

## Résolvez un problème de configuration

| Message ou état | Solution |
| --- | --- |
| **This connect link expired or was already used. Start again.** | Relancez la connexion depuis wp-admin et revenez vite après approbation. |
| **This connect link does not match the request this site started. Start again.** | Utilisez la même demande de site/navigateur. Abandonnez l’ancien rappel. |
| **Could not reach dosya to finish connecting. Please try again.** | Vérifiez le HTTPS sortant de l’hôte, puis recommencez. |
| **Connection to dosya lost** après modification des clés de sécurité du site | Cliquez sur Connect again. Les nouveaux sels ne permettent pas de déchiffrer l’ancien identifiant. Les sauvegardes cloud restent intactes. |
| **The site's folder in dosya no longer exists. Connect the site again.** | Cherchez qui a retiré le dossier, puis reconnectez le site. |
| **Session expired** lors d’une action admin | Rechargez wp-admin ou reconnectez-vous pour renouveler la session et le nonce d’action. |
| Tâche bloquée ou importation impossible | Lisez **Log**, vérifiez le disque local, le planificateur/cron et le réseau, puis la ligne de sauvegarde réelle avant de relancer. |

## Mettez à jour, désactivez et retirez le module

Pour une mise à jour ZIP manuelle, gardez d’abord une sauvegarde fonctionnelle. Importez le ZIP officiel neuf depuis Plugins et confirmez le remplacement dans WordPress. Le code met à jour ses tables de tâches par version, sans perdre paramètres ni connexion. Une ancienne installation sans paramètres enregistrés n’adopte pas la planification quotidienne des installations neuves par cette seule mise à jour.

La désactivation retire les sauvegardes planifiées et les étapes en attente. Paramètres, données de tâches et connexion sont conservés. La réactivation relance la planification enregistrée. **Disconnect** révoque la connexion distante si elle est joignable, puis oublie l’identifiant local. Une importation ouverte est arrêtée si possible. La confirmation dit **Backups already stored in dosya are kept.** Si dosya était injoignable pour la révocation, vérifiez aussi le site connecté dans dosya.

Supprimer le code du module ne nettoie pas automatiquement les paramètres, les tables de tâches ou les sauvegardes : aucun nettoyage de désinstallation spécifique n’est prévu. Séparez retrait et suppression des données. Déconnectez d’abord, gardez des copies de récupération, puis gérez explicitement les sauvegardes locales/cloud et leurs verrous. L’activation du module ne protège pas les copies locales de la perte du serveur.

## Résultat attendu

WordPress indique dosya Backup actif. La planification correspond à votre intention et la première copie cloud est vérifiée dans l’espace de travail choisi. L’installation seule ne constitue pas une sauvegarde vérifiée.

## Guides associés

- [Connectez un site WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
