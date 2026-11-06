---
{
  "articleId": "hc-zapier-upload-file-action",
  "locale": "fr",
  "revision": 1,
  "title": "Importer un fichier dans dosya depuis Zapier",
  "summary": "Utilisez Upload File de dosya avec une référence de fichier téléchargeable, un nom et une destination explicites. Vérifiez la limite de 50 Mio, les sorties, les reprises et la publication du Zap.",
  "category": "integrations",
  "articleSlug": "zapier-upload-file-action",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées le 14/10/2026. Aucun compte de production utilisé ni client natif installé. Affirmations produit vérifiées dans apps/zapier/package.json, apps/zapier/src/authentication.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/upload-file-from-url.js, apps/zapier/src/lib/files.js, apps/zapier/src/http.js, apps/zapier/src/lib/samples.js, apps/zapier/test/creates.upload-file.test.js, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/access/rest-scope.ts, apps/zapier/test/authentication.test.js, apps/zapier/test/connect-help.test.js, apps/web/src/lib/integrations.ts, src/lib/zapier-integration.ts et apps/help/src/content/articles/zapier-connect.md. Procédure externe vérifiée dans https://help.zapier.com/hc/en-us/articles/8496288813453-Send-files-in-Zap-workflows; https://docs.zapier.com/integrations/build/troubleshoot-action-timeouts. Les schémas clairs/sombres montrent les contrôles et résultats documentés, pas des captures d’interface.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key"
  ],
  "keywords": [
    "importer un fichier dans le stockage cloud avec Zapier",
    "action Upload File",
    "limite d’importation Zapier de 50 Mo",
    "champ File name de Zapier",
    "délai dépassé dans Zapier"
  ],
  "sourceRevision": 6,
  "sourceHash": "02da0f69b1d55735f1d8762ba59b38eeacdd8c8717821f9b00c84fc86d339fbd"
}
---
Utilisez **Upload File** de l’application **dosya** pour copier un fichier d’un déclencheur de Zap ou d’une action précédente vers le stockage cloud dosya. L’entrée **File** est une référence de fichier Zapier ou une URL téléchargeable, pas des données binaires n8n ni du texte base64 collé.

## Acceptez l’invitation privée et connectez le compte

dosya est actuellement une application Zapier privée, absente de la recherche publique. Connectez-vous au compte Zapier propriétaire du processus. Dans l’application web dosya, ouvrez **Intégrations → Zapier**, choisissez **Ouvrir l’invitation Zapier** et acceptez avec le même compte Zapier. Si votre organisation limite les applications privées, demandez à son admin d’approuver dosya avant de créer le Zap. Si dosya manque dans le sélecteur d’étapes, revenez à la configuration et vérifiez que le compte actuellement ouvert dans Zapier a accepté l’invitation.

