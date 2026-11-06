---
{
  "articleId": "hc-mcp-list-tools-resources",
  "locale": "fr",
  "revision": 1,
  "title": "Lister les outils et ressources MCP dosya",
  "summary": "Examinez les neuf outils MCP en lecture seule de dosya, leurs schémas et droits requis, et comprenez pourquoi le serveur ne publie actuellement aucune ressource MCP.",
  "category": "developers",
  "articleSlug": "mcp-list-tools-resources",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 14/10/2026 : apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/search-files.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/research.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts. Le comportement de « Lister les outils et ressources MCP dosya » n’a pas été testé en production. Cette révision attend sa publication.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "lister outils ressources MCP",
    "détails des opérations du client MCP",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "172b56858dbb989f31d17305bf044de2a1eed10a93473d5efc5afdd63f72bbfd"
}
---
dosya publie actuellement des outils MCP, pas des objets ressources MCP. L’URL de ressource protégée `https://mcp.dosya.dev/mcp` identifie l’audience OAuth. Elle n’implique pas que `resources/list` contienne des fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" alt="Quatre vues : actualisation des capacités MCP dosya, vérification des noms des neuf outils et des annotations de lecture seule, et confirmation de l’absence de ressources MCP publiées." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : actualisation des capacités MCP dosya, vérification des noms des neuf outils et des annotations de lecture seule, et confirmation de l’absence de ressources MCP publiées. <a class="workflow-map-full" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez le serveur dosya connecté dans le client MCP et actualisez ses capacités. Vérifiez qu’il s’identifie comme **dosya** et que la connexion est authentifiée avec l’accès requis `files.read`.
2. Vérifiez les outils de navigation principaux : `list_workspaces`, `list_folder`, `search_files` et `get_file_info`. `list_folder` accepte l’absence de `folder_id` pour le niveau racine et un `workspace_id` facultatif renvoyé par `list_workspaces`.
3. Vérifiez les outils de contenu : `read_file` et `get_download_link`. `read_file` renvoie un texte borné avec un curseur de continuation. `get_download_link` crée une nouvelle URL au porteur de cinq minutes : il est donc en lecture seule, mais non idempotent.
4. Vérifiez `get_account_info`. C’est le seul outil actuel exigeant le droit facultatif `account.read`. Le client peut demander des droits OAuth si ce droit n’a pas été accordé au départ.
5. Vérifiez les adaptateurs de recherche `search` et `fetch`. Ils exposent la recherche par nom et le texte des documents aux formats requis par les clients de recherche, sans ajouter d’écriture à `search_files` et `read_file`.
6. Examinez les annotations et la vue des ressources. Les neuf outils déclarent `readOnlyHint: true` et `destructiveHint: false`. Une vue des ressources MCP vide ou non prise en charge est normale : le serveur n’en enregistre aucune.

Les listes ont des limites. `list_folder` renvoie 25 entrées combinées par défaut, et en accepte 100 au plus. `search_files` pagine dossiers et fichiers séparément : jusqu’à 25 dossiers et 25 fichiers par défaut, et au plus 100 dossiers et 100 fichiers.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Lister les outils et ressources MCP dosya » : aperçu de l’API REST dosya et liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Lister les outils et ressources MCP dosya » : aperçu de l’API REST dosya et liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client affiche neuf outils dosya avec schémas d’entrée et annotations de lecture seule. Aucun outil de modification n’apparaît. L’absence de ressources MCP correspond au fonctionnement actuel du serveur, pas à une erreur de connexion.

**Un outil manque.** Actualisez la définition du serveur ou reconnectez le client. Si seul `get_account_info` est refusé, accordez **Voir votre forfait et votre stockage** plutôt que de remplacer toute la connexion à l’aveugle.

**Les fichiers n’apparaissent pas sous Resources.** Utilisez `list_folder` ou `search_files`. Dans cette version, dosya renvoie les fichiers via les outils.

## Guides associés

- [Connecter un client MCP](/developers/mcp-connect)
- [Dépanner MCP](/troubleshooting/mcp)
