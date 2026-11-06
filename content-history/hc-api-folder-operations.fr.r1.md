---
{
  "articleId": "hc-api-folder-operations",
  "locale": "fr",
  "revision": 1,
  "title": "Créer et déplacer des dossiers avec l’API REST",
  "summary": "Créez, renommez et déplacez les dossiers via leurs routes REST exactes, puis vérifiez le parent final en conservant les noms et en évitant les conflits d’arborescence.",
  "category": "developers",
  "articleSlug": "api-folder-operations",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/lib/entity-name.ts et apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts. En production : la séquence révisée de création, renommage et déplacement attend une vérification réelle.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "opérations API sur les dossiers",
    "processus de fichiers API REST",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e7793c2962170f754cfe3e2f1bd12ff301a8f51d988d728a62add1dbbe8b67"
}
---
dosya propose des routes distinctes pour créer, renommer et déplacer les dossiers. Un déplacement peut aussi appliquer le nom final de façon atomique, évitant un conflit intermédiaire à destination.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" alt="Quatre volets : créer le dossier source, le renommer, le déplacer et renommer en une opération atomique, puis retrouver le même ID sous son parent final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : créer le dossier source, le renommer, le déplacer et renommer en une opération atomique, puis retrouver le même ID sous son parent final. <a class="workflow-map-full" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Droits et noms

Utilisez un identifiant **Accès total** avec REST activé. La création exige le droit de rôle `create_folders`, le renommage et le déplacement `rename_folders`, la vérification par liste `access_files`. Une restriction à un espace de travail fonctionne ; un ancrage de dossier de clé API ne fonctionne pas via REST.

Un chemin de création peut atteindre 500 caractères sur plusieurs segments. Les noms de renommage et de déplacement sont limités à un segment de 100 caractères.

## Étapes

1. Créez un dossier source jetable avec `POST /api/folders`. Gardez l’ID du dossier final renvoyé et son `parent_id` d’origine.
2. Renommez-le via `PUT /api/folders/:id/rename` avec `{ "name":"Quarterly archive" }`, puis exigez `{ "ok":true,"name":"Quarterly archive" }`.
3. Choisissez un dossier de destination visible, hors de la sous-arborescence source, qui ne contient pas déjà de dossier portant le nom final.
4. Déplacez-le avec `PUT /api/folders/:id/move` et `{ "parent_id":"fld_destination","name":"Published archive" }`. Utilisez null pour la racine de l’espace de travail.
5. Vérifiez que la réponse de déplacement indique le `name` final, y compris le renommage atomique facultatif, plutôt que l’ancien nom source.
6. Listez les enfants directs de la destination. Vérifiez que l’ID du dossier y figure une seule fois et qu’il a disparu de la liste de l’ancien parent.

## Refus à traiter

Cibler le dossier lui-même renvoie `Cannot move a folder into itself`, et un de ses descendants `Cannot move a folder into its own subfolder`. dosya renvoie `Destination folder not found` si la cible est absente ou masquée, et `You don't have permission to move folders` si le rôle actuel n’autorise pas l’opération.

Un déplacement sans effet renvoie `Folder is already here`. Un conflit de nom à destination produit HTTP 409 avec `A folder with this name already exists in the target folder`. Les arborescences de sauvegarde verrouillées refusent le renommage et le déplacement. Ne choisissez pas automatiquement un autre nom sans accord explicite de l’appelant.

La validation du déplacement et du renommage modifie l’arborescence partagée et invalide les listes concernées. Une autre opération autorisée peut l’annuler, mais les clients peuvent voir le nouveau chemin immédiatement.

## Résultat attendu

L’ID du dossier reste le même. La réponse de déplacement indique son nom final et la liste de destination confirme le nouveau parent, sans doublon dans la source.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Référence « Créer et déplacer des dossiers avec l’API REST » : sélecteur de droits de clé API dosya montrant les accès accordés à une intégration." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Référence « Créer et déplacer des dossiers avec l’API REST » : sélecteur de droits de clé API dosya montrant les accès accordés à une intégration. <a href="/screenshots/api-key-permission-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
- [Portées des clés API](/developers/api-key-scopes)
