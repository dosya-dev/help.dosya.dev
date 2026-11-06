---
{
  "articleId": "hc-s3-correct-endpoint-region",
  "locale": "fr",
  "revision": 1,
  "title": "Corrigez le point de terminaison ou la région S3",
  "summary": "Corrigez le chemin S3 dosya, l’adressage par chemin, le compartiment de l’espace de travail et la signature. Utilisez us-east-1, valeur client publiée et testée.",
  "category": "integrations",
  "articleSlug": "s3-correct-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 2026-10-14 du guide « Corrigez le point de terminaison ou la région S3 » sur l’implémentation publiée : `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/auth.ts`, `packages/prod-smoke/src/lanes/s3.ts`. La version de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "s3 corriger point de terminaison région",
    "fiabilité de la connexion compatible S3",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "909e6bdd86b59a7acf99eb0ca92ae73b7fc47305d0ddbbecd73c307b9fc8ab5f"
}
---
La passerelle S3 dosya se trouve sous l’hôte API. La configuration publiée utilise `https://api.dosya.dev/s3`, la région `us-east-1`, l’adressage par chemin et l’ID de l’espace de travail comme nom de compartiment, par exemple `wks_…`. La région remplit un champ client obligatoire. La passerelle n’impose pas de région de signature fixe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour corriger le point de terminaison ou la région S3 : utiliser https://api.dosya.dev/s3 en gardant /s3. Choisir us-east-1, valeur publiée : une autre région est acceptée si sa signature est cohérente. Activer l’adressage du compartiment par chemin vers /s3/{workspace-id}/{key}. Lister un préfixe autorisé après correction et vérifier les clés des objets reçus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le processus de correction du point de terminaison ou de la région S3 : « Utilisez https://api.dosya.dev/s3, en gardant le chemin /s3. », puis « Choisissez us-east-1, valeur publiée. Une autre région est acceptée si sa signature est cohérente. », « Activez l’adressage du compartiment par chemin vers /s3/{workspace-id}/{key}. » et enfin « Listez un préfixe autorisé après correction et vérifiez les clés des objets reçus. ». <a class="workflow-map-full" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Utilisez un identifiant S3 dont la clé API parente autorise la **Passerelle S3**. L’utilisateur doit toujours appartenir à l’espace de travail du compartiment et son rôle autoriser S3. Lister les objets exige aussi l’accès aux fichiers.

La région de signature relève du protocole, pas de l’emplacement physique des octets importés. dosya stocke les nouveaux objets dans la région configurée pour l’espace de travail. Ses instructions client et sa réponse de compatibilité indiquent `us-east-1`. La vérification de signature dérive la clé de signature de la région et du service inscrits dans la portée des identifiants de chaque requête.

## Étapes

1. Ouvrez le profil du client sans exposer son secret. Comparez le point de terminaison caractère par caractère avec `https://api.dosya.dev/s3`.
2. Utilisez `us-east-1` pour la configuration publiée et testée en production. Une autre région n’est pas une erreur en soi si le client emploie cette même valeur dans la portée des identifiants et la clé de signature.
3. Activez l’adressage par chemin pour obtenir des requêtes de forme `/s3/{workspace-id}/{key}`, et non un sous-domaine d’espace de travail.
4. Donnez au compartiment l’ID exact de l’espace de travail renvoyé par dosya, pas son nom d’affichage, son slug ni un nom de dossier.
5. Retestez avec un listage limité de la racine ou une requête `HEAD`. Pour **SignatureDoesNotMatch**, examinez ensemble le secret, le chemin canonique, les paramètres de requête, les en-têtes signés, le hachage du corps, la date, la région et le service. Changer la région seule ne corrige pas un autre défaut de signature.
6. Si la requête réussit, listez un préfixe de test autorisé et vérifiez les noms des clés reçues avant de rétablir la charge habituelle du client.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Référence pour corriger le point de terminaison ou la région S3 : présentation de l’accès dosya compatible S3." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour corriger le point de terminaison ou la région S3 : présentation de l’accès dosya compatible S3. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client signe le chemin réel de la requête `/s3` et atteint le compartiment voulu. Un listage valide ne renvoie que les espaces de travail et objets autorisés par la clé API, le rôle du membre et l’éventuel ancrage de dossier.

**InvalidAccessKeyId** indique un identifiant d’accès S3 inconnu ou révoqué. **SignatureDoesNotMatch** signifie que le client et la passerelle ont calculé des requêtes canoniques ou clés de signature différentes. Cela ne prouve pas qu’une région autre que `us-east-1` a causé l’échec. **NoSuchBucket** indique un ID d’espace de travail erroné ou inaccessible à cet utilisateur.

## Guides associés

- [Connectez des outils compatibles S3](/integrations/s3-connect)
- [Dépannez l’accès S3](/troubleshooting/s3)