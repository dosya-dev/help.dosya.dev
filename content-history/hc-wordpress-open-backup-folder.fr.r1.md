---
{
  "articleId": "hc-wordpress-open-backup-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrez le dossier de sauvegarde d’un site WordPress",
  "summary": "Ouvrez le dossier dosya du site connecté voulu, vérifiez son chemin généré et ses fichiers de sauvegarde, puis résolvez en sécurité l’absence de commande d’ouverture.",
  "category": "integrations",
  "articleSlug": "wordpress-open-backup-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14. Aucun dossier ni sauvegarde en production modifié. Affirmations vérifiées dans apps/web/src/pages/integrations/wordpress.tsx, apps/web/src/pages/integrations/wordpress.test.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/lib/wp/names.ts, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php et apps/wordpress/src/Wp/Admin/templates/partials/connect-card.php. Les images sont des schémas de tâches et des illustrations de présentation, pas des données de stockage en direct.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "ouvrir le dossier de sauvegarde WordPress",
    "opérations de sauvegarde WordPress",
    "dossier de sauvegarde WordPress",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f9625c1221b8312e624346babc19f130289b72d54c00df90562a00d8b5a8b4a"
}
---
Chaque connexion WordPress autorisée reçoit son propre dossier sous `WordPress Backups`. Ouvrez-le depuis la ligne du site connecté pour éviter qu’un nom de site similaire vous mène aux mauvaises sauvegardes.

<figure class="help-screenshot"><a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp" alt="Ouverture du dossier depuis une ligne de site WordPress vérifiée jusqu’au répertoire de sauvegarde du site dans Fichiers de dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez d’abord le nom du site et son hôte. **Ouvrir le dossier** mène ensuite directement au dossier racine enregistré pour cette connexion. <a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Utilisez le compte dosya qui a initialement autorisé le site et ouvrez **Intégrations → WordPress**.
2. Sous **Vos sites WordPress**, vérifiez à la fois le nom du site en gras et l’hôte en plus petit. Vous évitez ainsi de confondre production, préproduction et installations clonées.
3. Sélectionnez **Ouvrir le dossier** sur cette ligne. La commande n’apparaît que si l’enregistrement du site connecté possède un `root_folder_id`. Elle ouvre **Fichiers** de dosya avec ce dossier sélectionné.
4. Vérifiez le fil d’Ariane et le nom du dossier. La connexion crée `WordPress Backups/<site name> (<host>)`. Si le nom existe déjà, elle ajoute `(2)`, `(3)` ou le prochain suffixe libre, sans réutiliser le répertoire d’un autre site.
5. Examinez les fichiers ordinaires à cet emplacement. Comparez les horodatages et les tailles des sauvegardes à ceux affichés dans l’onglet **Backups** de WordPress avant de télécharger ou de restaurer un ensemble.
6. Pour atteindre la même destination depuis wp-admin, ouvrez **dosya Backup → dosya** et choisissez **Open in dosya ↗**. L’information **Folder** doit correspondre à la destination de l’application web.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Présentation de l’intégration WordPress donnant accès à l’action d’ouverture du dossier du site connecté." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Partez de la présentation de l’intégration WordPress et utilisez la destination de la ligne. Évitez une recherche par titre de site, qui peut être identique à un autre. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

**Fichiers** de dosya ouvre la racine attribuée au site WordPress choisi. Le chemin visible correspond à la connexion examinée. Ouvrir le dossier seul est une action de lecture : elle ne lance aucune sauvegarde, ne restaure pas WordPress et ne change pas la conservation.

## Si Ouvrir le dossier manque ou mène au mauvais endroit

- L’absence de **Ouvrir le dossier** signifie que la liste n’a reçu aucun identifiant de dossier racine. Actualisez la page, puis cherchez **The site's folder in dosya no longer exists. Connect the site again.** dans **dosya Backup → dosya** de wp-admin.
- Si vous êtes connecté avec le compte d’un autre membre de l’espace de travail, le site peut ne pas apparaître. Cette page liste les sites du compte dosya qui les a connectés.
- Si le dossier a été supprimé, la reconnexion crée une nouvelle clé restreinte et un nouveau répertoire au nom unique. Elle ne peut pas reconstituer les fichiers supprimés.
- Si l’hôte ou le nom du site est inattendu, arrêtez-vous avant tout téléchargement ou restauration et résolvez un éventuel avertissement de clone dans le tableau des sites connectés.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
