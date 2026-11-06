---
{
  "articleId": "hc-api-complete-upload-session",
  "locale": "fr",
  "revision": 1,
  "title": "Finaliser et vérifier une importation avec l’API",
  "summary": "Importez chaque segment multipart, finalisez la session une seule fois, récupérez une réponse perdue à l’aide du statut, puis vérifiez le fichier renvoyé en toute sécurité.",
  "category": "developers",
  "articleSlug": "api-complete-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 avec apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/lib/upload/stale-multiparts.ts et apps/api/src/pages/api/billing/cron.ts. État de production : le processus de finalisation révisé n’a pas encore été revérifié en direct.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "finaliser une session d’importation avec l’API",
    "sessions d’importation de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5d2c18d1e0ec1d6cd4a7b2f4bfd9d54f4696d0c8cab27bc4484864716ccc500e"
}
---
La finalisation multipart transforme les parties importées en enregistrement de fichier. Elle s’applique uniquement si la création de session a renvoyé un objet `resumable` non nul ; une importation en un seul PUT s’achève à l’aide de son URL d’importation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" alt="Quatre panneaux : vérifier les numéros de parties importées, demander la finalisation multipart, récupérer un reçu perdu via le statut et valider l’identifiant du fichier renvoyé et le nombre d’octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux montrent la vérification des numéros de parties importées, la demande de finalisation multipart, la récupération d’un reçu perdu à l’aide du statut, puis la validation de l’identifiant du fichier renvoyé et du nombre d’octets. <a class="workflow-map-full" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant la finalisation

Importez les parties vers `PUT /api/upload/:sessionId/part/:partNumber`. Les numéros de parties commencent à 1 et ne peuvent pas dépasser `total_parts`. Donnez à chaque corps, sauf au dernier, exactement la taille renvoyée par `part_size` ; le corps final doit être non vide et peut être plus court. La taille actuelle d’une partie est de 10 Mio, et aucun corps ne peut dépasser cette limite. La réutilisation d’un numéro de partie déjà accepté renvoie `already_uploaded:true` avec l’ETag enregistré au lieu d’envoyer à nouveau les octets.

`GET /api/upload/:sessionId/status` renvoie `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, le tableau numérique `uploaded_parts` et `has_multipart`. La valeur de `file_id` reste nulle jusqu’à la réussite de la finalisation.

## Étapes

1. Récupérez le statut de la session et comparez `uploaded_parts` avec chaque numéro de 1 à `total_parts`.
2. Renvoyez uniquement les parties manquantes, en conservant exactement `part_size` pour les parties non finales et en acceptant `already_uploaded:true` comme réussite d’une tentative précédente.
3. Appelez `POST /api/upload/:sessionId/complete` sans corps JSON une fois chaque partie requise présente.
4. Enregistrez la réponse HTTP 201 : `file.id`, la valeur réelle de `size_bytes`, `version`, `etag`, le nom, l’extension, le type MIME, la région et l’heure de création.
5. Si la réponse de finalisation est perdue, demandez le point de terminaison de statut avant de réessayer ; `status:"complete"` et sa valeur `file_id` non nulle permettent de récupérer le résultat.
6. Récupérez `GET /api/files/:fileId` avec un identifiant disposant des droits de lecture ou confirmez le résultat dans dosya, puis comparez la destination, le nom de fichier et le nombre réel d’octets.

## Réponses de finalisation

Une finalisation multipart réussie renvoie `content_hash:null` et `hash_verified:false`. Ce booléen signifie que les parties assemblées n’ont pas été comparées à une empreinte fournie par le client ; il ne signifie pas qu’une différence d’empreinte s’est produite.

dosya refuse une session inconnue avec `Upload session not found`. Il renvoie `No multipart upload in progress - upload at least one part first` lorsqu’aucune importation multipart vers le stockage n’est en cours, et `Only X of Y parts uploaded. Upload remaining parts before completing.` lorsqu’il manque des parties. Une finalisation répétée renvoie 409 `Upload session is already complete`. Une demande obsolète peut renvoyer `Upload session is no longer active - start the upload again`.

Une session multipart en attente, en cours d’importation ou en échec peut être nettoyée après 24 heures sans activité ; ce délai ne garantit pas l’heure du nettoyage. Une initialisation d’importation ultérieure peut planifier le nettoyage, et la tâche de facturation horaire effectue un passage limité pour D1. Les sessions hébergées par un Durable Object dépendent d’une activité ultérieure d’un membre, tandis que le cycle de vie du stockage abandonne les états multipart inachevés sept jours après leur initialisation, par mesure de secours.

Pour les espaces de travail hébergés sur D1, la tâche de facturation supprime les lignes de sessions terminées ou échouées après sept jours : ce délai borne la récupération via le statut d’une réponse de finalisation perdue. Le nettoyage cité n’établit pas cette même durée de conservation pour les sessions hébergées par un Durable Object. Récupérez vite un reçu perdu tant que la route de statut répond. Les lignes en attente ont un seuil d’obsolescence distinct de 600 secondes dans les chemins de nettoyage. Un emplacement de transfert lié à un identifiant, non renouvelé, se rétablit automatiquement après 15 minutes. La finalisation le libère. L’écriture finale dans le stockage et la base de données ne peut pas être annulée via la session d’importation. Toute suppression ultérieure suit le processus normal de mise à la corbeille et de purge des fichiers.

Un fichier actif portant le même nom peut être adopté comme nouvelle version. Utilisez un nom de destination unique si vous avez besoin d’un fichier distinct.

## Résultat attendu

Une réponse HTTP 201 identifie le fichier finalisé et indique le nombre d’octets calculé à partir des parties importées. Une demande de statut ultérieure renvoie `status:"complete"` et le même identifiant de fichier.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour « Finaliser et vérifier une importation via l’API » : présentation de l’API REST dosya avec les liens Get API Key (clé API) et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Finaliser et vérifier une importation via l’API » : page de présentation de l’API REST dosya avec les liens Get API Key (clé API) et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Importer via l’API](/developers/api-upload-file)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
