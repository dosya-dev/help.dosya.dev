---
{
  "articleId": "hc-api-list-files",
  "locale": "fr",
  "revision": 2,
  "title": "Lister les dossiers et fichiers avec l’API REST",
  "summary": "Appelez GET /api/files avec une clé de lecture, parcourez un espace de travail ou dossier par pages et interprétez les refus d’accès, verrouillages, masquages et limites de portée.",
  "category": "developers",
  "articleSlug": "api-list-files",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Code source examiné le 14/10/2026. Paramètres de requête, bornes de pagination, champs de réponse, tri, contrôles d’espace de travail et de dossier, masquage et verrouillage des dossiers, permissions de rôle et restrictions REST vérifiés dans apps/api/src/pages/api/files/index.ts ; apps/api/src/lib/listing/folder-listing-core.ts ; apps/api/src/lib/paging.ts ; apps/api/src/lib/list-sort.ts ; apps/api/src/lib/access/rest-scope.ts ; apps/api/src/lib/access/rest-scope.unit.test.ts ; apps/api/src/pages/api/files/index.homes.unit.test.ts ; apps/api/src/pages/api/files/index.hidden-parent.unit.test.ts ; et apps/api/src/pages/api/files/index.folder-lock-ancestor.unit.test.ts. Preuves issues du dépôt local uniquement, sans requête en production. Exemple corrigé le 22/10/2026 : export de DOSYA_WORKSPACE_ID pour l’exemple Python de pagination. Propagation vérifiée dans un shell local isolé, sans requête API.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "requête GET /api/files",
    "API lister les fichiers du stockage cloud",
    "liste de fichiers avec l’API REST",
    "API pagination des fichiers",
    "identifiant de dossier folder_id"
  ],
  "sourceRevision": 8,
  "sourceHash": "6c92d9f8cae89f38d41e9acf10ac28d88ef3aebe92379e349fbb7ca389e0f161"
}
---
Utilisez `GET https://api.dosya.dev/api/files` pour lister les dossiers et fichiers visibles à un emplacement de l’espace de travail. La réponse fournit métadonnées, fil d’Ariane, permissions et pagination des fichiers. Elle ne renvoie aucun octet de fichier et ne crée pas de lien de partage.

## Identifiants et conditions d’accès

Créez une clé API **Lecture seule**, **Sauvegarde** ou **Accès total**, avec **API REST** autorisé sous **Protocoles**. Limitez-la à l’espace de travail voulu si l’intégration ne doit pas en énumérer d’autres. Les clés API ordinaires avec ancrage de dossier sont refusées sur REST. Utilisez ici une restriction à un espace de travail sans ancrage de dossier.

La clé restreint les droits du compte qui l’a créée. Ce compte doit rester membre de l’espace de travail et son rôle doit inclure `access_files`. Les restrictions de dossier, les règles de masquage, les verrouillages complets et l’appartenance sont vérifiés avant de renvoyer la liste.

Une clé **Importation uniquement** ne peut pas appeler ce point de terminaison GET. Le refus précise l’opération exacte : `This credential's scope is 'upload' and cannot perform GET /api/files`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-workflow-map-2026-10-14.webp" alt="Processus REST de liste de fichiers : identifiant d’espace de travail et clé de lecture, métadonnées paginées et vérifications des limites d’accès." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Listez la racine d’un espace de travail connu, suivez la pagination et vérifiez que le contenu restreint ou masqué n’apparaît pas dans la réponse. <a class="workflow-map-full" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Définissez le secret de façon privée et utilisez un identifiant d’espace de travail renvoyé par `GET /api/workspaces` :

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
export DOSYA_WORKSPACE_ID='ws_REPLACE_ME'

curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100' \
  --data-urlencode 'sort=name' \
  --data-urlencode 'dir=asc' \
  -o files-page-1.json

python3 -m json.tool files-page-1.json
```

`workspace_id` est obligatoire : son absence renvoie `workspace_id is required`. Sans `folder_id`, la route liste la racine de l’espace de travail ou celle autorisée au membre humain si son accès est limité à un dossier.

Le JSON d’une réponse réussie contient :

- `folders` : métadonnées des dossiers enfants de l’emplacement actuel.
- `files` : page actuelle de métadonnées de fichiers, dont les identifiants utilisés par les autres routes de fichiers.
- `breadcrumbs` : libellés de dossiers de la racine au dossier courant lors de la consultation d’un sous-dossier.
- `workspace_id` et la valeur résolue de `folder_id`.
- `can_lock`, `can_hide` et `folder_view_only` selon le rôle actuel de l’appelant et l’état du dossier.
- `pagination.page`, `per_page`, `total_files` et `total_pages`.

Dossiers et fichiers sont dans des tableaux distincts. `total_files` et `total_pages` décrivent la page de fichiers, pas le nombre de dossiers enfants.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Sélecteur d’autorisations de clé API dosya : Lecture seule permet de lister les métadonnées des dossiers et fichiers via REST." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Une clé **Lecture seule** suffit pour lister et empêche ce même identifiant d’importer, déplacer, partager ou supprimer du contenu. <a href="/screenshots/api-key-permission-2026-12-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Lister un sous-dossier ou filtrer par nom

Passez l’identifiant d’un dossier connu pour lister ses enfants directs :

```bash
DOSYA_FOLDER_ID='fld_REPLACE_ME'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode "folder_id=$DOSYA_FOLDER_ID" \
  --data-urlencode 'q=invoice' \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100'
