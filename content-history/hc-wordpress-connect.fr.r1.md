---
{
  "articleId": "hc-wordpress-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connectez un site WordPress",
  "summary": "Connectez dosya Backup depuis wp-admin, choisissez un espace de travail autorisé, approuvez le site et vérifiez sa clé de sauvegarde limitée, son dossier et son état.",
  "category": "integrations",
  "articleSlug": "wordpress-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 2026-10-14. Aucun site de production n’a été connecté. Informations contrôlées dans apps/wordpress/README.md, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/Connect.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/lib/plans.ts, apps/api/src/pages/api/wp/connect/authorize.ts et apps/web/src/pages/connect/wordpress.test.tsx. Les schémas de processus décrivent les contrôles et résultats vérifiés, sans capture de production.",
  "related": [
    "hc-cloud-import-connect",
    "hc-contact-support"
  ],
  "keywords": [
    "sauvegarde WordPress",
    "connecter WordPress",
    "intégration WordPress",
    "importation de fichier"
  ],
  "sourceRevision": 7,
  "sourceHash": "c0ec17ca9752810ab1a19dba869e4ed76a3b5d2fa929e85f9d12b00974169ce8"
}
---
Connectez le module dosya Backup depuis WordPress, choisissez où conserver ses copies de sauvegarde hors du serveur et autorisez un identifiant dédié à ce site. La connexion ne demande jamais votre mot de passe d’administration WordPress.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" alt="Connexion WordPress : de l’onglet dosya à l’approbation de l’espace de travail, puis à l’état Connected to dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Partez de l’écran de sauvegarde dosya Backup du site. Autorisez l’hôte et l’espace de travail affichés dans le navigateur, puis revenez à la carte de connexion. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant la connexion

- Le module exige WordPress 6.0 ou plus récent, PHP 7.4 ou plus récent en 64 bits et MySQL ou MariaDB via `mysqli`. L’extension ZIP de PHP n’est pas requise.
- Sur un site unique, connectez-vous avec un rôle doté de `manage_options`. En multisite, utilisez un administrateur réseau doté de `manage_network_options`.
- Le compte dosya qui approuve doit être membre sans restriction de dossier de l’espace de travail choisi, avec `create_folders` et `upload_files`. Un membre limité à un dossier ne peut créer celui du site à la racine.
- Les forfaits plafonnent les sites connectés, la conservation et la protection : Gratuit 1 site / 7 jours / 24 heures, Starter 3 / 30 / 72, Plus 10 / 90 / 168, Pro 25 / 180 / 336, Business illimité / 365 / 720. Ce sont des limites, pas des paramètres attribués automatiquement. Les nouvelles connexions démarrent avec 7 jours de conservation et 24 heures de protection, dans les limites du forfait effectif. Lisez **Retention** et **Protection** sur la carte du site pour connaître ses valeurs réelles.

## Étapes

1. Dans wp-admin, ouvrez **dosya Backup**, l’onglet **dosya**, puis **Connect to dosya**.
2. Si dosya demande une connexion, effectuez-la dans ce navigateur. Ne réutilisez pas une URL de connexion enregistrée : WordPress garde la demande 15 minutes, mais le code d’autorisation à usage unique est valable 5 minutes.
3. Sur **Connecter _host_ à dosya**, comparez le nom du site et l’hôte à l’installation WordPress de départ.
4. Sous **Enregistrer les sauvegardes dans l’espace de travail**, choisissez l’espace de travail voulu. La page affiche le nombre de sites du forfait, les jours de conservation et les heures d’immutabilité.
5. Cliquez sur **Autoriser**. dosya crée `WordPress Backups/<site name> (<host>)`. Si ce nom existe, il utilise `(2)`, `(3)` ou un autre suffixe disponible.
6. Une fois dans wp-admin, cherchez **Connected to dosya**. Vérifiez le compte, l’espace de travail, **Folder**, **Retention** et **Protection** avant de lancer une sauvegarde.

La clé du site peut écrire dans son dossier de sauvegarde et enregistrer ses sauvegardes. Elle ne peut parcourir le reste de l’espace de travail, écraser une sauvegarde ni supprimer une copie protégée.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page Zapier de dosya illustrant la différence avec WordPress : WordPress crée sa clé via Allow, sans coller une clé API." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>D’autres intégrations peuvent proposer une clé API. WordPress utilise l’autorisation dédiée **Connect to dosya** : ne lui donnez pas une clé manuelle à portée complète. <a href="/screenshots/zapier-setup-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La carte wp-admin affiche **Connected to dosya**, identifie l’espace de travail et le dossier du site et propose **Open in dosya ↗** ainsi que **Disconnect**. Une première sauvegarde peut rester sur le serveur, avec une seconde copie importée dans ce dossier.

## En cas d’échec de connexion

- **La limite de sites connectés de votre forfait est atteinte.** Déconnectez un site inutilisé ou choisissez un forfait autorisant plus de sites.
- **You don't have permission to back up a site into this workspace.** Demandez à un administrateur les droits de création de dossiers et d’importation, ou choisissez un espace de travail où vous les avez.
- **This connect link expired or was already used. Start again.** Revenez à l’onglet **dosya** du module et lancez une nouvelle demande.
- **This connect link does not match the request this site started. Start again.** Utilisez la même session wp-admin et son onglet le plus récent : l’état appartient à une demande.
- **The site's folder in dosya no longer exists. Connect the site again.** Une nouvelle approbation crée un dossier de site et une clé limitée. Elle ne restaure pas le dossier supprimé.
- **Connecting was cancelled. Nothing was changed.** Recommencez seulement lorsque vous êtes prêt à autoriser le site et l’espace de travail indiqués.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Contactez l’assistance](/troubleshooting/contact-support)
