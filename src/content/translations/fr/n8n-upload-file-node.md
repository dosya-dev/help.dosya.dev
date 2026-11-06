---
{
  "articleId": "hc-n8n-upload-file-node",
  "locale": "fr",
  "revision": 1,
  "title": "Importer un fichier depuis un processus n8n",
  "summary": "Configurez File → Upload pour importer un fichier binaire avec une clé à accès total dans votre espace de travail. Vérifiez métadonnées, transferts multipart, reprises et versions.",
  "category": "integrations",
  "articleSlug": "n8n-upload-file-node",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées le 14/10/2026. Aucun compte de production utilisé ni client natif installé. Affirmations produit vérifiées dans apps/n8n/package.json, apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/nodes/Dosya/methods.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/access/rest-scope.ts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts et apps/n8n/test/package.test.mts. Procédure du client externe vérifiée dans https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httpRequest/; https://docs.n8n.io/integrations/community-nodes/installation/gui-install/; https://docs.n8n.io/code/expressions/. Les schémas clairs/sombres montrent les contrôles et résultats documentés, pas des captures d’interface.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "importer un fichier dans le stockage cloud avec n8n",
    "champ Input Data Field Name",
    "données binaires n8n",
    "importation multipart n8n",
    "erreur No workspace selected"
  ],
  "sourceRevision": 6,
  "sourceHash": "8f74960593fb848ec08c600341491f0e5ae43a27bac4a59ab8a0d346eb8f8050"
}
---
Le nœud n8n **dosya.dev** importe un fichier binaire d’une étape précédente du processus dans l’espace de travail dosya choisi. Sélectionnez **Resource → File** et **Operation → Upload**. Une URL dans un champ JSON n’est pas l’entrée binaire attendue.

## Configurez le nœud et l’identifiant

Dans n8n auto-hébergé, un Owner/Admin peut ouvrir **Settings → Community Nodes → Install**, saisir **n8n-nodes-dosya**, lire l’avertissement sur le code communautaire et choisir **Install**. L’instance doit autoriser ces paquets. La version actuelle est **0.1.1** et exige Node.js **20.15 ou plus récent**. Si le nœud manque, vérifiez l’installation et la politique de l’admin n8n au lieu de chercher un champ de destination dans un autre nœud.

Créez un identifiant **dosya.dev API**. Son seul champ secret est **API Key**. Dans **Profil → Clés API** de dosya, créez une clé de portée **Accès total**, avec **API REST** activé, sans ancrage de dossier. Vous pouvez la restreindre à l’espace de travail du processus. Fournissez le secret complet, pas son préfixe affiché. Le test refuse une clé en lecture seule avec **This key is read-only. Uploads, folders and share links need a key with Full access scope.** Les clés d’importation seule ne peuvent pas effectuer les opérations de compte et de liste du nœud.

Le rôle du propriétaire de la clé dans l’espace de travail doit autoriser les importations. La destination doit respecter ses restrictions de dossiers en tant que membre. L’accès total est une portée d’identifiant, pas un rôle d’admin. Expiration, adresses/horaires autorisés, quota de stockage, règles de types de fichiers et limites de taille/transfert restent applicables, sans contournement possible par le nœud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" alt="Importation d’un fichier binaire n8n : HTTP Request renvoie data, File Upload de dosya cible un dossier et la sortie contient id, size et version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le nom de propriété binaire vient de l’onglet Binary du nœud précédent. Il est distinct du champ File Name du fichier importé. <a class="workflow-map-full" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : créez un processus pour un petit fichier

1. Ajoutez un déclencheur manuel et un nœud **HTTP Request**. Utilisez **GET** pour l’URL HTTPS directe d’un petit fichier témoin que vous contrôlez. Dans **Options → Response**, réglez **Response Format → File** et **Put Output in Field → data**. Exécutez le nœud, puis ouvrez l’onglet **Binary** de sa sortie. Vérifiez que `data` contient les octets, le nom et le type attendus. Excluez les secrets de l’URL témoin.
2. Reliez un nœud **dosya.dev** et choisissez l’identifiant **dosya.dev API** enregistré. Réglez **Resource → File** et **Operation → Upload**.
3. Définissez **Workspace** via **From List** ou **By ID** (`ws_…`). Choisissez la destination dans **Folder**. Laissez ce champ vide ou choisissez **Workspace Root** pour la racine. Les ID de dossier commencent par `fld_`. Un membre restreint doit choisir un dossier où il peut écrire, sans supposer la racine de l’espace de travail accessible.
4. Réglez **Input Data Field Name** sur `data`. Si le nœud précédent utilise `attachment_0` ou un autre nom, saisissez cette propriété exacte de Binary. C’est le nom du champ, pas celui du fichier ni une expression JSON renvoyant une URL.
5. Définissez **File Name** avec un nom de test unique et son extension, comme `n8n-proof-20261014.txt`. Vide, le champ conserve le nom entrant, ou utilise `file` à défaut. Si votre nom n’a pas d’extension, celle du binaire est ajoutée si disponible.
6. Exécutez une fois le nœud dosya. Comparez `id`, `name`, `size`, `workspace_id` et `folder_id` renvoyés à la cible prévue avant d’activer des exécutions planifiées ou événementielles.

