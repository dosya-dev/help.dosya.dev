---
{
  "articleId": "hc-n8n-create-credential",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un identifiant dosya dans n8n",
  "summary": "Créez une clé REST dédiée avec accès total, enregistrez son secret affiché une seule fois dans n8n et résolvez les erreurs précises du test d’identifiant sans exposer votre mot de passe.",
  "category": "integrations",
  "articleSlug": "n8n-create-credential",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts, apps/n8n/README.md, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts, apps/api/src/lib/api-key-limits.ts et apps/api/src/lib/kv-cache.ts. Tests simulés du paquet, contrats d’identification et cache de révocation vérifiés. Aucune clé créée ni appel à l’API de production.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "créer un identifiant n8n",
    "automatisation Zapier et n8n",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fc96c4d0239d32c1e9e72775f082d00afc00e288f48fc955a0f0368c60c4bef"
}
---
Le nœud communautaire dosya exige un seul champ d’identification : **API Key**. Il stocke le jeton `dos_…` d’une clé API dosya comme valeur de mot de passe, l’envoie via `Authorization: Bearer` uniquement à `https://api.dosya.dev` et le teste avec `GET /api/me`.

<figure class="help-screenshot"><a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp"><img src="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp" alt="Processus d’identification : générer une clé REST dosya dédiée, puis l’enregistrer et la tester comme identifiant dosya.dev API dans n8n." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Créez la clé dans dosya, copiez sa valeur affichée une seule fois et collez-la dans l’unique champ secret de l’identifiant n8n. <a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de créer l’identifiant

- Installez ou sélectionnez d’abord le nœud communautaire `n8n-nodes-dosya`. Le paquet du dépôt est en version **0.1.1**, compilé et testé avec n8n **2.42** (`n8n-workflow` 2.42.4) et Node.js **22**.
- Utilisez une clé distincte nommée pour n8n, afin que sa rotation n’interrompe aucun autre outil. Le forfait gratuit autorise **3** clés API par utilisateur. Tous les comptes ont un plafond absolu de **20**, et les clés expirées comptent jusqu’à leur révocation.
- Préparez le stockage chiffré des identifiants de n8n avant de générer le jeton. dosya n’affiche la clé API complète qu’une fois.
- Le nœud actuel exige **Accès total** pour toutes ses opérations. Une clé en lecture seule peut s’authentifier mais ne satisfait pas la règle du test. Une clé d’importation seule ne peut ni passer le test du compte ni effectuer de lecture.

## Étapes

1. Dans dosya, ouvrez le menu du compte, sélectionnez **Profil**, puis **Clés API** et **Créer une clé API**.
2. Saisissez un nom explicite dans **À quoi sert-elle ?**, par exemple `n8n production uploads`. Sa longueur maximale est de **64 caractères**.
3. Sous **Que peut-elle faire ?**, choisissez **Accès total**. Sous **Restrictions et expiration**, réglez **Protocoles** sur **Uniquement les protocoles choisis** et cochez **API REST**.
4. Vous pouvez sélectionner un **Espace** pour y restreindre l’identifiant. Laissez l’ancrage de dossier vide : les clés ainsi restreintes sont acceptées uniquement par WebDAV et S3. Le nœud REST n8n les refusera.
5. Définissez une expiration et les limites d’IP, d’horaires ou d’usage que l’hôte n8n peut respecter. Une restriction à un espace de travail limite la clé sans élargir les droits du propriétaire au-delà de son rôle.
6. Sélectionnez **Générer la clé**, copiez le jeton complet dans la boîte de dialogue **est prête** et conservez-le en privé avant de choisir **Terminer**.
7. Dans n8n, créez un identifiant de type **dosya.dev API**. Collez le jeton dans **API Key**. N’y saisissez jamais le mot de passe de votre compte dosya.
8. Enregistrez l’identifiant et lancez son test n8n. Il appelle immédiatement `https://api.dosya.dev/api/me` et envoie la version du nœud dans son `User-Agent`.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Présentation Zapier de dosya distinguant sa configuration de l’identifiant dosya.dev API requis par le nœud communautaire n8n." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Cet écran Zapier ne crée pas de secret n8n. Pour n8n, générez la clé REST dans le Profil et enregistrez-la dans un identifiant **dosya.dev API**. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

n8n confirme la réussite du test et l’identifiant enregistré est disponible pour les nœuds dosya. Le test prouve que la clé est acceptée avec accès total. Il ne prouve pas que chaque espace de travail, dossier, limite de forfait ou rôle de membre autorise une action ultérieure.

Dans dosya, la ligne de la clé affiche son nom, **Accès total**, **API REST**, sa portée, son expiration et sa dernière utilisation. n8n stocke le secret. dosya ne conserve qu’un identifiant partiel et ne peut plus afficher le jeton complet.

## Erreurs précises et corrections

| Résultat | Correction |
| --- | --- |
| **This key is read-only. Uploads, folders and share links need a key with Full access scope.** | Créez une clé de remplacement avec accès total. Modifier n8n n’élargit pas les droits de la clé existante. |
| **dosya.dev did not accept the API key** | Vérifiez si le jeton est tronqué, révoqué ou expiré. Remplacez-le si sa valeur affichée une seule fois est perdue. |
| **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** | Recréez-la sans ancrage de dossier. Une restriction à un espace de travail est compatible avec ce nœud. |
| **The free plan allows 3 API keys. Delete one or upgrade for more.** | Révoquez une clé inutilisée ou expirée avant d’en générer une autre. |
| **Maximum of 20 API keys reached** | Retirez un identifiant obsolète de la liste du compte. |
| **Name must be 64 characters or less** | Raccourcissez le nom dans **À quoi sert-elle ?** et soumettez à nouveau. |

La révocation est irréversible. Une vérification de clé API réussie peut rester en cache jusqu’à **5 minutes**, dont **30 secondes** en mémoire dans l’instance isolée. Créez et validez d’abord la clé de remplacement, mettez à jour les processus concernés, révoquez l’ancienne clé et retestez après cinq minutes. Si un jeton apparaît dans des journaux, captures ou données de processus, remplacez-le au lieu de vous fier à la suppression de la copie exposée.

## Guides associés

- [Connecter Zapier](/integrations/zapier)
- [Connecter n8n](/integrations/n8n-connect)
