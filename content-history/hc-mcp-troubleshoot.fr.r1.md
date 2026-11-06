---
{
  "articleId": "hc-mcp-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Dépanner une connexion MCP dosya",
  "summary": "Distinguez transport MCP, OAuth, droits, visibilité de l’espace de travail, limites de requêtes et conversion des fichiers. Vérifiez avec un appel d’outil en lecture seule.",
  "category": "troubleshooting",
  "articleSlug": "mcp",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 14/10/2026 : apps/mcp/src/index.ts ; apps/mcp/src/server.ts ; apps/mcp/src/tools/result.ts ; apps/mcp/src/tools/read-file.ts ; apps/mcp/src/tools/list-folder.ts ; apps/api/src/mcp-gateway.ts ; apps/api/src/mcp-principal.ts ; apps/api/src/lib/oauth/consent.ts ; apps/api/src/lib/oauth/token-cache.ts ; apps/api/src/lib/oauth/connections.ts ; apps/web/src/pages/connect/ai.tsx ; apps/web/src/pages/profile/ai-apps.tsx. Aucun client MCP externe connecté. Preuves locales du dépôt uniquement, sans requête en production.",
  "related": [
    "hc-mcp-connect",
    "hc-ai-app-disconnect",
    "hc-contact-support"
  ],
  "keywords": [
    "erreur MCP dosya",
    "MCP OAuth non autorisé",
    "outils MCP absents",
    "fichier MCP invisible"
  ],
  "sourceRevision": 6,
  "sourceHash": "2f97b34c68469e20eb4172c5b31f7cbe2725319af10c5776a542566d17749fba"
}
---
Partez de l’erreur exacte et de la première étape bloquée. Si le client ne découvre pas le serveur, le problème vient du transport. S’il liste les outils sans pouvoir les appeler, vérifiez autorisation, droits, espace de travail, visibilité, quotas ou conversion. Se reconnecter à chaque erreur peut faire perdre un état utile et ne répare pas une panne temporaire du service.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-workflow-map-2026-10-14.webp" alt="Diagnostic MCP : découverte du serveur distant, OAuth, liste des outils, visibilité de l’espace de travail, puis vérification par un appel list_workspaces." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez un appel list_workspaces sans risque pour distinguer une autorisation valide d’un refus propre au fichier avant de demander au client d’en lire le contenu. <a class="workflow-map-full" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

L’URL du serveur est `https://mcp.dosya.dev/mcp`, avec le transport distant HTTPS **Streamable HTTP** et OAuth dans le navigateur. Ne configurez ni `/sse`, ni commande stdio locale, ni clé API `dos_…`, ni jeton mobile, ni mot de passe dosya.

Le client doit gérer la découverte OAuth, le code d’autorisation avec PKCE, l’enregistrement dynamique du client et le transport distant. Un mode n’acceptant qu’une commande locale ou un en-tête au porteur statique ne peut autoriser l’accès dosya. Vérifiez que le forfait du client ou l’administrateur de l’organisation permet les connecteurs distants.

À l’ouverture du consentement, vérifiez le compte, la destination de rappel et **Espace de travail accessible en lecture**. **Lire les fichiers et dossiers** (`files.read`) est requis. **Voir votre forfait et votre stockage** (`account.read`) est facultatif et ne sert qu’à `get_account_info`. La transaction de consentement expire après 10 minutes. Relancez-la depuis le client si la page est restée ouverte plus longtemps.

## Choisissez la correction selon le message renvoyé

