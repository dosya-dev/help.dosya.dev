---
{
  "articleId": "hc-api-rename-file",
  "locale": "fr",
  "revision": 1,
  "title": "Renommez un fichier avec l’API REST",
  "summary": "Renommez un fichier par ID en validant son nom exact. Conservez son parent et son identité, puis résolvez les conflits de verrou, de permission ou de nom dans le même dossier en toute sécurité.",
  "category": "developers",
  "articleSlug": "api-rename-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-15 à partir des fichiers apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts, apps/api/src/middleware.ts et apps/api/src/lib/validation-policy.generated.ts. La production n’a pas été modifiée.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "renommer un fichier par API",
    "protections des mutations de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a609c8410611a80923f184e347d030da5f943f3887ebc056eb87b335639dc2da"
}
---
`PUT /api/files/:id/rename` modifie le nom enregistré et conserve l’ID, le parent et l’historique des versions du fichier. L’extension fait partie de `name` : la changer peut modifier la classification ou l’aperçu du fichier dans les clients.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : lire le fichier actuel, construire le corps avec le nom validé, interpréter la confirmation du renommage, puis relire le même ID et le même parent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment lire le fichier actuel, construire le corps avec le nom validé, interpréter la confirmation du renommage, puis relire le même ID et le même parent. <a class="workflow-map-full" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez une clé API à accès complet et un rôle dans l’espace de travail avec `rename_files`.
- Lisez le fichier actuel pour connaître son ID, son parent, son verrou et son nom.
- Choisissez un nom de 1–255 caractères après suppression des espaces aux extrémités. Il ne doit ni contenir `/`, `\` ou un caractère de contrôle C0, ni se réduire à `.` ou `..`.

## Étapes

1. Appelez `GET /api/files/file_id` et conservez l’ID du parent. Si l’extension compte, incluez explicitement celle voulue dans le nouveau nom.
2. Construisez le corps JSON exact, par exemple `{"name":"Q4 forecast.pdf"}`. Les guillemets et les chevrons sont acceptés ; les clients doivent néanmoins échapper correctement le JSON.
3. Envoyez `PUT /api/files/file_id/rename` avec une autorisation par jeton au porteur et `Content-Type: application/json`. Séparez cet appel des autres opérations par lot sans rapport.
4. Exigez HTTP 200 et `{ "ok": true, "name": "Q4 forecast.pdf" }`. Traitez 400 comme une entrée invalide, 403 comme un refus lié à la portée, au rôle ou au verrou, 404 comme une ressource indisponible et 409 comme un conflit de nom dans le même dossier.
5. Relisez le même ID de fichier. Vérifiez que `name` a changé, mais pas l’ID du parent. Transmettez le `X-D1-Bookmark` renvoyé pour les vérifications reposant sur D1, sans y voir une garantie d’ordre pour le contenu de l’objet d’espace de travail.
6. Ouvrez ou téléchargez le fichier renommé si l’extension a changé. Cette vérification repère les automatisations qui ont modifié le suffixe par erreur alors que les octets sont restés intacts.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur de dosya : accès à l’API et au SDK pour renommer un fichier avec l’API REST." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur fournit les accès à l’API et au SDK cités dans « Renommez un fichier avec l’API REST ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La confirmation de réussite reprend le nom normalisé. Une nouvelle lecture des métadonnées montre le même ID de fichier et le même parent avec le nouveau nom. Les versions restent rattachées à cet ID.

## Dépannage

**Le serveur renvoie 400.** Retirez les espaces aux extrémités. Vérifiez longueur, barre oblique, barre inverse, caractères de contrôle, `.` et `..`.

**Le serveur renvoie 409.** Un élément du même dossier porte déjà ce nom. Choisissez un autre nom ou résolvez le conflit avec cet élément avant une nouvelle requête.

**Le serveur renvoie 403.** Confirmez la portée complète de la clé, `rename_files` et l’absence de verrou bloquant l’appelant sur ce fichier.

## Guides associés

- [Utiliser les opérations sur les dossiers](/developers/api-folder-operations)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
