---
{
  "articleId": "hc-api-upload-size-validation",
  "locale": "fr",
  "revision": 1,
  "title": "Valider la taille d’un fichier lors d’une importation API",
  "summary": "Contrôlez les tailles d’importation déclarée et mesurée, ajoutez une vérification SHA-256 et lisez la taille finale mesurée en octets dans le reçu du fichier stocké par dosya.",
  "category": "developers",
  "articleSlug": "api-upload-size-validation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/pages/api/upload/file.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/measured-body.ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/usage/enforce.ts et apps/api/src/middleware.ts. Aucune importation créée en production.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "validation de taille d’importation API",
    "sessions d’importation API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "251a7cae0491712dd52977208d244bb9ebbd6fb2561d898ccd38b87d815f0c20"
}
---
dosya contrôle la taille déclarée avant d’accepter les octets et mesure le corps à sa lecture. L’importation en un appel exige un `Content-Length` décimal. Au-delà de 50 Mio, utilisez le processus de session d’importation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : mesurer la source, choisir un transfert en un appel ou avec reprise, vérifier le SHA-256 et la taille stockée dans le reçu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma présente la mesure de la source, le choix du transfert en un appel ou avec reprise, la vérification du SHA-256 et de la taille stockée dans le reçu. <a class="workflow-map-full" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez `max_file_size_bytes` pour la clé API, le quota de stockage et le réglage `max_file_size_gb` de l’espace de travail. Les importations REST n’appliquent pas de plafond de taille de fichier par rôle.
- La clé doit accéder à l’espace de travail choisi, et le rôle du membre autoriser `upload_files` et `access_upload` pour cette importation REST.
- Calculez un condensat SHA-256 de 64 caractères minuscules si l’identité des octets de bout en bout est essentielle.
- Traitez `Content-Length` comme un contrôle, pas une preuve de taille stockée : le reçu final reflète les octets réellement reçus.

## Étapes

1. Mesurez la source avant transfert. Jusqu’à 50 Mio inclus, importez en un appel. Au-delà, initialisez une importation avec reprise.
2. Pour un transfert en un appel, envoyez un `Content-Length` uniquement composé de chiffres. Une taille absente ou mal formée renvoie 411. Au-delà de 50 Mio, la réponse est 413 avec `Files over 50 MB use /api/upload/init and the resumable upload`.
3. Ajoutez `X-Dosya-Sha256: digest` si disponible. Une divergence renvoie 400 avec `hash_mismatch` et les valeurs attendue et reçue.
4. Envoyez le corps en gardant l’état et l’erreur JSON. Un corps mesuré dépassant le tampon autorisé peut renvoyer 413 avec `upload_declared_size_mismatch`.
5. Traitez les refus de règles selon leur sens exact : `This API key does not permit files larger than N bytes (max_file_size_bytes)`, `File exceeds the X GB size limit for this workspace` ou la réponse de quota de stockage.
6. En cas de réussite, lisez la taille réellement stockée et l’ID du fichier dans le reçu, puis récupérez les métadonnées. Ne rejetez pas une importation réussie au seul motif qu’il est arrivé moins d’octets que déclaré : décidez selon le résultat mesuré et le condensat.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur dosya : accès à l’API et aux SDK pour valider la taille d’un fichier lors d’une importation API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur donne accès à l’API et aux SDK cités dans « Valider la taille d’un fichier lors d’une importation API ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un corps autorisé produit un reçu de fichier dont la taille mesurée correspond aux métadonnées. Le SHA-256 facultatif confirme l’intégrité des octets. Les données trop volumineuses, interdites ou corrompues sont refusées avant de devenir un résultat fiable.

## Dépannage

**Le serveur renvoie 411.** Fournissez la taille réelle en octets, en décimal. Un transfert en un appel avec encodage par blocs ne dispense pas de cette exigence.

**Le fichier dépasse 50 Mio.** Utilisez `/api/upload/init`, des parties de 10 Mio et la route de finalisation.

**Tailles déclarée et stockée différentes.** Fiez-vous au reçu, comparez le condensat et examinez le système qui produit les données avant de continuer.

## Guides associés

- [Importer avec l’API](/developers/api-upload-file)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
