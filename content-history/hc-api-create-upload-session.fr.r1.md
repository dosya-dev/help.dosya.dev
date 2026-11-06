---
{
  "articleId": "hc-api-create-upload-session",
  "locale": "fr",
  "revision": 1,
  "title": "Créer une session d’importation via l’API REST",
  "summary": "Lancez une importation via l’API REST avec la destination, la taille, le périmètre et les paramètres multipart corrects, puis inspectez la session renvoyée avant d’envoyer les octets.",
  "category": "developers",
  "articleSlug": "api-create-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-15 par rapport à apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/upload-page-gate.unit.test.ts et src/pages/developer/api.astro. État de production : les nouvelles instructions de session restent en attente de vérification en conditions réelles.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "créer une session d’importation via l’API",
    "sessions d’importation via l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "662e0cbf577067cdc7342d42f72b5aef84fe68a81b7205fd9005e8666a93e3c7"
}
---
Créez une session d’importation uniquement après avoir identifié la destination et les limites des identifiants. L’URL de base REST est `https://api.dosya.dev/api` et les requêtes s’authentifient avec `Authorization: Bearer dos_…`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" alt="Quatre panneaux : choisir l’espace de travail et le dossier, envoyer les champs d’initialisation d’importation, vérifier la réponse 201 et choisir un PUT unique ou un transfert multipart par parties de 10 Mio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux montrent la sélection d’un espace de travail et d’un dossier, l’envoi des champs d’initialisation de l’importation, la vérification de la réponse 201 et le choix entre un transfert PUT unique et un transfert multipart par parties de 10 Mio. <a class="workflow-map-full" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Conditions requises

Utilisez une clé **Importation uniquement** ou **Accès total** qui autorise **API REST**. Une restriction à un espace de travail est compatible avec REST ; un ancrage de dossier ne l’est pas. Les clés limitées à un dossier sont rejetées avant la route d’importation.

Une importation REST ordinaire nécessite `upload_files` et `access_upload` dans le rôle attribué dans l’espace de travail actuel. Seule la passerelle SFTP contourne le contrôle de la page d’importation, car son autorisation distincte `access_sftp` régit cette surface. dosya peut renvoyer `You don't have upload permission in this workspace` ou `You don't have access to the upload page` si l’un des contrôles de rôle REST échoue.

## Étapes

1. Choisissez l’espace de travail de destination et, si le fichier doit se trouver sous un dossier, relevez l’identifiant `fld_…` de ce dossier.
2. Envoyez `POST /api/upload/init` avec un JSON contenant `workspace_id`, `file_name` et la valeur en octets `file_size` ; ajoutez `folder_id` uniquement pour une destination qui n’est pas la racine.
3. Ajoutez `mime_type` si vous le connaissez. Sa valeur par défaut est `application/octet-stream` ; `file_id` et `expected_version` servent à remplacer délibérément une version, tandis que `force_multipart` doit être un booléen.
4. Vérifiez dans la réponse 201 le même espace de travail, le nom de fichier nettoyé, la taille déclarée, le type MIME, l’extension, la région et un nouveau `session_id`.
5. Lisez `resumable` : `null` signifie qu’il faut envoyer un seul PUT vers `upload_url` ; si sa valeur est un objet, utilisez ses valeurs `part_upload_url`, `complete_url` et `status_url`.
6. Stockez les détails de la session avec l’état du transfert local, puis commencez à envoyer les octets uniquement après avoir vérifié que la destination et le mode de transfert renvoyés correspondent à l’importation prévue.

## Règles et limites des requêtes

Un nom de fichier est nettoyé avant validation et peut contenir au maximum 255 caractères. Fournissez une valeur numérique exacte pour `file_size` ; son omission est traitée comme zéro et une valeur négative est refusée. `expected_version`, lorsqu’il est présent, doit être un entier non négatif. `force_multipart:true` nécessite un fichier de plus de zéro octet.

Les fichiers de plus de 50 Mio passent automatiquement en multipart. Un fichier plus petit peut l’activer avec `force_multipart:true`. Les sessions multipart ont des parties de 10 Mio et indiquent `total_parts` ; les sessions ordinaires plus petites renvoient `resumable:null`.

L’initialisation vérifie aussi le quota de stockage, la taille maximale de fichier de l’identifiant, les règles d’extension et de taille de l’espace de travail, le stockage par membre, le dossier de destination, les verrous et la concurrence. Ce point de terminaison n’a pas d’en-tête `Idempotency-Key` distinct.

## Résultat attendu

L’API renvoie HTTP 201 avec `ok:true`, un `session_id` unique, `upload_url`, les détails normalisés du fichier et soit un objet d’instructions multipart, soit `resumable:null`. L’importation d’un fichier n’est pas terminée simplement parce que la session existe.

## Dépannage

`workspace_id is required`, `file_name is required` et `file_size must not be negative` identifient une entrée mal formée. `force_multipart must be a boolean` et `force_multipart requires a file_size greater than 0` expliquent les erreurs de configuration multipart. Une réponse 403 mentionnant un ancrage de dossier signifie que la clé doit être recréée sans cette restriction incompatible avec REST.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence : « Créer une session d’importation via l’API REST » : page API REST de dosya, liens Get API Key (clé API) et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence : « Créer une session d’importation via l’API REST » : page API REST de dosya, liens Get API Key (clé API) et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Importer via l’API](/developers/api-upload-file)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
