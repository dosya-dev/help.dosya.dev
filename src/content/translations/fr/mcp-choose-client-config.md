---
{
  "articleId": "hc-mcp-choose-client-config",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir la configuration d’un client MCP dosya",
  "summary": "Choisissez un client MCP distant compatible OAuth, ajoutez l’URL du connecteur dosya, autorisez un espace de travail et vérifiez les outils de fichiers en lecture seule, sans clé API.",
  "category": "developers",
  "articleSlug": "mcp-choose-client-config",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de src/lib/mcp-integration.ts, src/lib/mcp-integration.unit.test.ts, apps/web/src/pages/profile/ai-apps.tsx, apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/middleware.ts et apps/api/src/lib/oauth/token-shape.ts. Aucune autorisation OAuth en production.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "choix de configuration du client MCP",
    "détails des opérations du client MCP",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b307e7b022330179a0e05a6c90daf5404c0b001b766f9237376bd70e41f8b889"
}
---
MCP dosya est un connecteur OAuth distant hébergé à `https://mcp.dosya.dev/mcp`. Ce n’est pas un serveur stdio local. Il n’accepte ni clé API REST dosya, ni secret client, ni commande shell dans la configuration du client.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : choisir un client OAuth distant, saisir l’unique URL MCP, autoriser un espace de travail et tester une recherche en lecture seule." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre le choix d’un client OAuth distant, la saisie de l’unique URL MCP, l’autorisation d’un espace de travail et un test de recherche en lecture seule. <a class="workflow-map-full" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Choisissez un client compatible avec les serveurs MCP HTTP distants et OAuth. Claude propose **Settings → Connectors → Add custom connector**. ChatGPT utilise des connecteurs ou applications personnalisés après activation du mode développeur, selon le forfait.
- L’autorisation limite la connexion à un espace de travail dosya.
- Le connecteur propose neuf outils en lecture seule. Les opérations de base sur les fichiers utilisent `files.read`. Les informations de compte exigent l’autorisation supplémentaire distincte `account.read`.

## Étapes

1. Ouvrez les paramètres de connecteur du client. S’il n’accepte qu’une commande locale, un exécutable stdio ou un jeton au porteur statique, choisissez un client distant compatible OAuth.
2. Ajoutez un connecteur personnalisé avec exactement `https://mcp.dosya.dev/mcp` comme URL serveur. Laissez vides les champs de clé API, secret client, commande et environnement.
3. Lancez OAuth, connectez-vous à dosya, vérifiez les portées demandées et choisissez l’espace de travail voulu. N’en autorisez pas un par commodité sans vérifier son nom.
4. Revenez au client et confirmez que le connecteur est connecté. Si les outils sont affichés, vérifiez la liste attendue en lecture seule avant de partager du contexte avec un modèle.
5. Listez ou recherchez des fichiers avec un test limité. Confirmez que les résultats viennent de l’espace autorisé et qu’aucun outil de création, renommage, déplacement, importation, partage ou suppression n’est proposé.
6. Ne demandez les informations de compte qu’au besoin et accordez explicitement l’autorisation supplémentaire `account.read`. Retirez et reconnectez le connecteur pour changer d’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur dosya : accès à l’API et aux SDK pour choisir la configuration d’un client MCP dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur donne accès à l’API et aux SDK cités dans « Choisir la configuration d’un client MCP dosya ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client termine OAuth à distance, liste les outils dosya en lecture seule et renvoie seulement les données de l’espace de travail autorisé à la connexion. Aucune clé API REST ne figure dans sa configuration.

## Dépannage

**Le client demande une commande ou un paquet stdio.** Il ne gère pas le format distant de dosya. Utilisez un client compatible MCP HTTP distant et OAuth.

**L’authentification API REST échoue à l’URL MCP.** Retirez la clé API. Les jetons MCP sont limités au destinataire `mcp.dosya.dev`. Inversement, l’intergiciel de l’API REST les refuse.

**Le mauvais espace de travail apparaît.** Déconnectez-vous et autorisez à nouveau le bon espace via OAuth. Aucun argument d’outil ne peut dépasser le périmètre de l’autorisation.

## Guides associés

- [Connecter un client MCP](/developers/mcp-connect)
- [Dépanner MCP](/troubleshooting/mcp)
