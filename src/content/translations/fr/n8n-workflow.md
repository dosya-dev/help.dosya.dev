---
{
  "articleId": "hc-n8n-workflow",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un processus n8n sûr pour les fichiers",
  "summary": "Configurez une opération dosya avec ses libellés réels, testez les données de fichiers renvoyées et tenez compte des versions importées, délais de reprise et liens de partage en double.",
  "category": "integrations",
  "articleSlug": "n8n-workflow",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts, apps/n8n/examples/01-archive-gmail-attachments.json, apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/examples/03-create-client-folder.json et apps/n8n/README.md. Comportement du nœud et tests HTTP simulés vérifiés localement. Aucun processus activé, aucun fichier ni lien de partage créé en production.",
  "related": [
    "hc-n8n-connect",
    "hc-webhook-events",
    "hc-upload-files"
  ],
  "keywords": [
    "processus n8n",
    "automatisation des fichiers",
    "importation n8n",
    "importation de fichier"
  ],
  "sourceRevision": 6,
  "sourceHash": "54985d53004fb4f869e195055a9099d5ec502b6080774bd1f1d51e7a120b8f31"
}
---
Construisez un processus dosya autour d’une opération explicite et examinez une exécution manuelle avant l’activation. Le nœud communautaire propose des actions, mais pas de déclencheur dosya. Le processus commence donc par un déclencheur n8n ou une application en amont.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" alt="Automatisation sûre des fichiers par n8n : sortie du déclencheur, cible dosya, essai manuel, examen de la sortie et activation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Avec une entrée jetable, vérifiez la correspondance du champ binaire, la destination et l’effet produit avant de laisser le déclencheur agir sans surveillance. <a class="workflow-map-full" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choisissez l’opération avec soin

| Ressource et opération | Entrée et effet |
| --- | --- |
| **File → Upload** | Lit un champ binaire entrant, `data` par défaut, et le stocke dans les **Workspace** et **Folder** choisis. Un fichier de même nom dans ce dossier reçoit une nouvelle version. |
| **File → Download** | Utilise un ID de fichier choisi ou fourni par un champ et écrit les octets dans **Output Data Field Name** pour les nœuds suivants. |
| **File → Get Many** | Liste un dossier ou **Workspace Root**. **Return All** parcourt les pages. Sinon, **Limit** vaut `50` par défaut. |
| **Folder → Create** | Crée le dossier nommé sous **Parent Folder** ou renvoie celui qui existe. Le remplacement facultatif des barres obliques garde un nom tel que `A/B` dans un seul dossier. |
| **Share Link → Create** | Crée un lien public de fichier ou de dossier, avec, en option, une expiration, un code d’accès d’au moins **8 caractères** et **View Only**. Chaque appel réussi crée un autre lien. |

Utilisez **From List** pour une destination fixe. Utilisez **By ID** ou une expression si un nœud précédent fournit l’ID : il est plus stable qu’un nom d’affichage.

## Étapes

1. Créez un processus n8n avec un déclencheur manuel ou propre à une application. Récupérez un élément jetable pour voir ses champs JSON et binaires.
2. Ajoutez **dosya.dev**, choisissez **Resource** et **Operation**, puis l’identifiant dédié **dosya.dev API**.
3. Choisissez **Workspace** et le **Folder** de destination. Sans dossier choisi, ou avec **Workspace Root**, la cible est la racine. Pour télécharger ou partager, un ID cible fourni par un champ suffit. **Workspace** sert seulement à parcourir leurs sélecteurs.
4. Pour **Upload**, examinez l’onglet **Binary** du nœud précédent et saisissez le nom du champ dans **Input Data Field Name**. Les valeurs courantes sont `data` et des noms de pièces jointes Gmail comme `attachment_0`. Laissez **File Name** vide pour garder le nom entrant, ou définissez un remplacement voulu.
5. Exécutez uniquement le nœud dosya. Examinez sa sortie avant de relier les étapes suivantes. L’importation renvoie `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` et `upload_method`.
6. Ajoutez un branchement ou un processus d’erreur pour les refus. Excluez identifiants et contenu des fichiers des messages d’erreur. Gardez le statut HTTP, le message dosya et l’ID d’exécution n8n.
7. Ne testez la même entrée une seconde fois qu’après avoir examiné les règles d’effets ci-dessous. Confirmez le résultat dans le dossier dosya prévu, puis activez le processus.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Écran de configuration Zapier de dosya, distinct des contrôles Resource et Operation utilisés dans un nœud dosya n8n." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Cette capture concerne Zapier. Créez le processus n8n dans son éditeur avec un nœud **dosya.dev** et vérifiez sa sortie dans le compte rendu d’exécution. <a href="/screenshots/zapier-setup-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’exécution manuelle modifie uniquement la destination choisie et renvoie des identifiants utilisables dans les étapes suivantes. Pour une importation, `hash_verified: true` confirme que dosya a vérifié le SHA-256 fourni. `is_new_version: true` signale une version de même nom, et `deduplicated: true` la répétition d’une requête idempotente dans cette exécution.