| Message ou symptôme | Signification et action |
| --- | --- |
| La page de consentement ne s’ouvre jamais | Revérifiez l’URL exacte du serveur, la prise en charge HTTP distant/OAuth et l’accès réseau à `mcp.dosya.dev` et `api.dosya.dev`. Une clé API ne remplace pas ce transport. |
| **Aucun de vos espaces de travail n’est lisible par cette application. Les espaces chiffrés de bout en bout ne peuvent pas être connectés.** | Rejoignez ou sélectionnez un espace de travail ordinaire lisible. Vault et les espaces chiffrés sont volontairement exclus du connecteur. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Le jeton d’accès ou l’autorisation est invalide, a expiré ou fait l’objet d’une révocation. Lancez une nouvelle autorisation dans le client. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Gardez l’autorisation et réessayez au rétablissement du service. Une nouvelle autorisation ne répare pas cette panne de dépendance. |
| Le client liste les outils, mais `get_account_info` est refusé | Renouvelez l’autorisation avec `account.read` uniquement si les informations de forfait ou de stockage sont utiles. Les outils de fichiers utilisent toujours `files.read`. |
| **Not visible to this connection.** | Vérifiez dans dosya l’espace de travail choisi, l’appartenance actuelle, la restriction de dossier, le rôle, l’état masqué ou verrouillé et l’ID actuel du fichier. Un autre ID d’espace de travail en argument n’élargit pas l’autorisation. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Arrêtez les appels parallèles et attendez au moins la minute indiquée avant de réessayer. Se reconnecter n’ajoute aucun quota. |
| Le quota de lectures ou d’images du jour est épuisé | Les connexions gratuites ont 100 lectures de fichiers et 25 conversions d’images par jour UTC. Attendez 00:00 UTC ou utilisez un forfait payant adapté. Les appels de métadonnées et de listes sont distincts. |
| Le curseur de continuation est invalide ou périmé | Relancez `read_file` sans curseur, sur la version actuelle du fichier. Les fenêtres de versions différentes ne peuvent pas être combinées. |

## Résultat attendu

Demandez au client d’exécuter `list_workspaces` avec `{}`. Une réponse correcte identifie exactement l’espace de travail fixé au consentement. Si ce n’est pas le bon, ouvrez **Paramètres → Applications d’IA connectées** dans dosya, déconnectez la ligne exacte du client et de l’espace de travail, puis autorisez à nouveau avec le bon choix.

Exécutez ensuite `list_folder` avec `{"page":1,"per_page":5}`, sans ID de dossier. La page contient 25 éléments par défaut et peut en contenir de 1 à 100. Pour un membre au périmètre restreint, la liste commence à son ancrage autorisé. Comparez les noms à ceux de la vue des fichiers dosya du même compte, sans demander au modèle de lire un fichier confidentiel.

dosya expose actuellement neuf outils en lecture seule. MCP n’a aucun outil d’importation, de modification, de partage ou de suppression. Si aucun outil n’apparaît après OAuth, supprimez puis rajoutez la définition du connecteur ou actualisez leur découverte. Élargir les droits sur les fichiers ne crée pas d’outils d’écriture inexistants.

## Diagnostiquez la lecture des fichiers et les liens de téléchargement

`read_file` peut renvoyer des fenêtres de texte de 100 000 caractères maximum par défaut. La conversion accepte normalement les fichiers source pris en charge jusqu’à 26 214 400 octets (25 Mio), avec un délai maximal de 45 secondes. Les paramètres de déploiement peuvent réduire ces limites. Pour un fichier trop volumineux ou dont le format n’est pas pris en charge, utilisez les métadonnées ou `get_download_link` si l’accès est permis.

L’URL générée du fichier original reste valable 300 secondes. Quiconque la possède peut télécharger jusqu’à son expiration : ne la copiez pas dans des journaux publics ni des messages d’assistance. Émettre un lien ou convertir le contenu peut créer une activité d’accès ou d’usage, même si le connecteur ne modifie pas les fichiers stockés.

Les jetons d’accès OAuth durent une heure et le client doit les renouveler. Réautorisez la connexion après 30 jours sans usage ou 180 jours au total. L’appartenance, l’état du compte et le forfait sont revérifiés lors des appels. La déconnexion peut prendre jusqu’à 60 secondes pour un jeton déjà accepté par le cache de validation. Elle ne peut effacer les contenus, transcriptions ou URL de téléchargement déjà reçus par l’application externe.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Boîte de restrictions de clé API dosya, montrée uniquement pour distinguer les identifiants API de l’autorisation OAuth nécessaire à MCP." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>MCP n’utilise pas le formulaire de clé API illustré ici. Retirez toute clé API collée dans le client et relancez la connexion OAuth. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Transmettez des éléments sans secrets à l’assistance

Si `list_workspaces` échoue encore, relevez nom et version du client, URL du serveur, heure approximative et fuseau, étape atteinte, message exact sans secret et présence du consentement dans **Applications d’IA connectées**. Excluez de la demande les jetons au porteur, codes d’autorisation, URL de téléchargement signées et contenus des fichiers.

## Guides associés

- [Connecter MCP](/developers/mcp-connect)
- [Déconnecter une application IA](/integrations/disconnect-ai-app)
- [Contacter l’assistance](/troubleshooting/contact-support)