Revenez à l’éditeur de Zap, ajoutez **dosya → Upload File** et connectez le compte avec **dosya API key**. Créez la clé dans [Profil → Clés API](https://app.dosya.dev/profile/api) : choisissez **Accès total**, activez **API REST** et laissez l’ancrage de dossier vide. Restreignez-la à un espace de travail si le Zap doit n’accéder qu’à lui. N’utilisez pas votre mot de passe dosya. La connexion porte l’adresse e-mail du propriétaire de la clé.

L’authentification exige l’accès total, car l’intégration s’abonne aussi aux événements de fichiers. L’erreur est **This key has « … » scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** Même avec accès total, le membre doit pouvoir importer à destination. Restriction à un espace de travail, expiration et limites explicites de clé s’appliquent. Les clés WebDAV/S3 avec ancrage de dossier ne conviennent pas à cette intégration REST.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" alt="Processus Upload File de Zapier : choisir un fichier téléchargeable dans File, régler Workspace et Folder, renseigner File name et examiner le File ID renvoyé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zapier récupère d’abord la source. Un nom explicite dans File name évite le nom par défaut upload de l’action. La destination est vérifiée avant publication. <a class="workflow-map-full" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : configurez et testez Upload File

1. Testez un déclencheur ou une action produisant un fichier nouveau non confidentiel. Vérifiez que l’échantillon fournit une vraie référence ou une URL de téléchargement direct. Une page d’aperçu, de connexion ou de partage cloud ordinaire peut renvoyer du HTML plutôt que le fichier.
2. Ajoutez **dosya → Upload File** et choisissez le compte connecté. Configurez les champs ci-dessous.

| Champ de l’action | Valeur à choisir |
| --- | --- |
| **Workspace** (requis) | L’espace de travail voulu dans la liste accessible au compte. |
| **Folder** (facultatif) | Un dossier de cet espace de travail. Vide signifie la racine. |
| **File** (requis) | La référence de fichier de l’étape précédente, ou une URL téléchargeable par Zapier sans connexion interactive. |
| **File name** (facultatif) | Un nom explicite avec extension, comme `zap-proof-20261014.pdf`. |

3. Utilisez un File name unique pour le premier contrôle. L’aide indique que le nom entrant est gardé, mais l’action utilise actuellement **upload** par défaut si File name est vide. Associez le nom en amont ou saisissez-en un pour conserver extension et type.
4. Testez l’action une fois. Lisez **File ID**, **File name**, **Size in bytes** et **Folder ID**, puis examinez le fichier dans dosya avant de retester.
5. Vérifiez les filtres du déclencheur et les actions suivantes de tout le Zap. Ne publiez ou n’activez le Zap qu’après avoir confirmé la destination réelle et l’effet des répétitions. Un test réussi écrit déjà un vrai fichier. Publier ne l’annule pas.

Zapier convertit les objets fichier en URL pour l’action. L’intégration dosya télécharge la source sans envoyer votre clé API à l’hôte externe, puis importe les octets reçus. Une URL publique doit renvoyer le contenu directement et rester valide à l’exécution. Pour une référence temporaire, actualisez les vieux tests. Évitez les liens exigeant des cookies : utilisez la sortie de fichier/téléchargement de l’application source. Une page de connexion ou d’aperçu HTTP 200 peut être enregistrée comme fichier. Vérifiez le contenu, pas seulement le succès.

## Vérifiez le résultat et les champs associés

Le résultat contient `id`, `file_id`, `name`, `size` et `folder_id`. `file_id` répète `id`. Les champs proposés sont File ID, File name, Size in bytes et Folder ID. Pour une importation à la racine, Folder ID est null. L’action ne renvoie ni `version` ni pointeur de téléchargement différé `file` pour une autre application. N’associez aucun des deux depuis l’échantillon. Utilisez File ID dans une autre action dosya pour agir sur le fichier enregistré.

Ouvrez **Fichiers** dans l’espace de travail dosya choisi, trouvez le dossier et vérifiez nom et taille exacts. Téléchargez l’échantillon pour vérifier le contenu. Upload File ne crée pas de lien de partage public. Les destinataires ne reçoivent rien sans envoi ou partage explicite par une autre étape du Zap.

## Limites d’importation et reprises

L’action accepte au plus **52 428 800 octets (50 Mio)**. Le message affiche **50 MB** (Mo). La taille déclarée de la source est contrôlée avant la mise en mémoire, ainsi que la taille réellement téléchargée. Sans Content-Length, ou après décompression, les octets réels sont mesurés. Pour un fichier plus grand, choisissez **Upload File From URL**, qui importe côté dosya sans faire passer le fichier par cette action. Les règles d’importation et le stockage du forfait s’appliquent toujours.

Les actions Zapier ont un délai d’exécution de **30 secondes**. Même pour un fichier sous le plafond, le temps cumulé du téléchargement et de l’importation peut dépasser ce délai. Après **The app did not respond in-time. It may or may not have completed successfully.**, examinez dosya et l’historique avant de relancer. Une clé d’idempotence liée à l’exécution permet de réessayer la même importation en réutilisant son résultat. Une nouvelle exécution est distincte. Ne supposez pas qu’une relance manuelle reprend l’identité d’exécution d’origine. Si un nom visible existe déjà dans ce dossier, dosya crée une version, pas un autre fichier de même nom. Utilisez un nom stable pour les versions, ou propre à l’événement pour des fichiers distincts.

Une clé révoquée n’autorise plus les exécutions futures. Retirer un compte connecté ne supprime pas les fichiers enregistrés. Mettre à jour un fichier de même nom modifie son contenu actuel : testez dans un dossier dédié avant d’associer des noms de production.

## Corrigez un test en échec

| Échec | Correction |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Corrigez l’URL ou l’accès source, ou actualisez la référence. Un 404/500 est rejeté avant l’importation dosya. |
| Le fichier contient une page web | Remplacez l’URL d’aperçu/connexion par une sortie directe de fichier et vérifiez avec un nouveau nom. Un 200 ne garantit pas le bon contenu. |
| **This file is larger than 50 MB, which is the limit for the Upload File action.** | Passez à Upload File From URL. Confirmez que le service d’importation accède à la source et que le forfait a assez de capacité. |
| Échec d’authentification ou message de portée | Reconnectez avec une clé API complète, valide, à accès total et sans ancrage de dossier. |
| Workspace/Folder absent ou 403 | Vérifiez l’adresse e-mail du compte, la restriction à un espace de travail et les droits du membre, puis rechargez les choix. Ne choisissez pas un dossier homonyme d’un autre espace de travail. |
| Refus de stockage ou de règle de fichier | Corrigez la limite de compte, d’espace de travail ou de clé indiquée avant de relancer. |
| Délai dépassé | Vérifiez si un fichier ou une version est déjà enregistré. Utilisez une source plus petite/rapide ou l’action URL asynchrone. |

## Résultat attendu

L’action Zap testée renvoie le File ID d’un fichier réel dont les octets correspondent à la source dans le dossier dosya choisi. Après publication, surveillez la première exécution ainsi que le nom et la version du fichier avant de laisser les importations sans surveillance.

## Guides associés

- [Connecter Zapier](/integrations/zapier)
- [Gérer les clés API](/developers/api-key)
