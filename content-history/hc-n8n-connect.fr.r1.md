---
{
  "articleId": "hc-n8n-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter dosya à n8n",
  "summary": "Installez le nœud communautaire dosya actuel, ajoutez un identifiant REST dédié et vérifiez l’accès à l’espace de travail avant d’activer l’automatisation des fichiers.",
  "category": "integrations",
  "articleSlug": "n8n-connect",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/package.json, apps/n8n/README.md, apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/methods.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/pages/api/me/api-keys/index.ts et apps/api/src/pages/api/me/api-keys/[id].ts. Contrats du paquet, requêtes simulées et invalidation du cache des clés API examinés localement. Ni disponibilité dans le registre public, ni instance n8n de production, ni API dosya en service interrogées.",
  "related": [
    "hc-api-key-scopes",
    "hc-zapier-connect"
  ],
  "keywords": [
    "connexion n8n dosya",
    "identifiant n8n",
    "nœud n8n",
    "importation de fichier"
  ],
  "sourceRevision": 6,
  "sourceHash": "e85eed11a23be8f11e4d33ba869d3aedd69500b1683553398ea6da17a44137bf"
}
---
Le paquet communautaire `n8n-nodes-dosya` relie n8n à dosya via l’API REST. Il peut importer, télécharger et lister des fichiers, créer ou réutiliser des dossiers et créer des liens de partage de fichiers ou de dossiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" alt="Connexion n8n : installation du nœud communautaire, création d’une clé REST dosya, validation de l’identifiant et test limité de l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Installez le paquet dans n8n, enregistrez un identifiant dosya dédié et vérifiez les limites exactes de l’espace de travail avec une opération sans risque. <a class="workflow-map-full" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Prérequis et limites

- Le paquet du dépôt est `n8n-nodes-dosya` en version **0.1.1**. Il cible n8n **2.42** avec Node.js **22**. L’installation de nœuds communautaires reste soumise à la politique de votre déploiement n8n.
- Le nœud utilise une clé API dosya, jamais votre mot de passe dosya. Pour les cinq opérations actuelles, choisissez **Accès total**, incluez le protocole **API REST** et laissez **Accès aux dossiers** non défini. Une restriction à un espace de travail est possible.
- L’adhésion et le rôle du propriétaire de la clé dans l’espace de travail s’appliquent toujours. La portée d’accès total n’autorise pas une action interdite au membre.
- Les opérations actuelles sont **File: Upload**, **File: Download**, **File: Get Many**, **Folder: Create** et **Share Link: Create**. Cette version ne propose ni déclencheur dosya, ni suppression, déplacement, renommage, synchronisation ou demande de fichiers.
- dosya applique les limites du forfait et de l’espace de travail. Les valeurs par défaut du forfait gratuit dans le code sont **5 Go** de stockage, **100 Go** de trafic sortant quotidien, au plus **5 liens de partage actifs** et une expiration plafonnée à **7 jours**. Les limites par espace de travail ou fichier peuvent être plus strictes.

## Étapes

1. Dans une instance n8n auto-hébergée autorisant les paquets communautaires, ouvrez **Settings → Community Nodes → Install**.
2. Saisissez `n8n-nodes-dosya` et confirmez l’installation. Le sélecteur de nœuds doit ensuite proposer **dosya.dev**, et celui des identifiants **dosya.dev API**.
3. Dans dosya, ouvrez **Profil → Clés API → Créer une clé API**. Nommez la clé pour cette instance n8n, choisissez **Accès total**, limitez **Protocoles** à **API REST** et, si besoin, restreignez-la à un espace de travail.
4. Générez la clé et copiez le secret affiché une seule fois. N’ajoutez pas d’ancrage de dossier : l’API rejette les clés ainsi restreintes hors WebDAV et S3.
5. Dans n8n, créez un identifiant **dosya.dev API** et collez le jeton dans **API Key**. L’enregistrement le teste via `GET https://api.dosya.dev/api/me`.
6. Créez un processus temporaire et ajoutez un nœud **dosya.dev**. Choisissez l’identifiant enregistré, **File** pour **Resource** et **Get Many** pour **Operation**.
7. Sous **Workspace**, choisissez **From List** et le nom voulu. Choisissez **Workspace Root** sous **Folder**, laissez **Return All** désactivé et définissez **Limit** sur une petite valeur, comme `1`.
8. Exécutez le nœud. Comparez les champs `workspace_id`, `folder_id`, `id`, `name` et `type` renvoyés à l’élément sans risque attendu avant d’ajouter une écriture.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page de configuration Zapier de dosya, distincte de l’installation du nœud communautaire n8n et de son processus d’identification." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapier utilise cette page d’intégration dosya. Le nœud dosya s’installe dans n8n depuis Community Nodes et s’authentifie avec l’identifiant **dosya.dev API** décrit plus haut. <a href="/screenshots/zapier-setup-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le test de l’identifiant réussit et l’essai **Get Many** renvoie au plus le nombre d’éléments choisi depuis la racine sélectionnée. Le nœud ne reçoit que les ressources accessibles au propriétaire de la clé, selon sa restriction à un espace de travail et son rôle.

Les sélecteurs de ressources proposent **From List** et **By ID**. Les ID commencent par `ws_` pour les espaces de travail, `fld_` pour les dossiers et `file_` pour les fichiers. Les dossiers affichent des chemins tels que `Clients / Acme / Final`. Sans texte, la recherche liste les fichiers racine les plus récents. Avec du texte, elle parcourt tout l’espace de travail choisi par pages de **50**.

## Diagnostiquez un échec de connexion

- **dosya.dev did not accept the API key** indique que le jeton peut être incomplet, expiré ou révoqué. Remplacez l’identifiant n8n enregistré par un secret valide affiché une seule fois.
- **This key is read-only. Uploads, folders and share links need a key with Full access scope.** apparaît au test d’un identifiant en lecture seule, même si `GET /api/me` l’a authentifié.
- Un `403` mentionnant **api surface** indique que la clé exclut REST. Générez une clé incluant **API REST**.
- Un `403` indiquant **anchored at a folder** exige une clé sans ancrage de dossier. Pour cibler un dossier, sélectionnez-le dans le nœud.
- **No workspace selected** est une erreur de validation n8n. Choisissez un espace de travail dans la liste ou saisissez son identifiant `ws_…`.
- Un espace de travail absent peut indiquer une clé restreinte à un autre espace ou un propriétaire non membre. Un test d’identifiant réussi ne garantit pas l’accès à tous les espaces de travail.
- Pour un `429`, le client se limite à **3 tentatives** si `Retry-After` vaut **30 secondes ou moins**. Un délai plus long est signalé à l’exécution au lieu de faire attendre la tâche sans indication.

Supprimer le paquet n8n ne révoque pas sa clé dosya. La révocation est définitive, mais une validation réussie déjà en cache peut rester acceptée jusqu’à **5 minutes**. Recensez les processus concernés avant la rotation, puis retestez après ce délai.

## Guides associés

- [Choisir les droits d’une clé API](/developers/api-key-scopes)
- [Connecter Zapier](/integrations/zapier)
