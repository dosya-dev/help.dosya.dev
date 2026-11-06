---
{
  "articleId": "hc-mcp-connect-restricted-credential",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter MCP avec un identifiant restreint",
  "summary": "Connectez un client IA via OAuth dosya, limitez-le à un espace de travail lisible, réduisez les données de compte facultatives et vérifiez le périmètre de lecture accordé.",
  "category": "developers",
  "articleSlug": "mcp-connect-restricted-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné localement le 14/10/2026 dans apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/lib/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/mcp/src/tools/index.ts. Le comportement de « Connecter MCP avec un identifiant restreint » n’a pas été testé en production. Cette révision attend sa publication.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "connexion MCP avec identifiant restreint",
    "détails des opérations du client MCP",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1370e546737330a0c4ccf8e93f7416da4f1d05ee5ec05a1fc5d4a00e2e37f7c7"
}
---
MCP dosya utilise OAuth, sans clé API à coller. L’autorisation obtenue est limitée à un espace de travail lisible, exige l’accès en lecture aux fichiers et ne permet ni de modifier, ni de partager, ni de supprimer le contenu stocké.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" alt="Quatre volets : saisir l’URL du serveur MCP dosya, choisir un espace de travail lisible, limiter l’accès facultatif au compte et autoriser la connexion OAuth." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : saisir l’URL du serveur MCP dosya, choisir un espace de travail lisible, limiter l’accès facultatif au compte et autoriser la connexion OAuth. <a class="workflow-map-full" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ajoutez l’URL serveur `https://mcp.dosya.dev/mcp` dans le client MCP. Suivez la connexion dans le navigateur qu’il ouvre. Ne créez ni ne collez de clé API `dos_…` : dosya refuse les clés API et jetons mobiles comme identifiants MCP.
2. Sur la page de consentement, confirmez l’application demandeuse et sa destination. Un rappel reconnu affiche **Vérifié**. Un client local avertit que l’accès va à une application sur votre ordinateur. Toute autre application auto-enregistrée affiche **Non vérifié** et nomme son hôte de redirection.
3. Sous **Espace de travail accessible en lecture**, choisissez l’unique espace requis. Les espaces chiffrés de bout en bout sont exclus, car dosya ne peut déchiffrer leurs fichiers. La version actuelle ne propose pas d’autorisation MCP par dossier.
4. Gardez le droit requis **Rechercher et lire des fichiers dans _l’espace de travail_**. Décochez **Voir votre forfait et votre stockage**, facultatif, sauf besoin de `get_account_info`. Le cocher ajoute `account.read` à la portée obligatoire `files.read`.
5. Sélectionnez **Autoriser _l’application_** avant l’expiration du consentement après dix minutes. **Refuser** rend la main sans créer d’autorisation. Une demande expirée affiche `This request expired. Go back to your AI app and connect again.`
6. Revenez au client et lancez `list_workspaces`. Le résultat structuré ne doit nommer que l’espace choisi, prouvant que la connexion ne peut énumérer un autre espace de travail ni Vault.

Le jeton d’accès OAuth reste dans le client MCP. La page de consentement dosya ne révèle jamais de secret réutilisable à stocker manuellement. Les portées inconnues soumises par un client sont écartées, sans être accordées.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Connecter MCP avec un identifiant restreint » : vue d’ensemble API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Connecter MCP avec un identifiant restreint » : vue d’ensemble de l’API REST dosya avec les liens **Get API Key** et **View SDKs**. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client se connecte à la ressource MCP dosya avec `files.read`, voit un seul espace non chiffré choisi et ne peut rien modifier. `get_account_info` ne fonctionne que si **Voir votre forfait et votre stockage** a été accordé.

**Aucun espace de travail disponible.** Le consentement indique `You have no workspace this app can read. End-to-end encrypted Spaces cannot be connected.` Rejoignez ou créez un espace de travail standard avant de recommencer depuis le client IA.

**Le rappel ne vous est pas familier.** Choisissez **Refuser**. Ne recommencez qu’avec un client et une destination de redirection reconnus.

## Guides associés

- [Connecter un client MCP](/developers/mcp-connect)
- [Dépanner MCP](/troubleshooting/mcp)
