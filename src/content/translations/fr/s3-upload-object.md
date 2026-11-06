---
{
  "articleId": "hc-s3-upload-object",
  "locale": "fr",
  "revision": 1,
  "title": "Importez un objet avec un client S3",
  "summary": "Importez un petit objet via le point de terminaison S3 dosya, interprétez l’ETag reçu et vérifiez sans risque sa clé, sa taille en octets et son remplacement.",
  "category": "integrations",
  "articleSlug": "s3-upload-object",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 du guide « Importez un objet avec un client S3 » sur l’implémentation publiée : `apps/api/src/lib/s3/operations/put-object.ts`, `apps/api/src/lib/s3/router.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/web/src/lib/integrations.ts`. La version de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "s3 importer objet",
    "opérations des clients compatibles S3",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "78eb80c48891645d791a7c01de72b9efd82ce3e2ba7fa469a68fa014e2f51ab8"
}
---
Une requête S3 dosya `PutObject` écrit dans le compartiment `{workspace-id}` à la clé configurée. Les segments de préfixe manquants peuvent devenir des dossiers si le rôle du membre autorise leur création. Importer vers une clé de fichier existante crée une nouvelle version dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour importer un objet avec un client S3 : noter la taille du fichier de test et sa clé, choisir une destination sans risque d’écrasement. Importer une fois, sans secrets dans l’historique du shell, en utilisant l’ID d’espace de travail comme compartiment. Exiger HTTP 200 de PutObject et garder l’ETag reçu comme preuve. Exécuter HEAD sur cette clé et comparer taille et ETag stockés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le processus d’importation d’un objet avec un client S3 : « Notez la taille du fichier de test et sa clé. Choisissez une destination sans risque d’écrasement. », puis « Importez une fois, sans secrets dans l’historique du shell, avec l’ID d’espace de travail comme compartiment. », « Exigez HTTP 200 de PutObject et gardez l’ETag reçu comme preuve. » et enfin « Exécutez HEAD sur cette clé et comparez la taille et l’ETag stockés. ». <a class="workflow-map-full" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Utilisez `https://api.dosya.dev/s3`, la région `us-east-1`, l’adressage par chemin et un identifiant S3 de portée importation ou accès total. Le rôle du membre doit autoriser S3 et les importations.

Commencez par un objet jetable de moins de 50 Mo. Les requêtes ordinaires exigent un `Content-Length` valide. Le client peut aussi utiliser le découpage AWS pris en charge. Les règles d’extensions de l’espace de travail, limites par fichier, limites d’identifiant ou de rôle, quota, chemins masqués et verrous de dossiers restent applicables.

## Étapes

1. Créez un petit fichier de test local. Notez sa taille exacte en octets et sa clé de destination, avec sa casse et chaque segment du préfixe.
2. Vérifiez que le compartiment est l’ID de l’espace de travail et que la clé se trouve dans l’éventuel ancrage de dossier de l’identifiant.
3. Importez une fois avec la commande `put`, `cp` ou `PutObject` du client, en gardant les identifiants hors de l’historique des commandes.
4. Exigez une réponse HTTP `200` et enregistrez l’`ETag` reçu. Un en-tête de somme de contrôle n’est renvoyé qu’après vérification par dosya.
5. Exécutez `HEAD` ou un listage autorisé sur cette clé. Comparez la taille annoncée et l’ETag stocké au résultat de l’importation.
6. Ouvrez la destination dans dosya et vérifiez qu’un fichier existe. Si vous réimportez volontairement sous la même clé, vérifiez que son numéro de version augmente.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Référence pour importer un objet avec un client S3 : présentation de l’accès dosya compatible S3." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour importer un objet avec un client S3 : présentation de l’accès dosya compatible S3. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’objet est stocké une fois sous la clé demandée, avec les octets attendus. Les nouveaux préfixes imbriqués ne créent des dossiers que si cela est autorisé. Un remplacement conserve l’historique via une nouvelle version du fichier, sans créer une seconde ligne de même nom.

Les refus exacts indiquent le contrôle bloquant : **API key scope 'read' cannot upload files**, **Upload not allowed**, **Creating folders is not allowed**, **Destination folder is locked**, **Object is locked**, **QuotaExceeded** ou **EntityTooLarge**. Corrigez ce point avant de réessayer.

## Guides associés

- [Connectez un client S3](/integrations/s3-connect)
- [Restreignez les droits S3](/developers/s3-permissions)