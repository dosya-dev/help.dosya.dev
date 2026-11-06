---
{
  "articleId": "hc-mcp-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter un client MCP à dosya",
  "summary": "Connectez un client MCP compatible OAuth à dosya, autorisez un espace de travail et vérifiez ses outils en lecture seule. Portées, limites, durée des jetons et déconnexion sont détaillées.",
  "category": "developers",
  "articleSlug": "mcp-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné le 14/10/2026, sans compte de production ni installation de client natif. Fonctionnement vérifié dans src/pages/integration/mcp.astro ; apps/mcp/src/index.ts ; apps/mcp/src/server.ts ; apps/mcp/src/tools/index.ts ; apps/mcp/src/tools/simple-tools.ts ; apps/mcp/src/tools/list-folder.ts ; apps/mcp/src/tools/paging.ts ; apps/mcp/src/tools/listing-tools.unit.test.ts ; apps/mcp/src/tools/read-file.ts ; apps/mcp/src/tools/result.ts ; apps/mcp/src/cache.ts ; apps/api/src/mcp-gateway.ts ; apps/api/src/mcp-principal.ts ; apps/api/src/lib/oauth/server.ts ; apps/api/src/lib/oauth/consent.ts ; apps/api/src/lib/oauth/token-cache.ts ; apps/api/src/lib/oauth/connections.ts ; apps/api/src/lib/plans.ts ; apps/web/src/pages/connect/ai.tsx ; apps/web/src/pages/profile/ai-apps.tsx ; apps/mcp/src/tools/research.ts ; apps/mcp/src/tools/index.unit.test.ts ; apps/mcp/src/cache.unit.test.ts ; apps/api/src/mcp-principal.unit.test.ts ; apps/api/src/mcp-gateway.meter.unit.test.ts ; apps/api/src/lib/oauth/token-cache.unit.test.ts ; apps/api/src/lib/download-ttl.ts. Procédure client externe vérifiée dans https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization et https://modelcontextprotocol.io/specification/2025-06-18/basic/transports. Les schémas clairs/sombres illustrent les contrôles et résultats documentés, sans capture d’interface.",
  "related": [
    "hc-ai-app-permissions",
    "hc-mcp-test-read-only-operation"
  ],
  "keywords": [
    "connecter un client MCP au stockage cloud",
    "transport Streamable HTTP",
    "OAuth MCP dosya",
    "outil list_workspaces",
    "Applications d’IA connectées",
    "outils MCP en lecture seule"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4edf31f543bc93888f9799022b7c12a67f58ba7963b3075f2d8729561433ae4"
}
---
Connectez le client distant **Model Context Protocol (MCP)** de votre application d’IA à **https://mcp.dosya.dev/mcp**. dosya utilise **Streamable HTTP avec autorisation OAuth**, sans clé API. Le connecteur actuel est en lecture seule : il peut trouver/lire les fichiers autorisés et fournir des liens de téléchargement, sans importer, modifier, partager ni supprimer de fichiers.

## Vérifier la compatibilité et l’accès du client

Le client doit gérer HTTPS distant avec Streamable HTTP, la découverte OAuth, le code d’autorisation/PKCE et l’inscription dynamique de client. Un client limité aux serveurs locaux par commande/stdio ou aux en-têtes statiques de clé API ne peut établir cette connexion. Le forfait ou les administrateurs peuvent conditionner l’accès aux connecteurs distants : consultez les instructions officielles actuelles de l’application. La page de consentement dosya reconnaît les domaines de rappel Claude et ChatGPT, sans certifier chaque version ni rendre fiable un client par son seul nom.

Utilisez un compte dosya membre de l’espace de travail à exposer. Les **Spaces** chiffrés de bout en bout et **Vault** ne sont pas connectés. L’autorisation est limitée à un espace choisi. Chaque appel vérifie votre appartenance, périmètre de dossiers, contenu masqué/verrouillé et rôle. Une connexion IA ne révèle pas de fichier que votre compte ne peut lire.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-process-2026-10-14.webp" alt="Processus OAuth MCP dosya : ajouter le serveur HTTPS distant, vérifier le rappel, autoriser un espace de travail et tester list_workspaces sans lire de fichier." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>OAuth fixe l’espace de travail à l’approbation. list_workspaces vérifie cette autorisation sans clé API ni modification de fichiers. <a class="workflow-map-full" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : autoriser le serveur distant

1. Dans la configuration de serveur distant/connecteur du client, nommez la connexion et saisissez l’URL complète `https://mcp.dosya.dev/mcp`. Choisissez HTTP/Streamable HTTP si le transport est proposé. Ne configurez pas de commande shell et ne remplacez pas `/mcp` par `/sse`.
2. Lancez la connexion/autorisation du client. Il découvre la ressource protégée sur l’hôte MCP et le serveur d’autorisation à `https://api.dosya.dev`. Il gère l’inscription dynamique, l’échange et le renouvellement des jetons. Ne collez pas de clé API `dos_…`, jeton mobile ou mot de passe de compte dans un champ d’en-tête au porteur.
3. Sur la page de consentement dosya du navigateur, vérifiez le compte et la destination du rappel. Un client hébergé reconnu affiche **Vérifié : …** ; un rappel local ou inconnu, **Non vérifié · envoi vers …**. Un client en boucle locale n’est pas vérifié d’office : n’autorisez que l’application que vous venez de lancer. Le nom enregistré est autodéclaré.
4. Sous **Espace de travail accessible en lecture**, choisissez l’espace voulu. **Lire les fichiers et dossiers** (`files.read`) est requis. **Voir votre forfait et votre stockage** (`account.read`) est facultatif si demandé : laissez-le désactivé sauf besoin des données d’usage du compte. Le consentement liste aussi les exclusions : modifier/partager/supprimer et ouvrir les autres espaces de travail ou Vault.
5. Choisissez **Autoriser** ou **Autoriser Claude/ChatGPT** pour un client reconnu, puis revenez au client initial pour terminer. **Refuser** abandonne l’autorisation. Le consentement expire après **10 minutes** : relancez une autorisation périmée depuis le client.

Ces valeurs de connexion ne constituent pas un schéma JSON utilisable tel quel dans tous les clients :

```text
Server URL: https://mcp.dosya.dev/mcp
Transport: Streamable HTTP
Authorization: OAuth through the browser
Required scope: files.read
Optional scope: account.read
Workspace: selected on the Dosya consent page
```

## Vérifier par un appel en lecture seule

Demandez au client d’exécuter **list_workspaces** avec les arguments vides `{}` et d’afficher l’ID et le nom renvoyés. `structuredContent.workspaces` ne doit identifier que l’espace autorisé. Cela vérifie la connexion sans lire le contenu d’un fichier. Si l’espace est incorrect, révoquez l’autorisation et recommencez. Ajouter un autre ID d’espace aux arguments ne peut élargir l’accès.

Au besoin, lancez ensuite **list_folder** avec `{"page":1,"per_page":5}`. Sans dossier, la racine accessible est utilisée ; un membre au périmètre restreint arrive à son ancrage autorisé. Comparez les noms à ceux affichés dans **Fichiers** dans dosya. Les pages ont **25 entrées** par défaut et acceptent **1–100** entrées. N’allez pas jusqu’à faire lire un contenu confidentiel au modèle pour prouver la connexion.

## Ce que le client peut recevoir

| Outil | Résultat/capacité |
| --- | --- |
| `list_workspaces` | ID et noms des espaces de travail autorisés. |
| `list_folder`, `search_files` | Dossiers/fichiers autorisés et pagination. Recherche par nom/requête, sans parcourir librement tous les comptes. |
| `get_file_info` | Nom, taille en octets, type, version actuelle, dossier/espace de travail et URL web, sans lire le contenu. |
| `read_file` | Texte extrait ou description d’image, métadonnées de source/version et curseur de continuation si tronqué. |
| `get_download_link` | URL valable **300 secondes** et `expires_in_seconds` pour télécharger l’original. Toute personne la détenant peut l’utiliser jusqu’à expiration. |
| `get_account_info` | Forfait et usage du stockage du compte, avec la portée facultative account.read. |
| `search`, `fetch` | Recherche par nom et texte documentaire compatibles avec la recherche, avec liens sources. |

Il y a **9 outils**, aucun pour écrire/importer/supprimer. Émettre un lien de téléchargement ou convertir du texte génère de l’activité d’accès/d’usage sans modifier les fichiers stockés. Le contenu lisible exposé au client peut entrer dans la conversation ou l’historique de l’IA selon ses paramètres. Une déconnexion n’efface pas les octets ou transcriptions déjà reçus. Gardez les URL signées hors des conversations et journaux publics.

## Limites, délais et nouvelle autorisation

Le forfait gratuit permet **100 lectures de fichiers** et **25 conversions d’images par connexion et par jour UTC**. Les forfaits payants n’ont pas de plafond quotidien MCP de lectures/images. La fréquence des requêtes, le trafic sortant de téléchargement et les autres limites API restent applicables. Listes et métadonnées ne lisent pas le texte. Chaque fenêtre de texte demandée peut compter, même extraite du cache. Les compteurs repartent à **00:00 UTC** : attendez la réinitialisation indiquée au plafond, sans réessayer en boucle.

La fenêtre de texte par défaut est de **100 000 caractères**. La conversion accepte normalement jusqu’à **26 214 400 octets (25 Mio)** avec un délai de **45 secondes**, modifiables par les paramètres de déploiement. Les fichiers trop grands ou non pris en charge peuvent se télécharger via get_download_link si autorisé. `read_file` renvoie `truncated`, `cursor`, `offset`, `total_chars`, `file_version` et les informations source. Continuez avec le curseur renvoyé. Si la version change, recommencez sans curseur : mêler des fenêtres de versions différentes est refusé.

Les jetons d’accès OAuth durent **1 heure** et le client les renouvelle. La connexion expire après **30 jours sans utilisation**, et au plus tard après **180 jours** au total, puis exige une nouvelle autorisation. Aucune session MCP persistante ne remplace cette autorisation OAuth. Bannissement, suppression du compte et changement de forfait sont vérifiés lors des appels. Perdre l’appartenance à l’espace bloque les accès suivants.

## Résoudre les erreurs d’autorisation et d’outils

| Réponse/état | Suite correcte |
| --- | --- |
| Le consentement ne s’ouvre pas | Vérifiez la prise en charge de HTTP distant/OAuth/DCR et l’accès réseau aux hôtes MCP et API. Une clé API ne remplace pas OAuth. |
| **Aucun de vos espaces de travail n’est lisible par cette application. Les espaces chiffrés de bout en bout ne peuvent pas être connectés.** | Utilisez un espace de travail ordinaire auquel votre appartenance vous donne accès, pas un espace chiffré. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Vérifiez expiration/révocation, puis relancez l’autorisation du client. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Attendez et réessayez. Une panne d’infrastructure diffère d’une autorisation révoquée. |
| Portée account.read absente | Accordez cette portée facultative à la nouvelle autorisation pour get_account_info. Les outils de fichiers utilisent files.read. |
| **Not visible to this connection.** | Vérifiez espace, périmètre du membre, rôle et état du fichier dans dosya. Ne testez pas l’ID d’un autre compte. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Réduisez les appels parallèles et attendez au moins la minute indiquée. |
| Refus de conversion/type/taille | Utilisez le lien pour télécharger l’original au besoin ou fournissez un document plus petit pris en charge. |
| Curseur de continuation invalide/périmé | Relancez read_file sans l’ancien curseur sur la version actuelle du fichier. |

## Déconnecter et changer d’espace de travail

Ouvrez **Paramètres → Applications d’IA connectées** dans dosya, trouvez la ligne exacte du client et de l’espace, puis cliquez sur **Déconnecter**. Retirez aussi le connecteur du client IA pour qu’il ne soit plus proposé. La révocation bloque les nouvelles validations, mais un jeton déjà validé peut fonctionner encore **60 secondes**, car les validations réussies sont en cache. La déconnexion n’efface ni les octets téléchargés, ni le texte exposé, ni les URL déjà émises.

Pour changer d’espace de travail, révoquez l’ancienne autorisation et reconnectez-vous avec le nouveau choix. Autoriser, refuser ou déconnecter l’application IA ne change pas le stockage des fichiers.

## Résultat attendu

Le client découvre les outils dosya en lecture seule. list_workspaces identifie l’autorisation voulue et une liste autorisée correspond à celle de l’application web. Vous pouvez examiner et révoquer cette connexion dans **Applications d’IA connectées**, sans clé API à gérer.

## Guides associés

- [Examiner les droits des applications IA](/integrations/ai-app-permissions)
- [Tester une opération MCP en lecture seule](/developers/mcp-test-read-only-operation)
