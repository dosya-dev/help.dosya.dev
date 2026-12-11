---
{
  "articleId": "hc-api-key-backup",
  "locale": "fr",
  "revision": 1,
  "title": "Créer une clé API de sauvegarde",
  "summary": "Créez une clé Sauvegarde pour les sauvegardes automatiques : elle lit, importe et ajoute de nouvelles versions, mais toute suppression, tout renommage, tout déplacement et tout partage lui sont refusés.",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Vérification locale le 11/12/2026 à partir de apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts, apps/api/src/lib/s3/operations/backup-scope.unit.test.ts et apps/api/migrations/0553_api_key_backup_scope.sql. En production : le droit Sauvegarde est actif ; les exemples n’ont pas été exécutés sur le service réel pour cette révision.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "clé API de sauvegarde",
    "droit Sauvegarde d’une clé API",
    "clé en ajout seul",
    "sauvegarde automatique",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "da9b6b7aae729cd49689af492af405bf4247387823aefb90b786c7f3462908fe"
}
---
Une clé **Sauvegarde** est prévue pour une tâche qui tourne sans surveillance : un `dosya sync` nocturne, une tâche de NAS ou votre propre script. Elle peut lire, importer et ajouter de nouvelles versions de fichiers, ce qui permet à la tâche d’envoyer les fichiers modifiés puis de contrôler son propre travail. Elle ne peut rien supprimer, mettre à la corbeille, renommer, déplacer, copier ni partager : un identifiant de tâche défaillant ou volé ne peut donc ni effacer ni divulguer ce qui est déjà stocké.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="Quatre volets du processus : choisir Sauvegarde dans le formulaire de clé, limiter la clé à l’espace de travail de sauvegarde, lancer une importation et une liste, puis confirmer qu’une suppression est refusée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment choisir Sauvegarde, limiter la clé, prouver que la tâche peut importer et lire, et prouver qu’elle ne peut pas supprimer. <a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Quand choisir Sauvegarde

La carte du formulaire de clé indique **Lire, importer et ajouter de nouvelles versions. Impossible de supprimer, renommer, déplacer ou partager.** Comparez-la aux choix voisins :

- **Importation uniquement** ajoute de nouveaux fichiers mais ne peut rien lister, et refuse une importation qui remplacerait un fichier actif. Une tâche qui l’utilise ne peut ni ignorer les fichiers déjà présents ni contrôler son résultat.
- **Sauvegarde** peut lister et télécharger, importer de nouveaux fichiers, réimporter un fichier modifié comme nouvelle version et créer des dossiers. Les routes de `dosya sync` et `dosya upload --skip-existing` fonctionnent avec elle.
- **Accès total** peut en plus supprimer, renommer, déplacer et partager. Réservez-la aux personnes et aux outils qui gèrent des fichiers, pas à une tâche de copie planifiée.

## Étapes

1. Ouvrez **Profil → Clés API**, sélectionnez **Créer une clé API** et donnez à la clé le nom de la tâche et de la machine qui l’exécute, par exemple `nas-nightly-backup`.
2. Sous **Que peut-elle faire ?**, choisissez **Sauvegarde**. Le formulaire présélectionne **Accès total** : vérifiez que la carte Sauvegarde est bien sélectionnée.
3. Ouvrez **Restrictions et expiration**. Limitez la clé à l’espace de travail où écrit la sauvegarde, n’autorisez que les protocoles utilisés par la tâche et ajoutez une liste d’IP autorisées si la machine a une adresse fixe.
4. Sélectionnez **Générer la clé**, copiez le secret pendant son affichage et rangez-le là où la tâche le lit, par exemple avec `dosya auth login` sur cette machine ou dans le gestionnaire de secrets de la tâche.
5. Effectuez une vraie importation avec la clé, puis listez le dossier de destination avec la même clé et vérifiez que le nouveau fichier apparaît avec la taille attendue.
6. Tentez une suppression sans conséquence, par exemple `DELETE /api/files/<test-file-id>` sur un fichier de test, et exigez le refus `This credential's scope is 'backup' and cannot perform DELETE …`. Supprimez ensuite le fichier de test avec votre propre compte.

## Ce que la clé peut faire ou non

Via REST, une clé Sauvegarde peut appeler toutes les routes de lecture, toutes les routes `/api/upload/*`, `POST /api/folders` et les routes de synchronisation `/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` et `/api/sync/chunks/*`. Via WebDAV et S3, elle peut lire et écrire des objets ; une écriture sur un chemin existant devient une nouvelle version. SFTP suit les règles de REST.

Lui sont refusés : la suppression et la mise à la corbeille, le vidage de la corbeille, la restauration d’une ancienne version à la place de la version actuelle, le renommage, le déplacement et la copie (y compris MOVE et COPY en WebDAV et CopyObject en S3), le verrouillage ou le masquage de fichiers, les liens de partage, les membres, les rôles, les invitations, les paramètres de l’espace de travail, la facturation et la gestion des clés API. Une route ajoutée plus tard par dosya est traitée comme une opération **Accès total** tant qu’elle n’est pas classée : une nouvelle fonction n’élargit donc jamais en silence une clé Sauvegarde.

## Historique des versions

Chaque réimportation d’un fichier modifié conserve les octets précédents dans l’historique des versions du fichier. Chaque espace de travail garde un nombre limité de versions par fichier : une tâche qui réimporte souvent le même fichier finit par en faire disparaître la version la plus ancienne. Une clé Sauvegarde ne peut pas restaurer de version ; restaurez-la avec votre propre compte depuis l’historique du fichier.

## Résultat attendu

La tâche importe et liste avec la nouvelle clé, la suppression volontaire est refusée avec le message de portée, et rien dans l’espace de travail ne peut être retiré ni partagé avec cet identifiant.

## Dépannage

**`This credential's scope is 'backup' and cannot perform …`.** La tâche a tenté une opération dont une sauvegarde n’a pas besoin, par exemple retirer des fichiers supprimés en local. Utilisez un mode de synchronisation qui ne supprime jamais rien sur dosya, comme `push-safe`, ou confiez cette étape à une personne disposant d’une clé **Accès total**.

**Une importation de même nom a créé une nouvelle version au lieu d’un nouveau fichier.** C’est le comportement de Sauvegarde. Utilisez une clé **Importation uniquement** si chaque importation doit créer un fichier distinct.

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Choisir les droits des clés](/developers/api-key-scopes)
- [Sauvegarder un dossier avec le CLI dosya](/developers/cli-backup-folder)
