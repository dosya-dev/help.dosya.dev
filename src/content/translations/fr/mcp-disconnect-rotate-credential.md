---
{
  "articleId": "hc-mcp-disconnect-rotate-credential",
  "locale": "fr",
  "revision": 1,
  "title": "Déconnecter MCP et renouveler son identifiant",
  "summary": "Révoquez l’autorisation OAuth de MCP dans Applications d’IA connectées, attendez la fin du bref cache de validation, puis reconnectez-vous avec une nouvelle autorisation.",
  "category": "developers",
  "articleSlug": "mcp-disconnect-rotate-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 14/10/2026 : apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/token-cache.ts, apps/mcp/src/tools/result.ts, apps/api/src/lib/oauth/connections.ts. Le comportement de « Déconnecter MCP et renouveler son identifiant » n’a pas été testé en production. Cette révision attend sa publication.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "déconnexion MCP renouvellement identifiant",
    "détails des opérations du client MCP",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "05147ff912aefe719ec74ba54930640bf6b47e10fa9aa6218bcea38f4ae33cd7"
}
---
Une connexion MCP est une autorisation OAuth, pas une clé API. Supprimer l’entrée locale du client ne révoque pas l’accès dosya. Utilisez **Applications d’IA connectées** pour invalider l’autorisation côté serveur, puis reconnectez l’intégration si elle doit continuer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" alt="Quatre vues : repérage de la bonne ligne d’Applications d’IA connectées, révocation de l’autorisation OAuth, attente de l’expiration du cache de validation et reconnexion avec un nouveau consentement." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : repérage de la bonne ligne d’Applications d’IA connectées, révocation de l’autorisation OAuth, attente de l’expiration du cache de validation et reconnexion avec un nouveau consentement. <a class="workflow-map-full" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Paramètres → Applications d’IA connectées** dans une session interactive du navigateur. Ni les clés API ni les applications d’IA connectées ne peuvent lister ou gérer ces autorisations à votre place.
2. Identifiez la ligne par le nom du client, celui de l’espace de travail, l’ancienneté de la connexion et les puces de droits, comme **Lire les fichiers** ou **Forfait et stockage**. Chaque ligne correspond à une autorisation limitée à un espace de travail.
3. Arrêtez les tâches en cours dans ce client IA, puis choisissez **Déconnecter** sur la bonne ligne. dosya révoque l’autorisation et affiche **Application déconnectée** avec `_client_ can no longer read _workspace_.`
4. Attendez jusqu’à 60 secondes avant de tester l’ancien jeton. Une unité d’exécution l’ayant validé récemment peut utiliser le cache jusqu’à l’expiration de l’entrée d’une minute. Ensuite, un appel d’outil renvoie `This connection is not authenticated. Sign in to dosya again to reconnect.`
5. Si l’accès doit continuer, créez une connexion depuis le client MCP avec `https://mcp.dosya.dev/mcp`. Choisissez à nouveau l’espace de travail et les droits de compte facultatifs. Aucun renouvellement sur place n’est prévu.
6. Exécutez `list_workspaces` via la nouvelle connexion, puis réessayez l’ancienne après le délai du cache. La nouvelle autorisation doit lister l’espace de travail choisi, et l’ancienne rester non authentifiée.

La déconnexion ne supprime aucun fichier et ne change pas les autres clés API. Revenir en arrière exige un nouveau consentement : l’ancienne autorisation OAuth ne peut pas être restaurée.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Déconnecter MCP et renouveler son identifiant » : aperçu de l’API REST dosya et liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Déconnecter MCP et renouveler son identifiant » : aperçu de l’API REST dosya et liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’autorisation choisie disparaît des **Applications d’IA connectées** et cesse d’autoriser les appels MCP au plus tard à la fin du délai du cache de validation. La nouvelle connexion a une autorisation distincte, avec un espace de travail et des droits choisis à nouveau.

**Impossible de déconnecter le compte** signifie que dosya n’a pas pu révoquer l’autorisation à cet instant. Gardez le client arrêté, rechargez **Applications d’IA connectées** et ne réessayez que si la ligne est encore présente.

**L’ancien client fonctionne brièvement.** Attendez les 60 secondes complètes avant de conclure à un échec de révocation. L’implémentation conserve volontairement en cache les validations de jeton réussies pendant une minute.

## Guides associés

- [Connecter un client MCP](/developers/mcp-connect)
- [Dépanner MCP](/troubleshooting/mcp)