La création de dossier renvoie `created: false` si un dossier de même nom a été réutilisé. La création de partage renvoie `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` et `created_at`. N’envoyez le lien qu’après avoir vérifié sa cible et ses restrictions.

## Délais, tentatives et effets des répétitions

- Les fichiers jusqu’à **50 Mio** (**52 428 800 octets**) utilisent une requête d’importation avec somme de contrôle et un délai de **10 minutes**. Au-delà, les parties font **10 Mio** (**10 485 760 octets**). L’importation est finalisée quand toutes les parties ont réussi.
- Les requêtes ordinaires ont un délai de **60 secondes**. Pour `429`, le nœud respecte `Retry-After` jusqu’à **30 secondes** et s’arrête après **3 tentatives au total**.
- Les lectures authentifiées, dont la demande d’URL de téléchargement signée temporaire, la création de dossiers et l’importation de parties peuvent être retentées après une coupure de connexion ou une réponse `502`, `503` ou `504`. La récupération distincte des octets à cette URL a un délai de **10 minutes**, sans reprise interne. Relancez le nœud après examen de l’échec. Répéter la création d’un dossier est sans risque : le serveur réutilise le nom existant.
- Une importation en une requête porte une clé d’idempotence dérivée de l’exécution, du nœud, de la destination, du nom et du contenu du fichier. **Retry On Fail** dans la même exécution n8n peut récupérer l’importation terminée sans l’écrire deux fois.
- **Create Share Link** n’est pas relancé après un échec réseau ambigu. Vérifiez dosya avant de réessayer : une autre tentative peut créer un second lien actif.
- Relancer tout le processus crée une nouvelle exécution. Réimporter le même nom crée une autre version, et répéter le partage crée une autre URL.

L’activation fait produire des effets externes aux futurs événements du déclencheur. Importer ou créer un dossier peut modifier l’état partagé de l’espace de travail. Les destinataires peuvent ouvrir une URL de partage jusqu’à son expiration ou sa révocation. Désactiver le processus arrête les nouvelles exécutions n8n sans supprimer fichiers, versions, dossiers ni liens déjà créés.

## Échecs courants

- **No workspace selected**, **No file selected** ou **No folder selected** indique que le sélecteur requis a produit une valeur vide. Vérifiez l’expression avec l’élément en échec.
- **The folder name is empty** indique que le nom ou son expression ne contenait aucun segment utilisable.
- Le contrôle de longueur du code d’accès a lieu avant la requête de partage et affiche **The access code is shorter than 8 characters** en cas d’échec. Allongez le code du destinataire.
- Un `401` devient **dosya.dev did not accept the API key**. Remplacez l’identifiant expiré, révoqué ou mal saisi.
- Un `403` peut indiquer la portée de clé, les droits du membre, la restriction à un espace de travail ou un ancrage de dossier non pris en charge. Suivez le message précis du serveur au lieu d’élargir toutes les restrictions.
- Un `404` peut signaler un ID incorrect, un élément supprimé ou dans la corbeille, ou une clé qui ne peut pas le voir.
- Un `413` indique que le fichier dépasse le plafond par fichier du forfait, de l’espace de travail ou de la clé API. Les erreurs de capacité de stockage orientent le propriétaire vers la facturation ou l’admin de l’espace de travail vers sa limite configurée.

## Guides associés

- [Connecter n8n](/integrations/n8n-connect)
- [Choisir les événements webhook](/developers/webhook-events)
- [Importer des fichiers](/uploading/files-and-folders)
