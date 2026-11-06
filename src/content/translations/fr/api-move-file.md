---
{
  "articleId": "hc-api-move-file",
  "locale": "fr",
  "revision": 1,
  "title": "Déplacez un fichier avec l’API REST en toute sécurité",
  "summary": "Déplacez un fichier de façon atomique via l’API REST. Gérez portée, verrou et conflits de nom, puis vérifiez son ID stable et son parent par les lectures propres à chaque route.",
  "category": "developers",
  "articleSlug": "api-move-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-15 à partir des fichiers apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts et apps/api/src/middleware.ts. La production n’a été ni modifiée ni sollicitée.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "déplacer un fichier par API",
    "protections des mutations de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d8ce1789748e20f356d4711bd1da0c897ba89f2bf61225ae28b8aabdc882882"
}
---
`PUT /api/files/:id/move` change le parent d’un fichier sans modifier son ID ni ses versions. Envoyez l’ID du dossier de destination dans `folder_id`, ou `null` pour la racine de l’espace de travail. Ajoutez `name` uniquement pour renommer aussi le fichier dans cette même requête atomique.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-move-file-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : relever les ID du fichier et de destination, construire le corps du déplacement, interpréter le code 200 ou le refus, puis vérifier le parent renvoyé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment relever les ID du fichier et de destination, construire le corps du déplacement, interpréter le code 200 ou le refus, puis retrouver le même ID de fichier sous le parent renvoyé. <a class="workflow-map-full" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez une clé API REST avec accès complet. Les clés en lecture seule ou réservées à l’importation ne peuvent pas déplacer de fichiers.
- Votre rôle dans l’espace de travail doit inclure `upload_files`. Une requête qui fournit aussi `name` exige `rename_files`.
- Notez l’ID du fichier, son dossier actuel et le dossier de destination. Testez l’automatisation avec un fichier sans valeur.
- La destination doit appartenir au même espace de travail et être visible pour l’appelant.

## Étapes

1. Lisez d’abord le fichier et la destination. Notez l’ID du fichier, son parent actuel et l’ID exact de destination avant d’envoyer la mutation.
2. Préparez le JSON de destination : `{"folder_id":"folder_destination"}`. Utilisez `{"folder_id":null}` pour la racine, ou ajoutez `"name":"renamed.pdf"` pour déplacer et renommer ensemble.
3. Envoyez `PUT /api/files/file_id/move` avec `Authorization: Bearer $DOSYA_API_KEY` et `Content-Type: application/json`. Ne réessayez pas à l’aveugle si la réponse se perd.
4. Exigez le code HTTP 200 et lisez `{ "ok": true, "name": "…" }`. Un code 400 peut indiquer que le fichier est déjà dans ce dossier, 403 un refus lié aux permissions ou à un verrou, 404 une ressource indisponible masquée, et 409 un conflit de nom dans le même dossier.
5. Envoyez `GET /api/files/file_id`. Vérifiez que le même ID indique le `folder_id` voulu et, le cas échéant, le nouveau nom. Transmettez `X-D1-Bookmark` si la mutation en a renvoyé un. Il ordonne seulement les lectures reposant sur D1 ; les métadonnées du contenu du fichier peuvent venir du référentiel de l’espace de travail.
6. Listez l’ancien parent et la destination si la suite du traitement dépend de leur contenu. Ne continuez que lorsque l’ID est absent de l’ancien parent et présent dans la destination.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur de dosya : accès à l’API et au SDK pour déplacer un fichier avec l’API REST en toute sécurité." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur fournit les accès à l’API et au SDK cités dans « Déplacez un fichier avec l’API REST en toute sécurité ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’API renvoie 200 avec `ok: true`. Une lecture des métadonnées propre à la route montre l’ID initial du fichier sous le parent choisi. En cas de renommage associé, ce résultat vérifié indique le nom fourni.

## Dépannage

**La requête renvoie 409.** Choisissez un autre `name`, ou résolvez le conflit avec l’élément existant dans la destination avant de réessayer.

**La requête renvoie 403.** Vérifiez `upload_files`, ajoutez `rename_files` pour renommer aussi le fichier et contrôlez le verrou. Modifier la portée de la clé API ne contourne ni le rôle dans l’espace de travail ni un verrou.

**La réponse s’est perdue.** Lisez le fichier avant toute nouvelle mutation. La route de déplacement n’a pas de clé d’idempotence. Une destination vérifiée signifie que la première requête a déjà été validée.

## Guides associés

- [Utiliser les opérations sur les dossiers](/developers/api-folder-operations)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
