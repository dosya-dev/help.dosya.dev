---
{
  "articleId": "hc-n8n-test-dosya-credential",
  "locale": "fr",
  "revision": 1,
  "title": "Tester un identifiant dosya dans n8n",
  "summary": "Créez et testez dans n8n un identifiant API dosya avec accès total, sans ancrage de dossier. Repérez les refus de portée et vérifiez le propriétaire et les espaces de travail accessibles.",
  "category": "integrations",
  "articleSlug": "n8n-test-dosya-credential",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts et apps/web/src/components/api-keys/create-key-dialog.tsx. Le comportement en production de « Tester un identifiant dosya dans n8n » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "tester un identifiant dosya n8n",
    "détails des opérations d’un processus n8n",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9644675e69bb8f452ebd21b4924e1754f8e9d01be59e287f12d5b2580d4626ef"
}
---
L’identifiant n8n stocke un seul champ secret, **API Key**, et l’envoie comme jeton au porteur à `https://api.dosya.dev`. Son test appelle `GET /api/me`. Même avec une réponse HTTP réussie, une clé en lecture seule peut ne pas satisfaire la règle du test.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : créer une clé API n8n, copier son secret affiché une seule fois, tester l’identifiant dosya.dev API et vérifier la liste Workspace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : créer une clé API n8n, copier son secret affiché une seule fois, tester l’identifiant dosya.dev API et vérifier la liste Workspace. <a class="workflow-map-full" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans dosya, ouvrez **Profil → Clés API** et choisissez **Créer une clé API**. Nommez la clé pour cette instance n8n.
2. Choisissez **Accès total**, autorisez REST/API et laissez l’ancrage de dossier vide. Restreignez la clé à un espace de travail si le processus ne doit pas accéder aux autres espaces dont son propriétaire est membre.
3. Générez la clé et copiez le secret complet affiché une seule fois. Ne saisissez pas votre mot de passe dosya dans n8n.
4. Dans Credentials de n8n, créez **dosya.dev API**, collez le secret dans **API Key** et lancez **Test connection**.
5. Traitez **This key is read-only. Uploads, folders and share links need a key with Full access scope.** comme un échec d’identification pour ce paquet, même si `/api/me` était lisible.
6. Ajoutez un nœud dosya, sélectionnez l’identifiant et ouvrez une liste Workspace. Confirmez que l’espace de travail attendu apparaît avant d’enregistrer le processus de production.

Une clé d’importation seule ne peut pas passer le test authentifié `/api/me`. Une clé avec ancrage de dossier ne convient pas à ce nœud REST : elle produit un 403 demandant une clé sans ancrage. La révocation ou l’expiration invalide les requêtes suivantes, même si n8n conserve l’identifiant.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Référence pour « Tester un identifiant dosya dans n8n » : présentation de l’intégration n8n de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Tester un identifiant dosya dans n8n » : présentation de l’intégration n8n de dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

n8n accepte l’identifiant, le nœud dosya charge l’espace de travail prévu et les écritures restent limitées par la restriction à un espace de travail de la clé et les droits du membre. Le secret reste masqué dans l’interface d’identification.

**dosya.dev did not accept the API key** indique une valeur mal saisie, expirée ou révoquée. Un message de portée exige une nouvelle clé avec accès total. Renommer l’identifiant n8n ne change pas ses droits.

## Guides associés

- [Connecter dosya à n8n](/integrations/n8n-connect)
- [Créer un processus n8n](/integrations/n8n-workflow)
