---
{
  "articleId": "hc-mcp-test-read-only-operation",
  "locale": "fr",
  "revision": 1,
  "title": "Tester une opération MCP dosya en lecture seule",
  "summary": "Exécutez list_workspaces et list_folder sur l’espace de travail autorisé, examinez les champs de pagination structurés et confirmez que le contenu stocké ne change pas.",
  "category": "developers",
  "articleSlug": "mcp-test-read-only-operation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné localement le 14/10/2026 dans apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/tools/index.unit.test.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts. Le comportement de « Tester une opération MCP dosya en lecture seule » n’a pas été testé en production. Révision en attente de publication. Contrôle ciblé du 23/10/2026 : vérification de listFolder dans apps/api/src/mcp-gateway.ts et de ses appels folderListingCore/folderChildrenCore. Sans folder_id, un membre limité à un dossier arrive à l’ancrage autorisé. Les étapes de liste/comparaison et le résultat attendu précisent cette racine accessible. Date de revue complète initiale conservée ; aucun client externe ni appel en production.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "test d’opération MCP en lecture seule",
    "détails des opérations du client MCP",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c9bb894ebb4bd99f768b83a052ef8c4355cb8a74e238a350d8ea5618306c0d2b"
}
---
Commencez le test MCP par une liste. Elle prouve l’authentification, le périmètre d’espace de travail, la sortie structurée et la lecture seule, sans télécharger d’octets de fichier ni dépenser le quota quotidien de lecture du contenu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" alt="Quatre volets : appeler list_workspaces, lister la racine de l’espace choisi, lire les champs de pagination structurés et confirmer que les fichiers stockés restent inchangés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : appeler list_workspaces, lister la racine de l’espace choisi, lire les champs de pagination structurés et confirmer que les fichiers stockés restent inchangés. <a class="workflow-map-full" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans le client MCP connecté, appelez `list_workspaces` sans argument. Notez le `workspace_id` renvoyé. Une autorisation valide ne liste que l’espace choisi sur la page de consentement OAuth.
2. Appelez `list_folder` avec ce `workspace_id`, sans `folder_id`, pour demander la racine accessible. Pour un membre limité à un dossier, c’est l’ancrage autorisé, pas toute la racine de l’espace de travail. Omettez aussi la pagination pour la page 1 et les 25 entrées par défaut.
3. Examinez `structuredContent.entries`. Les lignes de dossiers et fichiers contiennent `kind`, `id`, `name`, `folder_id` et une URL d’application. Les fichiers indiquent aussi taille en octets, type MIME et date de modification, si disponibles.
4. Lisez `page` et `next_page`. Si `next_page` est un nombre, rappelez le même outil avec cette page. Arrêtez à `null`. Le client peut demander de 1 à 100 entrées par page.
5. Ouvrez dosya séparément avec le même compte et comparez les noms à ceux de la racine accessible de l’espace choisi. Pour un membre limité à un dossier, comparez les noms à ceux de l’ancrage autorisé. Le contenu masqué ou supprimé est exclu. La connexion ne doit révéler aucun autre espace de travail ni espace chiffré de bout en bout.
6. Actualisez la liste web. Confirmez qu’aucun fichier, dossier, partage ou version n’a changé. Le serveur MCP ne propose aucun outil de mutation ; chaque opération enregistrée se déclare en lecture seule et non destructive.

`list_folder` consomme de la capacité de requêtes API, sans compter comme lecture de contenu. Lors d’un test de `read_file`, les valeurs par défaut sont une fenêtre de 100 000 caractères, un plafond de conversion de 25 Mio et un délai de 45 secondes. Le forfait gratuit prévoit 100 lectures de fichiers et 25 conversions d’images par jour UTC. Les forfaits payants sont illimités par défaut pour ces compteurs.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Tester une opération MCP dosya en lecture seule » : vue d’ensemble API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Tester une opération MCP dosya en lecture seule » : vue d’ensemble de l’API REST dosya avec les liens **Get API Key** et **View SDKs**. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

`list_workspaces` renvoie l’espace de travail autorisé et `list_folder` un aperçu structuré et paginé de la racine accessible du membre, c’est-à-dire de l’ancrage autorisé si ce membre est limité à un dossier. Revérifiez dans dosya : l’opération n’a rien créé, modifié, partagé ni supprimé.

**Le résultat indique `Not visible to this connection.`** Vérifiez que l’identifiant appartient à l’espace choisi au consentement OAuth et que le membre connecté y a toujours accès.

**Le service se dit indisponible.** Réessayez bientôt sans vous reconnecter. Les pannes temporaires de passerelle produisent volontairement `dosya could not be reached just now`, sans invalider l’identifiant.

## Guides associés

- [Connecter un client MCP](/developers/mcp-connect)
- [Dépanner MCP](/troubleshooting/mcp)
