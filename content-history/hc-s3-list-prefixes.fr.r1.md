---
{
  "articleId": "hc-s3-list-prefixes",
  "locale": "fr",
  "revision": 1,
  "title": "Listez les dossiers et préfixes via S3",
  "summary": "Listez un espace de travail dosya par préfixe et séparateur /, parcourez chaque page de 1 000 clés et distinguez les objets fichiers des préfixes communs de dossiers.",
  "category": "integrations",
  "articleSlug": "s3-list-prefixes",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 du guide « Listez les dossiers et préfixes via S3 » sur l’implémentation publiée : `apps/api/src/lib/s3/operations/list-buckets.ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/pages/s3/[...path].ts`. La version de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "s3 lister préfixes",
    "opérations des clients compatibles S3",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "15d9bc46f354a22e3e8cea0fa790f6b8600c7f3b6884266d307bdefec36a46b4"
}
---
dosya associe chaque espace de travail à un compartiment S3 nommé par son ID. Les noms de fichiers et dossiers deviennent des clés. Le séparateur / renvoie les fichiers immédiats comme objets et les dossiers immédiats dans `CommonPrefixes`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour lister les dossiers et préfixes via S3 : utiliser l’ID exact de l’espace de travail comme compartiment, pas son nom d’affichage. Lister avec le séparateur / et au plus 1 000 clés par page. Cibler un préfixe enfant en respectant sa casse et son / final. Suivre les jetons de continuation page par page jusqu’à ce que le champ IsTruncated vaille false." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le processus de listage des dossiers et préfixes via S3 : « Utilisez l’ID exact de l’espace de travail comme compartiment, pas son nom d’affichage. », puis « Listez avec le séparateur / et au plus 1 000 clés par page. », « Ciblez un préfixe enfant en respectant sa casse et son / final. » et enfin « Suivez les jetons de continuation page par page jusqu’à ce que le champ IsTruncated vaille false. ». <a class="workflow-map-full" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Utilisez une clé API autorisant la lecture ou l’accès total, avec S3 autorisé. Une clé limitée à l’importation peut lister les compartiments pour établir la connexion du client, mais le listage d’objets renvoie **AccessDenied: API key scope 'upload' cannot list files**. Le rôle du membre doit autoriser S3 et l’accès aux fichiers.

Une clé avec ancrage de dossier prend ce dossier comme racine logique. Les préfixes sont relatifs à l’ancrage : n’ajoutez pas le chemin parent masqué.

## Étapes

1. Listez les compartiments et choisissez la valeur `wks_…` exacte de l’espace de travail, jamais son nom d’affichage.
2. Interrogez la racine avec `delimiter=/` et `max-keys` inférieur ou égal à `1000`.
3. Séparez les entrées `Contents` des `CommonPrefixes`. Un préfixe commun finit par `/` et représente un dossier dosya.
4. Choisissez un préfixe enfant, comme `photos/`, et relancez le listage avec cette casse exacte et le / final.
5. Si `IsTruncated` vaut true, transmettez `NextContinuationToken` à la requête V2 suivante. Les clients V1 doivent poursuivre avec `NextMarker`.
6. Arrêtez-vous seulement lorsque la dernière page n’est plus tronquée. Comparez alors l’ensemble complet au dossier autorisé dans dosya.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Référence pour lister les dossiers et préfixes via S3 : présentation de l’accès dosya compatible S3." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour lister les dossiers et préfixes via S3 : présentation de l’accès dosya compatible S3. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client parcourt l’arborescence dosya accessible sans omettre d’entrées après les 1 000 premiers résultats. Un préfixe de fichier exact renvoie ce seul fichier. Un préfixe de nom partiel filtre les éléments du même niveau. Un préfixe inexistant donne un résultat vide, sans élargir la recherche à la racine du compartiment.

Si le compartiment apparaît sans son contenu, vérifiez la portée de la clé API, les droits de fichiers du rôle du membre, les règles des fichiers masqués et tout ancrage de dossier. Une clé restreinte à un espace de travail ne liste que celui-ci.

## Guides associés

- [Connectez un client S3](/integrations/s3-connect)
- [Restreignez les droits S3](/developers/s3-permissions)