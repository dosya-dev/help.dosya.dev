---
{
  "articleId": "hc-s3-path-style-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Corrigez les erreurs de point de terminaison et d’adressage S3",
  "summary": "Gardez l’ID de l’espace de travail dans le chemin sous /s3, corrigez les réglages d’hôte virtuel par défaut et retestez sans risque avec un identifiant S3 autorisé.",
  "category": "integrations",
  "articleSlug": "s3-path-style-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 2026-10-14 du guide « Corrigez les erreurs de point de terminaison et d’adressage S3 » sur l’implémentation publiée : `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `packages/prod-smoke/src/rclone-config.ts`, `packages/prod-smoke/src/lanes/s3.ts`. La version de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "s3 dépannage adressage par chemin",
    "opérations des clients compatibles S3",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "0f5fc57a45d5cb7fdece13aacdc83a241fd2eb9fbcc8fba8587c5df5cf605164"
}
---
dosya est accessible à `https://api.dosya.dev/s3`. Les clients doivent garder le compartiment de l’espace de travail dans le chemin de l’URL. Le mode hôte virtuel change l’hôte et omet le segment de compartiment attendu par la route de la passerelle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour corriger les erreurs de point de terminaison et d’adressage S3 : vérifier et garder /s3 et l’ID d’espace de travail dans le chemin. Remplacer le point de terminaison AWS ou l’hôte API seul par https://api.dosya.dev/s3. Activer l’adressage par chemin dans le client et garder le compartiment dans le chemin. Retenter un listage peu profond, relever le statut et le code d’erreur S3 exacts." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le processus de dépannage du point de terminaison et de l’adressage S3 : « Vérifiez /s3 et l’ID d’espace de travail dans le chemin. Gardez ces deux segments. », puis « Remplacez le point de terminaison AWS ou l’hôte API seul par https://api.dosya.dev/s3. », « Activez l’adressage par chemin dans le client et gardez le compartiment dans le chemin. » et enfin « Retentez un listage peu profond et relevez le statut et le code d’erreur S3 exacts. ». <a class="workflow-map-full" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Gardez le secret S3 hors des captures et journaux. Avant de modifier les paramètres réseau, vérifiez que la clé API parente autorise S3 et n’a pas expiré.

Pour le module S3 de rclone, la configuration publiée qui fonctionne utilise `provider = Other`, `endpoint = https://api.dosya.dev/s3`, `force_path_style = true` et `region = us-east-1`. Le seuil testé pour les importations volumineuses est `64Mi`.

## Étapes

1. Inspectez l’URL de la requête refusée et vérifiez qu’elle utilise le chemin `/s3/{workspace-id}/{object-key}` sur l’hôte `api.dosya.dev`.
2. Remplacez tout point de terminaison AWS par défaut ou la valeur `https://api.dosya.dev` seule par `https://api.dosya.dev/s3`.
3. Activez l’option d’adressage par chemin du client, nommée `forcePathStyle`, `s3ForcePathStyle` ou `force_path_style` selon l’outil.
4. Choisissez la région `us-east-1` et donnez au compartiment l’ID littéral de l’espace de travail dosya.
5. Retentez une requête `HEAD` sur le compartiment ou un listage peu profond. Si seul rclone renvoie **SignatureDoesNotMatch**, définissez `sign_accept_encoding = false` pour ne pas signer un en-tête réécrit en amont.
6. Vérifiez que la requête réussie atteint le bon compartiment, puis exécutez une opération sur un objet dans le périmètre autorisé et inspectez sa clé exacte.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Référence pour corriger les erreurs de point de terminaison et d’adressage S3 : présentation de l’accès dosya compatible S3." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour corriger les erreurs de point de terminaison et d’adressage S3 : présentation de l’accès dosya compatible S3. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client envoie et signe le chemin réel de la passerelle. dosya interprète l’espace de travail comme le compartiment et la requête atteint le routage S3, pas une autre route API ni un hôte virtuel.

Si l’authentification échoue encore, distinguez **InvalidAccessKeyId** de **SignatureDoesNotMatch**. Le premier exige un identifiant d’accès en cours de validité. Le second exige de vérifier le secret, le chemin de base, les en-têtes signés, l’horloge et la canonicalisation du client.

## Guides associés

- [Connectez un client S3](/integrations/s3-connect)
- [Restreignez les droits S3](/developers/s3-permissions)