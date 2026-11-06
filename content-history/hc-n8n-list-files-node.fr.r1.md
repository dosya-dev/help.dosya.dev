---
{
  "articleId": "hc-n8n-list-files-node",
  "locale": "fr",
  "revision": 1,
  "title": "Lister les fichiers dosya dans n8n",
  "summary": "Listez les fichiers d’un espace de travail ou dossier dosya avec les options précises de tri, limite et sous-dossiers, puis vérifiez les ID et les champs issus de la pagination.",
  "category": "integrations",
  "articleSlug": "n8n-list-files-node",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts et apps/n8n/test/actions.test.mts. Aucune liste de fichiers récupérée en production.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "nœud n8n de liste des fichiers",
    "détails des opérations d’un processus n8n",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f37d61294622b5e5b235a1f7759375f48391c0f13411636d8657e11c790c216b"
}
---
L’opération **File → Get Many** du nœud dosya liste la racine d’un espace de travail ou un dossier. Elle renvoie une liste à plat de fichiers. Les sous-dossiers peuvent être inclus sous forme de fiches de dossier, sans parcourir récursivement leur contenu.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir File Get Many, limiter les éléments renvoyés, décider d’inclure les sous-dossiers et vérifier des champs de sortie représentatifs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : choisir File Get Many, limiter les éléments renvoyés, décider d’inclure les sous-dossiers et vérifier des champs de sortie représentatifs. <a class="workflow-map-full" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ajoutez **dosya.dev**, choisissez **Resource: File** et **Operation: Get Many**, puis le **Workspace** prévu.
2. Choisissez **Folder** ou gardez **Workspace Root**. Le sélecteur de dossiers affiche des chemins complets, comme `Clients / Acme / Final`, pour distinguer les noms finaux identiques.
3. Laissez **Return All** désactivé pour un test limité et réglez **Limit** sur au moins 1. La valeur par défaut est 50. Le nœud récupère des pages API d’au plus 500 entrées et s’arrête à votre limite.
4. Sous **Options**, choisissez **Sort By** : **Newest First**, **Oldest First**, **Name**, **Largest First** ou **Smallest First**.
5. Activez **Include Subfolders in Output** seulement si la logique suivante attend des fiches avec `type: folder`. Cette option ne parcourt pas le contenu des sous-dossiers.
6. Exécutez une fois et comparez des valeurs représentatives de `id`, `name`, `size`, `mime_type`, `extension`, `version`, `workspace_id`, `folder_id`, `created_at` et `updated_at` avec dosya.

Avec **Return All** activé, le nœud suit la pagination des fichiers jusqu’à la dernière page indiquée par l’API. Il ne prend les sous-dossiers que dans la première réponse, car l’API répète leur liste complète à chaque page de fichiers.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Référence pour « Lister les fichiers dosya dans n8n » : présentation de l’intégration n8n de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Lister les fichiers dosya dans n8n » : présentation de l’intégration n8n de dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La sortie contient les fichiers de la racine d’espace de travail ou du dossier exactement choisi, dans l’ordre sélectionné. Elle s’arrête à la limite demandée sauf si Return All est activé, et inclut uniquement les fiches des sous-dossiers immédiats si vous le demandez.

Une sortie vide est valide si la portée choisie ne contient aucun fichier visible. L’absence d’espace de travail est rejetée avant la requête. En cas de refus d’accès, vérifiez la restriction de l’identifiant à un espace de travail, sa portée totale/lecture et le droit du propriétaire de la clé de voir les fichiers.

## Guides associés

- [Connecter dosya à n8n](/integrations/n8n-connect)
- [Créer un processus n8n](/integrations/n8n-workflow)
