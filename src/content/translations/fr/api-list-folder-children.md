---
{
  "articleId": "hc-api-list-folder-children",
  "locale": "fr",
  "revision": 1,
  "title": "Lister les dossiers enfants directs avec l’API REST",
  "summary": "Listez uniquement les dossiers enfants directs d’un parent, interprétez chaque ligne et utilisez le point de terminaison distinct des fichiers si vous en avez aussi besoin.",
  "category": "developers",
  "articleSlug": "api-list-folder-children",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 avec apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts, apps/api/src/lib/repo/types.ts et apps/api/src/pages/api/folders/hidden-gate.routes.unit.test.ts. Production : les résultats réels des enfants directs restent à revérifier après cette modification.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API lister les dossiers enfants",
    "processus de lecture de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8cd12fb74f2196fc76a17287a4593b159205b7de9ffdbeabde5c9675ea3921cb"
}
---
Ce point de terminaison ne renvoie que des dossiers. Chargez ainsi un niveau d’arborescence à la demande. Si vous avez aussi besoin des fichiers, utilisez leur point de terminaison de liste.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" alt="Quatre panneaux : choisir un dossier parent, demander ses enfants directs, utiliser has_children pour développer l’arborescence, puis passer à GET files pour obtenir les fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : choisir un dossier parent, demander ses enfants directs, utiliser has_children pour développer l’arborescence, puis passer à GET files pour obtenir les lignes de fichiers. <a class="workflow-map-full" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Contrat du point de terminaison

Appelez `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`. Omettre `parent_id` demande les dossiers racines. La réponse `{ok:true,folders:[…]}` contient uniquement les enfants directs, sans pagination.

Chaque ligne fournit `id`, `name`, `parent_id`, `file_count` et `has_children`. Les colonnes internes d’état masqué sont retirées avant la sérialisation.

## Étapes

1. Utilisez une clé **Read only** ou **Accès total** autorisant REST, sans ancrage de dossier, et associée à un rôle disposant de `access_files`.
2. Choisissez un identifiant parent connu dans une réponse de dossiers fiable, ou omettez volontairement le paramètre pour la racine de l’espace de travail.
3. Envoyez la requête des enfants avec `workspace_id` et, si nécessaire, `parent_id`, puis exigez HTTP 200 et `ok:true`.
4. Vérifiez que chaque ligne renvoyée porte le `parent_id` demandé. Utilisez `has_children` pour décider si l’interface doit proposer de développer l’arborescence.
5. Traitez `file_count` comme une métadonnée du dossier. N’attendez ni objets fichier ni champ de continuation dans cette réponse.
6. Pour obtenir les fichiers, appelez `GET /api/files?workspace_id=wks_…&folder_id=fld_…` et rapprochez les données distinctes relatives à `folders`, à `files` et à la pagination.

## Accès et confidentialité

L’absence de `workspace_id` renvoie `workspace_id is required`. Sans appartenance, la réponse est `Not a member`. Un parent masqué pour ce demandeur renvoie 404 `Folder not found`. Un parent hors de la sous-arborescence autorisée au membre humain renvoie `This folder is outside the folder you're confined to`.

Pour un membre humain restreint à un dossier, omettre `parent_id` place la racine de la liste à son ancrage. C’est différent d’un ancrage de dossier de clé API : un identifiant ordinaire ainsi limité est refusé sur REST et doit utiliser WebDAV ou S3.

Ce point de terminaison ne liste pas les descendants récursivement. Rappelez-le pour un identifiant renvoyé dont `has_children` s’évalue à vrai.

## Résultat attendu

Le corps contient uniquement les dossiers visibles juste sous le parent choisi. La récupération des fichiers, leur pagination et l’exploration des niveaux suivants exigent des requêtes explicites distinctes.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour les dossiers enfants directs : présentation de l’API REST dosya avec les liens pour obtenir une clé API et ouvrir la documentation SDK." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation de l’API REST fournit les accès aux identifiants et aux SDK à utiliser avant de demander les dossiers enfants directs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Lister les fichiers avec l’API](/developers/api-list-files)
- [Traiter les erreurs de l’API](/developers/api-errors-pagination)
