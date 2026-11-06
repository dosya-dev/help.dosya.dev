---
{
  "articleId": "hc-ai-app-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter une application IA à dosya",
  "summary": "Connectez un client IA à un espace de travail lisible, vérifiez sa destination et ses portées, puis contrôlez l’autorisation enregistrée avant d’utiliser des fichiers privés.",
  "category": "integrations",
  "articleSlug": "ai-app-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné localement le 14/10/2026 dans apps/web/src/pages/connect/ai.tsx ; apps/web/src/pages/profile/ai-apps.tsx ; apps/api/src/pages/authorize.ts ; apps/api/src/pages/api/oauth/consent.ts ; apps/api/src/pages/api/oauth/consent.unit.test.ts ; apps/api/src/lib/oauth/consent.ts ; apps/api/src/lib/oauth/consent.unit.test.ts ; apps/api/src/lib/oauth/server.ts ; apps/api/src/mcp-principal.ts ; apps/api/src/mcp-gateway.ts ; apps/api/src/lib/plans.ts et apps/api/src/lib/oauth/connections.ts. Interface du dépôt et contrats OAuth/de droits vérifiés sans requête d’autorisation en production ni identifiant réel.",
  "related": [
    "hc-ai-app-permissions",
    "hc-ai-app-disconnect",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "connecter une application IA",
    "connexion ChatGPT",
    "connexion Claude",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f45368bcff031d6289b9945c053429d53317fd0e5b2d36c5ad8f38de0858e5e5"
}
---
Un client IA se connecte à dosya par OAuth à `https://mcp.dosya.dev/mcp`. L’approbation accorde la lecture d’un espace de travail, sans donner votre mot de passe ni une clé API à l’application.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" alt="Schéma de connexion IA : demande du client, approbation de l’espace de travail et des portées, puis autorisation dosya enregistrée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Partez du client IA, autorisez un espace admissible dans dosya, puis examinez la ligne créée sous **Applications d’IA connectées**. <a class="workflow-map-full" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant la connexion

- Partez du client voulu et saisissez-y l’URL du serveur MCP dosya. Une simple visite dans le navigateur n’est pas une demande de connexion.
- Connectez-vous au compte dosya membre de l’espace cible. Le consentement dure **10 minutes**. S’il expire, recommencez depuis le client IA.
- Les jetons d’accès émis durent **1 heure**. Le renouvellement maintient la connexion uniquement si elle est utilisée au moins une fois tous les **30 jours**. Chaque autorisation exige une reconnexion après **180 jours** au maximum.
- Pour la première lecture, utilisez un fichier sans risque. Déconnecter ne supprime pas les copies déjà obtenues par une application externe.
- Un espace de travail ordinaire est proposé si vous en êtes membre. Les espaces chiffrés de bout en bout sont exclus, car le serveur ne peut lire leurs fichiers. L’approbation n’exige pas de forfait payant et ne contourne pas l’appartenance à l’espace.
- Le catalogue source accorde à chaque connexion gratuite **100 lectures de fichiers texte** et **25 conversions d’images** par jour UTC. Les valeurs actuelles des forfaits payants sont illimitées pour ces deux compteurs. Un changement de forfait est pris en compte à l’appel suivant.

## Étapes

1. Dans Claude, ChatGPT ou un autre client MCP, ajoutez `https://mcp.dosya.dev/mcp` comme serveur et lancez la connexion.
2. Connectez-vous à dosya si demandé. Si la page indique **Ce lien n’est pas valide**, revenez au client et recommencez, sans réutiliser ni modifier l’URL.
3. Lisez le badge d’identité. Claude et ChatGPT ne sont vérifiés que si le code d’autorisation revient à un nom d’hôte Claude ou ChatGPT reconnu. Un autre client distant affiche **Non vérifié · envoi vers _l’hôte_**. Un rappel en boucle locale avertit : **Vous accordez un accès à une application sur votre ordinateur.**
4. Sous **Espace de travail accessible en lecture**, choisissez l’espace voulu. Si un seul est admissible, dosya le sélectionne. S’il y en a plusieurs, **Autoriser** reste désactivé jusqu’au choix. Si aucun ne convient, la page indique **Aucun de vos espaces de travail n’est lisible par cette application. Les espaces chiffrés de bout en bout ne peuvent pas être connectés.**
5. Vérifiez les portées. **Rechercher et lire des fichiers dans _l’espace de travail_** est requis et ne peut être décoché. Si le client demande `account.read`, **Voir votre forfait et votre stockage** apparaît coché, mais facultatif : vous pouvez le décocher.
6. Confirmez les exclusions affichées : l’autorisation ne permet ni modification, ni partage, ni suppression, ni ouverture d’autres espaces de travail ou de Vault.
7. Sélectionnez **Autoriser _le nom de l’application_**. Pour abandonner sans autorisation, choisissez **Refuser**. dosya renvoie le résultat d’autorisation à l’hôte de rappel affiché.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de clé API dosya, système d’identifiants distinct des applications IA connectées par OAuth." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>L’approbation IA n’utilise pas ce formulaire de clé API. Gérez l’autorisation OAuth dans **Applications d’IA connectées**, sans créer ni exposer de secret API réutilisable. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client reprend après autorisation et ne peut trouver/lire que les fichiers de l’espace choisi. Ouvrez le menu du compte, choisissez **Profil**, puis **Applications d’IA connectées**. La ligne indique le client, l’espace, l’heure de connexion et les puces de droits, telles que **Lire les fichiers** et, si accordé, **Forfait et stockage**.

Lisez un élément non confidentiel. Tout fichier d’un autre espace de travail, d’un espace E2EE ou de Vault doit rester indisponible. Le connecteur n’a aucun droit d’écriture, de partage ou de suppression.

## Si la connexion échoue

- **Cette demande a expiré. Revenez à votre application d’IA et relancez la connexion.** indique que la demande de consentement valable dix minutes n’est plus utilisable.
- **Impossible de connecter l’application. Réessayez.** couvre une erreur inattendue du client ou du réseau. Recommencez depuis le client si une nouvelle tentative ne reprend pas la même demande.
- **Le serveur a renvoyé une destination inattendue** indique un hôte renvoyé différent de celui affiché avant approbation. Arrêtez et lancez une nouvelle connexion. Ne suivez pas une adresse de remplacement manuellement.
- Un `401` pendant le processus vous renvoie à la connexion dosya. L’approbation doit toujours venir du même utilisateur connecté qui a ouvert le consentement.
- Si la ligne ne peut être examinée, **Connected apps could not be loaded. Try again in a moment.** signale une erreur de liste, sans prouver l’absence d’autorisation.

## Guides associés

- [Examiner les droits des applications IA](/integrations/ai-app-permissions)
- [Déconnecter une application IA](/integrations/disconnect-ai-app)
- [Réagir à une activité suspecte](/account/suspicious-activity)
