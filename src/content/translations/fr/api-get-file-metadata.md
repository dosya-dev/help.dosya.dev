---
{
  "articleId": "hc-api-get-file-metadata",
  "locale": "fr",
  "revision": 1,
  "title": "Lire les métadonnées d’un fichier par identifiant via l’API",
  "summary": "Récupérez un fichier par identifiant, interprétez chaque champ de métadonnées et valeur nulle, puis distinguez les réponses d’absence, de masquage, de verrouillage et de refus.",
  "category": "developers",
  "articleSlug": "api-get-file-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 avec apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/types.ts, apps/api/src/pages/api/files/[id]/index.content-hash.unit.test.ts et apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts. Production : la liste de champs mise à jour n’a pas encore été revalidée sur une réponse réelle.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API lire les métadonnées d’un fichier",
    "processus de lecture de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "32b5ec8a47882ca7033034815847aeef766bf5b6a097d87faa2dd905894358ae"
}
---
Le point de terminaison d’un fichier renvoie son identité, son stockage, son emplacement, sa version, sa visibilité et ses compteurs de collaboration. Les champs nuls sont valides : ils ne signalent pas forcément un échec de recherche.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" alt="Quatre panneaux : obtenir un identifiant de fichier fiable, récupérer les métadonnées, comparer identité et octets, puis traiter valeurs nulles, verrouillage, masquage ou refus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : obtenir un identifiant de fichier fiable, appeler le point de terminaison des métadonnées, comparer identité et octets, puis traiter valeurs nulles, verrouillage, masquage ou refus. <a class="workflow-map-full" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Conditions d’accès

Appelez `GET https://api.dosya.dev/api/files/:id` avec une clé **Read only** ou **Accès total** autorisée sur **API REST**. La clé peut être limitée à un espace de travail, mais un ancrage de dossier rend REST indisponible. Le rôle actuel du membre doit inclure `access_files`.

## Étapes

1. Obtenez un identifiant `file_…` connu depuis une liste fiable, une réponse d’importation ou un webhook, et gardez l’espace de travail attendu avec lui.
2. Envoyez `GET /api/files/:id` avec l’en-tête au porteur et exigez du JSON plutôt qu’une valeur mise en forme par l’interface.
3. Vérifiez que `file.id`, `workspace_id`, `folder_id` et `name` correspondent à l’enregistrement choisi par l’intégration.
4. Comparez `size_bytes`, `mime_type`, `extension`, `region`, `current_version`, `etag` et `content_hash` à l’opération vérifiée.
5. Interprétez `created_at` et `updated_at` en secondes Unix, et acceptez les valeurs pouvant être nulles, comme `uploader_name` ou `content_hash`.
6. Enregistrez les métadonnées utiles à l’application, excluez les détails de visibilité ou d’identité des journaux publics et traitez les réponses 403/404 selon leur corps exact.

## Champs du fichier renvoyé

Le corps d’une réponse réussie est `{ok:true,file:{…}}`. L’objet fichier comprend `id`, `name`, `size_bytes`, `mime_type`, `extension`, `region`, `uploaded_by`, `uploader_name`, `created_at`, `updated_at`, `deleted_at`, `lock_mode`, `is_hidden`, `hidden_mode`, `current_version`, `workspace_id`, `folder_id`, `content_hash`, `etag`, `share_count` et `comment_count`.

`content_hash:null` est attendu si aucun hachage vérifié ou calculé à la demande n’est encore disponible. L’absence de la ligne de l’auteur de l’importation peut rendre `uploader_name` nul, même si `uploaded_by` reste présent.

## Résultat attendu

HTTP 200 renvoie l’identifiant du fichier et l’espace de travail attendus, avec la taille en octets et les métadonnées de version nécessaires à une décision concernant l’intégrité ou la synchronisation.

## Dépannage

`Missing file ID` est une erreur 400 d’entrée de route. `File not found` peut indiquer une absence ou un masquage/une restriction préservant la confidentialité. Un 403 peut citer l’appartenance, l’accès à la page des fichiers, la restriction du membre à un dossier, son verrouillage complet, le périmètre de clé, la surface ou la restriction à un espace de travail. Ne regroupez pas ces cas dans une boucle de relance générique.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour les métadonnées de fichier par identifiant : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Lire les métadonnées d’un fichier par identifiant via l’API » : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Lister les fichiers avec l’API](/developers/api-list-files)
- [Traiter les erreurs de l’API](/developers/api-errors-pagination)
