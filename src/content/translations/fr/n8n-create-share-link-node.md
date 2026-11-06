---
{
  "articleId": "hc-n8n-create-share-link-node",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un lien de partage dosya dans n8n",
  "summary": "Configurez Share Link Create de dosya pour un fichier ou dossier, définissez l’expiration et les options d’accès, puis vérifiez les champs du lien public renvoyé.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link-node",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts et apps/api/src/lib/share/create.ts. Aucun lien ni aucune exécution n8n créés en production.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "nœud n8n de création de lien de partage",
    "détails des opérations d’un processus n8n",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "473211d190316f5661a7d03d856e0a72cdadb75a7e7766e601cc32769d4e43e3"
}
---
Utilisez le nœud communautaire **dosya.dev** avec **Resource: Share Link** et **Operation: Create**. Chaque exécution réussie crée un lien public. Testez donc avec un élément contrôlé et examinez la fiche renvoyée avant d’activer les nouvelles tentatives.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : ajouter Share Link Create, fournir un ID stable, régler l’expiration et View Only, puis tester l’URL sans connexion au compte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : ajouter Share Link Create, fournir un ID stable, régler l’expiration et View Only, puis tester l’URL sans connexion au compte. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ajoutez un nœud **dosya.dev** pour **Share Link → Create**, puis choisissez un identifiant **dosya.dev API** testé.
2. Sous **Share**, choisissez **File** ou **Folder**. Fournissez un ID `file_…` ou `fld_…` issu d’un nœud précédent. **Workspace** est facultatif si l’ID est saisi directement et ne limite que les listes des sélecteurs.
3. Ouvrez **Options**. Si nécessaire, saisissez un code d’au moins 8 caractères dans **Access Code**. Ce code destinataire n’est pas le mot de passe du compte dosya.
4. Définissez **Expires In Days**. `0` omet la valeur et utilise le réglage par défaut de l’espace de travail. Le forfait gratuit plafonne les liens à 7 jours. Activez **View Only** pour demander un aperçu sans téléchargement.
5. Exécutez une fois et examinez `id`, `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` et `created_at`.
6. Ouvrez `url` dans un navigateur déconnecté du compte, saisissez le code s’il est configuré et vérifiez le fichier ou dossier attendu avant de transmettre l’URL à un autre nœud.

Le rôle dans l’espace de travail doit autoriser la création de liens de partage et la clé doit avoir l’accès total. REST refuse les clés avec ancrage de dossier, réservées à WebDAV et S3. Un compte gratuit peut avoir cinq liens actifs. Si l’API renvoie `share_free_link_limit`, révoquez un lien ou attendez son expiration avant d’en créer un autre.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Référence pour « Créer un lien de partage dosya dans n8n » : présentation de l’intégration n8n de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Créer un lien de partage dosya dans n8n » : présentation de l’intégration n8n de dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le nœud renvoie une fiche de lien créée par le serveur pour la cible prévue, avec expiration et accès effectifs. Le test public n’atteint que ce fichier ou dossier, et le processus n’expose ni clé API ni code d’accès dans sa sortie ordinaire.

Le contrôle de longueur du code d’accès a lieu avant toute requête et affiche **The access code is shorter than 8 characters** en cas d’échec. **No folder selected** indique une cible Folder résolue en racine ou valeur vide. Après **Could not reach dosya.dev**, examinez d’abord les liens existants : une réponse ambiguë peut suivre une création réussie.

## Guides associés

- [Connecter dosya à n8n](/integrations/n8n-connect)
- [Créer un processus n8n](/integrations/n8n-workflow)
