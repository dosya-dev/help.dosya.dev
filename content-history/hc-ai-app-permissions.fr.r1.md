---
{
  "articleId": "hc-ai-app-permissions",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les droits des applications IA",
  "summary": "Interprétez les contrôles de consentement IA, limitez l’autorisation à un espace de travail lisible, retirez l’accès facultatif au compte et refusez les destinations de rappel suspectes.",
  "category": "integrations",
  "articleSlug": "ai-app-permissions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné localement le 14/10/2026 dans apps/web/src/pages/connect/ai.tsx ; apps/web/src/lib/ai-brands.ts ; apps/api/src/lib/oauth/consent.ts ; apps/api/src/lib/oauth/consent.unit.test.ts ; apps/api/src/lib/oauth/server.ts ; apps/api/src/lib/oauth/server.unit.test.ts ; apps/api/src/pages/api/oauth/consent.ts ; apps/api/src/pages/api/oauth/consent.unit.test.ts ; apps/api/src/mcp-principal.ts ; apps/api/src/mcp-gateway.ts ; apps/api/src/lib/plans.ts et apps/web/src/pages/profile/ai-apps.tsx. Code local et contrats des tests unitaires examinés, sans décision OAuth soumise en production.",
  "related": [
    "hc-ai-app-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "portées des applications IA",
    "portée de lecture des fichiers",
    "accès au compte",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1043645b4967ed0a1911980cb138a663ce06d188792e51aff74dc5821dbe17ef"
}
---
Le consentement fixe la limite appliquée à une connexion IA. dosya ne reconnaît que `files.read` et `account.read`, lie l’autorisation à un espace de travail et écarte les portées demandées inconnues.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" alt="Schéma de revue des droits : badge de rappel, choix d’espace de travail, portée de lecture de fichiers requise et portée de compte facultative." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez d’abord la destination, choisissez l’espace de travail et ne gardez que l’accès facultatif réellement nécessaire au client. <a class="workflow-map-full" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Sens de chaque contrôle

| Contrôle de consentement | Accès accordé |
| --- | --- |
| **Espace de travail accessible en lecture** | Limite l’identité du connecteur à cet unique ID d’espace de travail. Les autres espaces et Vault restent hors autorisation. |
| **Rechercher et lire des fichiers dans _l’espace de travail_** | Portée requise `files.read`. Elle permet découverte et lecture : dosya ne propose pas de connexion sans elle. |
| **Voir votre forfait et votre stockage** | `account.read` facultatif, pour lire forfait et stockage. Décochez si la tâche n’exige que les fichiers. |
| **Autoriser _le nom_** | Approuve la destination affichée et les portées choisies. |
| **Refuser** | Termine la demande par un refus, sans autorisation utilisable. |

La page précise deux exclusions permanentes : le connecteur ne peut modifier, partager ni supprimer du contenu, ni ouvrir un espace non choisi ou les données Vault. Le rôle dans l’espace peut déjà réduire les fichiers visibles. OAuth n’élargit jamais les droits du membre.

## Étapes

1. Comparez l’identité de l’application à l’action que vous venez de lancer. Le badge **Vérifié :** dépend du nom d’hôte de rappel exact, pas du nom autodéclaré. dosya reconnaît actuellement `claude.ai`, `claude.com`, `chatgpt.com` et `chat.openai.com` pour vérifier la marque.
2. **Non vérifié · envoi vers _l’hôte_** indique la destination. N’approuvez que si cet hôte appartient au client configuré volontairement. Pour un rappel localhost, ne continuez que si l’application locale prévue est bien en attente d’accès.
3. Examinez **Espace de travail accessible en lecture**. Le menu liste les espaces non E2EE dont vous êtes membre et qui sont admissibles. Choisir un espace ne vous en rend pas membre et ne change pas votre rôle.
4. Gardez **Rechercher et lire des fichiers dans _l’espace de travail_** sélectionné. Le serveur de ressource exige ce droit et l’ajoute toujours, même si le client l’a omis.
5. Déterminez si le client a besoin d’informations de compte. Sinon, décochez **Voir votre forfait et votre stockage**. Les portées facultatives ne sont accordées que si le client les demande, que la page les propose et que vous les laissez sélectionnées.
6. Lisez **L’accès est accordé à _l’hôte_** et l’adresse e-mail connectée en bas. Si l’un des deux est inattendu, choisissez **Refuser**, fermez la demande du client et examinez la situation avant de réessayer.
7. Après approbation, ouvrez **Profil → Applications d’IA connectées**. Comparez l’espace et les puces à votre décision. Les puces sont **Lire les fichiers** et **Forfait et stockage**.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de protocole, d’espace et d’expiration de clé API, sans effet sur un consentement OAuth IA." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Ces restrictions de clé API concernent des identifiants développeur réutilisables. Le consentement IA accorde un accès en lecture seule, limité à l’espace choisi, et se gère dans **Applications d’IA connectées**. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La connexion enregistrée nomme exactement un espace et affiche toujours **Lire les fichiers**. **Forfait et stockage** n’apparaît que si vous avez approuvé `account.read`. Une lecture dans l’espace choisi réussit. Écrire, partager, supprimer, examiner un autre espace de travail ou accéder à un espace E2EE est hors des droits du connecteur.

L’approbation est révocable par déconnexion. Cela bloque les usages ultérieurs du jeton, sans effacer le contenu des fichiers ou les informations de compte déjà reçus. Les limites gratuites sont séparées par autorisation : **100 lectures de texte** et **25 conversions d’images**, remises à zéro à minuit UTC. Les forfaits payants laissent actuellement ces deux compteurs illimités par défaut.

## Refuser ou rétablir l’accès sans risque

- Choisissez **Refuser** si l’hôte de rappel, le client, l’adresse e-mail connectée ou l’espace ne correspondent pas à votre attente.
- **Aucun de vos espaces de travail n’est lisible par cette application. Les espaces chiffrés de bout en bout ne peuvent pas être connectés.** indique qu’aucun choix du compte n’est admissible. Sortir des données d’un espace E2EE pour satisfaire un connecteur change leur périmètre de sécurité.
- Si **Autoriser** est indisponible, choisissez un espace. Le bouton reste désactivé tant que cette valeur est vide.
- Un consentement expiré renvoie `410` et la page demande de recommencer. La demande valable dix minutes ne peut être prolongée ni réutilisée.
- Les portées inconnues ne sont ni affichées ni accordées. Si un client prétend avoir un droit absent de l’écran, déconnectez-le depuis sa ligne et traitez cela comme un problème du client externe.

## Guides associés

- [Connecter une application IA](/integrations/ai-app-connect)
- [Choisir les droits de clé API](/developers/api-key-scopes)