```

Les espaces aux extrémités de `q` sont retirés, puis les noms sont comparés sans tenir compte de la casse. Les jokers sont du texte de recherche, pas des motifs SQL bruts. Un membre restreint qui nomme un dossier hors de la sous-arborescence autorisée reçoit `This folder is outside the folder you're confined to` avec HTTP 403.

Les clés de tri prises en charge sont `name`, `size`, `created`, `modified`, `taken`, `type`, `extension`, `version`, `uploader`, `region`, `origin`, `shares` et `comments`. Utilisez `dir=asc` ou `dir=desc` avec une clé seule. Les anciennes valeurs `newest`, `oldest`, `largest` et `smallest` sont aussi acceptées. Un tri inconnu est remplacé sans risque par un tri du plus récent au plus ancien.

## Récupérer toutes les pages de fichiers

La taille de page par défaut est 100. `per_page` est borné à **10–500** et `page` commence à 1. Continuez jusqu’à ce que la page renvoyée atteigne `pagination.total_pages` :

```python
import json, os, urllib.parse, urllib.request

base = 'https://api.dosya.dev/api/files'
workspace = os.environ['DOSYA_WORKSPACE_ID']
key = os.environ['DOSYA_API_KEY']
page = 1

while True:
    query = urllib.parse.urlencode({
        'workspace_id': workspace,
        'page': page,
        'per_page': 500,
        'sort': 'name',
        'dir': 'asc',
    })
    req = urllib.request.Request(base + '?' + query,
        headers={'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(req) as response:
        body = json.load(response)
    for item in body['files']:
        print(item['id'], item['name'], item['size_bytes'])
    if page >= body['pagination']['total_pages']:
        break
    page += 1
```

Les fichiers peuvent changer entre les pages à décalage. Pour un export stable, évitez les renommages, importations et suppressions simultanés, puis dédupliquez les lignes recueillies par identifiant de fichier.

## Interpréter les refus d’accès et verrouillages

| Réponse | Signification et action suivante |
| --- | --- |
| **401**, `Not authenticated` ou message signalant une clé invalide | Rétablissez le jeton au porteur complet et vérifiez son expiration ou sa révocation. |
| **403**, `This API key is not permitted to use the api surface` | Créez une clé dont les protocoles incluent API REST. |
| **403**, `Not a member of this workspace` | Vérifiez l’identifiant d’espace de travail et rétablissez l’appartenance. Une clé ne peut pas l’accorder. |
| **403**, `You don't have access to the files page` | Le rôle actuel n’a pas `access_files`. Demandez sa modification à un administrateur de l’espace de travail. |
| **403** avec `error: "folder_locked"` et `lock_mode: "full_lock"` | Déverrouillez le dossier par un processus autorisé et fournissez son jeton `ut` actuel si l’intégration prend en charge les dossiers verrouillés. |
| **404**, `Folder not found` | Le dossier n’existe pas pour ce demandeur, y compris s’il est masqué ou sous un ancêtre masqué. N’en déduisez pas la présence de contenu masqué. |

Les fichiers et dossiers masqués sont exclus des résultats ordinaires, sauf si l’appelant peut gérer ce contenu. Un dossier `view_only` reste listable. La réponse définit `folder_view_only: true` pour que les clients puissent masquer les actions de téléchargement.

## Résultat attendu

Chaque requête renvoie HTTP 200 avec uniquement les dossiers et fichiers visibles par le propriétaire de l’identifiant à l’emplacement demandé. Suivre `pagination.total_pages` donne les fichiers accessibles sans télécharger d’octets ni modifier l’espace de travail.

## Guides associés

- [Commencer avec l’API REST](/developers/rest-api-quickstart)
- [Choisir une clé API autorisant la lecture](/developers/api-key-scopes)
- [Traiter les erreurs API et la pagination](/developers/api-errors-pagination)
