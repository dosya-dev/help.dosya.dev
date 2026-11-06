---
{
  "articleId": "hc-wordpress-connect-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Connectez un site WordPress à un espace de travail dosya",
  "summary": "Autorisez un site WordPress pour un espace de travail dosya. Comprenez sa clé limitée et vérifiez son dossier, sa durée de conservation et sa protection.",
  "category": "integrations",
  "articleSlug": "wordpress-connect-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php et apps/wordpress/readme.txt. Le comportement en production du guide « Connectez un site WordPress à un espace de travail dosya » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "wordpress connexion espace de travail",
    "opérations de sauvegarde WordPress",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b47995de6f0d65efb97c5758448b8f0000c6dc354f5f760702e0d2edb22786ba"
}
---
La connexion accorde à une installation WordPress une clé `wp_site` dédiée, limitée à un nouveau dossier de site. Elle ne donne pas au module un accès général à l’espace de travail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" alt="Quatre volets : Connect to dosya, choix parmi tous les espaces de travail d’appartenance avec droits vérifiés via Allow, autorisation limitée au dossier, puis vérification des informations de connexion." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets présentent Connect to dosya, le choix parmi tous les espaces de travail d’appartenance avec vérification des droits via Autoriser, l’autorisation limitée au dossier et la vérification des informations de connexion. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Vérifiez que vous utilisez WordPress 6.0 ou plus récent, PHP 7.4 ou plus récent en 64 bits et une connexion MySQL ou MariaDB. Connectez-vous au compte dosya membre de l’espace de travail cible.
2. Dans wp-admin, ouvrez **dosya Backup → dosya** et cliquez sur **Connect to dosya**. La demande d’autorisation du navigateur expire après 15 minutes côté WordPress.
3. Sous **Enregistrer les sauvegardes dans l’espace de travail**, choisissez l’espace de travail voulu. Le sélecteur répertorie tous les espaces de travail dont vous êtes membre. Il choisit l’espace actif s’il est présent, sinon la première ligne. Il ne filtre pas les espaces selon les droits de sauvegarde.
4. Lisez l’autorisation et cliquez une fois sur **Autoriser**. L’accord exige séparément `create_folders` et `upload_files`. Un rôle insuffisant renvoie **You don't have permission to back up a site into this workspace** et ne crée aucune connexion. La clé acceptée est limitée au nouveau dossier du site sous `WordPress Backups`.
5. Revenez à wp-admin dans le délai d’échange à usage unique. Le code d’autorisation est valable 5 minutes et ne se réutilise pas. Une tentative expirée affiche **This connect link expired or was already used. Start again.**
6. Vérifiez **Connected to dosya** et notez **Folder**, **Retention** et **Protection**. Lancez ensuite une sauvegarde manuelle et attendez l’indication d’une copie hors du serveur.

Le site envoie à dosya son adresse, son nom et les données sauvegardées. Si PHP sodium est indisponible, le module avertit que la clé du site est conservée sans chiffrement dans la base WordPress.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vue d’ensemble du module WordPress dosya, pour connecter un site à un espace de travail dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble du module WordPress dosya, pour connecter un site à un espace de travail dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Le site possède son identifiant limité et un dossier unique sous `WordPress Backups`. L’onglet dosya indique le compte et l’espace de travail. Les connexions actuelles démarrent avec 7 jours de conservation et 24 heures de protection. Les valeurs affichées font foi, même si le forfait annonce des plafonds supérieurs.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
