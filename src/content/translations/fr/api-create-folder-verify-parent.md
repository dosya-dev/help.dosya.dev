---
{
  "articleId": "hc-api-create-folder-verify-parent",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un dossier via l’API et vérifier son parent",
  "summary": "Créez un dossier via l’API REST, interprétez correctement les segments de chemin réutilisés et vérifiez que l’élément enfant renvoyé se trouve sous le dossier parent prévu.",
  "category": "developers",
  "articleSlug": "api-create-folder-verify-parent",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 par rapport à apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts et apps/api/src/pages/api/folders/index.create-gated.unit.test.ts. Statut de production : le parcours réécrit de vérification du parent n’a pas encore été contrôlé en conditions réelles.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "api créer dossier vérifier parent",
    "protections des mutations de l’API REST",
    "Aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebf9363cdb9bcaa1678d0fef6fcaee6f529478530841433f04c82f9c2b890b32"
}
---
La création d’un dossier accepte soit un nom, soit un chemin imbriqué. La réponse distingue l’élément feuille qui existe désormais des segments de chemin effectivement insérés par cette requête.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" alt="Quatre panneaux : choix d’un identifiant parent, envoi d’un nom de dossier unique, lecture du dossier final et de created_count (réponse 201), puis vérification de cet identifiant parmi les enfants directs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux montrent la sélection d’un identifiant parent, l’envoi du nom unique d’un dossier, la lecture du dossier final et de created_count dans la réponse 201, puis la mise en correspondance de cet identifiant dans la réponse des enfants directs. <a class="workflow-map-full" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Conditions d’accès

Utilisez une clé **Accès total** autorisant **API REST** pour créer puis lire avec le même identifiant. **Importation uniquement** permet la création, mais pas le GET de vérification. Une clé peut être limitée à l’espace de travail cible ; l’ajout d’un ancrage de dossier désactive REST.

Le rôle de membre nécessite `create_folders` pour la mutation et `access_files` pour la liste des dossiers enfants.

## Étapes

1. Choisissez un dossier parent visible et copiez son identifiant `fld_…`, ou prévoyez d’omettre `parent_id` lors de la création à la racine de l’espace de travail.
2. Choisissez un nom de test unique composé d’un seul segment, de 100 caractères maximum, afin que la valeur attendue de `created_count` soit sans ambiguïté.
3. Envoyez `POST /api/folders` avec `{ "workspace_id":"wks_…", "parent_id":"fld_…", "name":"API verification" }`.
4. Exigez HTTP 201 et consignez `folder.id`, `folder.parent_id`, `created_count` ainsi que le tableau `created_folders` de la réponse.
5. Appelez `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…` ; n’omettez `parent_id` que lorsque le parent choisi est la racine de l’espace de travail.
6. Trouvez exactement un dossier renvoyé dont l’identifiant est égal à `folder.id`, puis comparez son nom et son parent avant de conserver ou de mettre à la corbeille le dossier de test.

## Comportement des chemins

La route de création utilise `/` et `\` comme séparateurs, ce qui permet à `Reports/2026/October` de créer plusieurs niveaux en une seule requête. Le chemin complet est limité à 500 caractères et chaque segment à 100. Les segments existants sont réutilisés : une nouvelle tentative réussie peut renvoyer `created_count:0`, et un chemin mixte peut signaler moins de dossiers créés que de segments.

Le corps 201 contient l’élément feuille sous la forme `folder:{id,name,parent_id,workspace_id}`. `created_folders` contient uniquement les lignes insérées par cette requête. La création modifie immédiatement l’arborescence de l’espace de travail ; la suppression ultérieure du test reste distincte.

## Résultat attendu

L’identifiant de l’élément feuille renvoyé par la création apparaît comme enfant direct du parent demandé. Un test unique composé d’un seul segment renvoie `created_count:1` et une entrée dans `created_folders`.

## Résolution des problèmes

`workspace_id is required` ou `Folder name is required` indique que le corps est incomplet. Les échecs liés à l’appartenance ou au rôle renvoient `Not a member of this workspace` ou `You don't have permission to create folders`. Une destination manquante ou verrouillée renvoie `Parent folder not found` ou une réponse structurée `folder_locked`. Un accès concurrent peut produire 409 `A folder named "<part>" already exists here` ; listez le parent avant de décider de réessayer.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour « Créer un dossier via l’API et vérifier son parent » : page d’aperçu de l’API REST de dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Créer un dossier via l’API et vérifier son parent » : page de présentation de l’API REST de dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Utiliser les opérations sur les dossiers](/developers/api-folder-operations)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