Pour des noms variables, passez **File Name** à une expression comme `{{ $json.outputName }}` si le JSON entrant contient réellement `outputName`. Les sélecteurs d’espace de travail/dossier acceptent des valeurs **By ID** issues d’étapes précédentes. Les paramètres sont résolus pour chaque élément entrant. Une expression vide ne choisit pas de destination. Resource et Operation sont des options fixes, pas des expressions de données.

## Vérifiez le résultat

Ouvrez **Fichiers** dans l’espace de travail et le dossier dosya choisis. Confirmez le nom de test unique, la taille et le contenu. La sortie est un objet JSON de métadonnées, pas les octets importés ni une URL de partage public. Elle contient `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` et `upload_method`. À la racine, l’importation a `folder_id: null`.

Un nom nouveau crée un fichier. Un nom visible existant dans le même dossier crée une autre version de ce fichier. `is_new_version` indique si la version renvoyée dépasse 1. Un nom de test différent évite que la vérification remplace le contenu actuel d’un fichier. L’importation ne crée pas de lien de partage : ajoutez une étape **Share Link → Create** seulement si vous voulez partager le fichier.

## Taille, délais et nouvelles exécutions

Jusqu’à **52 428 800 octets (50 Mio)**, les fichiers utilisent une seule requête. Au-delà, ils utilisent une session multipart et des parties séquentielles dimensionnées par la réponse dosya. Les binaires stockés par n8n sont lus en flux pour les transferts multipart. Le base64 intégré est déjà en mémoire. Cela supprime le plafond d’une seule requête, mais les limites du forfait, de l’espace de travail/de la clé et la capacité de l’hôte n8n limitent toujours l’importation.

Les requêtes d’importation, de partie et de finalisation ont chacune un délai de **10 minutes**. Les requêtes API ordinaires ont **60 secondes**. Les requêtes répétables sans risque sont tentées au plus **3 fois** en cas d’erreur transitoire. Les délais d’attente de plus de **30 secondes** liés à une limite de fréquence sont signalés au processus sans bloquer indéfiniment le nœud. Pour ces délais, utilisez un nœud Wait ou une politique de reprise explicite.

L’importation en une requête dérive une clé d’idempotence de l’exécution, du nœud, de l’élément, de la cible, du nom et du contenu. Réessayer cette même importation peut renvoyer le résultat enregistré avec `deduplicated: true`. Une nouvelle exécution du processus a une autre clé : le même nom peut donc créer une version. L’envoi des parties multipart peut être retenté sans risque, mais une requête d’initialisation ou de finalisation au résultat ambigu n’est pas renvoyée automatiquement. En cas d’échec, le nœud tente d’annuler la session ouverte. Examinez dosya avant de relancer une exécution ayant dépassé son délai : cela ne prouve pas qu’aucun fichier n’a été enregistré.

## Corrigez le champ ou la réponse en échec

| Échec | Action |
| --- | --- |
| **No workspace selected** | Choisissez Workspace ou corrigez l’ID fourni. **Workspace IDs start with ws_** signale des ID manuels invalides. |
| Entrée binaire absente | Exécutez l’étape qui produit le fichier et examinez Binary. Copiez sa propriété dans Input Data Field Name. Un élément uniquement JSON ne peut pas être importé. |
| **dosya.dev did not accept the API key** | Remplacez la clé mal saisie, expirée ou révoquée dans l’identifiant. |
| 403 mentionnant **anchored at a folder** | Utilisez une clé autorisant l’API sans ancrage de dossier. Cet ancrage fonctionne via WebDAV/S3, pas ce nœud REST. |
| Autre 403 ou destination invisible | Vérifiez la restriction de la clé à un espace de travail, le rôle du membre et l’accès aux dossiers. Modifier File Name ne rétablit pas un droit expiré. |
| 413 | Vérifiez la limite réelle de taille par fichier du forfait, de l’espace de travail ou de la clé. Multipart ne l’annule pas. |
| Refus de capacité de stockage | Libérez du stockage adapté ou demandez à l’admin d’augmenter sa limite. Un plafond d’espace de travail n’exige pas forcément une mise à niveau du forfait. |
| **dosya.dev did not open a multi-part upload** | Vérifiez l’état du service, puis réessayez. Si le problème persiste, gardez les détails d’exécution pour l’assistance. |
| 429 | Suivez le délai affiché, réduisez les processus simultanés ou insérez un Wait entre les lots. |

## Résultat attendu

Chaque entrée réussie produit les métadonnées du fichier à la bonne destination, vérifiables avec le binaire original. Déconnecter l’identifiant n8n ou révoquer sa clé arrête les usages API futurs. Les fichiers déjà importés restent dans dosya, avec les versions créées par les exécutions précédentes.

## Guides associés

- [Connecter dosya à n8n](/integrations/n8n-connect)
- [Créer un processus n8n](/integrations/n8n-workflow)
