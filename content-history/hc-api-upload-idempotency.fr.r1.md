---
{
  "articleId": "hc-api-upload-idempotency",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser les clés d’idempotence pour importer via l’API",
  "summary": "Protégez l’importation en un appel par une clé d’idempotence UUID v4, distinguez répétition et opération en cours, et refusez la réutilisation accidentelle pour d’autres octets.",
  "category": "developers",
  "articleSlug": "api-upload-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/pages/api/upload/file.ts, apps/api/src/lib/upload/idempotency.ts et apps/api/src/lib/upload/idempotency.unit.test.ts. Aucune importation créée en production.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "idempotence des importations API",
    "sessions d’importation API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dae4684e1ca9732a7e7890fdcd4af5d04df88fb91eeb2a021c10693462530d53"
}
---
L’idempotence de dosya s’applique à la route en un appel `PUT /api/upload/file`. Envoyez une valeur UUID v4 dans `X-Dosya-Idempotency-Key`. Les routes de session multipart ont leur propre contrat de reprise par numéro de partie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : associer une clé UUID v4, garder le premier reçu 201, reconnaître une répétition identique et s’arrêter si la clé a été réutilisée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment associer une clé UUID v4, garder le premier reçu 201, reconnaître une répétition identique et s’arrêter si la clé a été réutilisée. <a class="workflow-map-full" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Générez un nouvel UUID v4 par importation logique et conservez-le avec cette tâche jusqu’à vérification du résultat.
- Gardez le même espace de travail, dossier, nom de fichier brut et `Content-Length` à chaque essai : ils forment l’empreinte de requête.
- Le corps de la requête doit pouvoir être renvoyé avant d’activer les tentatives automatiques.

## Étapes

1. Créez un UUID v4 comme `3fa85f64-5717-4562-b3fc-2c963f66afa6` et associez-le au chemin source local et à la destination prévue.
2. Envoyez `PUT /api/upload/file?file_name=report.pdf&folder_id=folder_id` avec le `Content-Length` exact, le jeton au porteur, le corps et `X-Dosya-Idempotency-Key`.
3. Sur HTTP 201, conservez le reçu du fichier renvoyé. Le serveur garde l’enregistrement d’idempotence terminé pendant 86 400 secondes : une nouvelle tentative correspondante peut récupérer la réponse.
4. Après une panne de transport au résultat incertain, répétez la requête à l’identique avec la même clé. HTTP 200 et `X-Dosya-Idempotent-Replay: true` indiquent que dosya renvoie le résultat précédent sans second fichier.
5. Sur HTTP 409 avec `Retry-After: 5`, une autre requête correspondante est encore en cours. Attendez et réessayez : une opération abandonnée peut être reprise par une autre requête après 600 secondes.
6. Sur 409 avec le code `idempotency_key_reused`, arrêtez. La clé a été associée à un autre espace de travail, à un autre dossier, à un autre nom de fichier brut ou à une autre taille déclarée. Ne créez une nouvelle clé que pour une véritable nouvelle importation.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur dosya : accès à l’API et aux SDK pour utiliser les clés d’idempotence des importations API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur donne accès à l’API et aux SDK cités dans « Utiliser les clés d’idempotence pour importer via l’API ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La première importation acceptée renvoie 201. Une répétition identique renvoie le même résultat logique avec l’état 200 et l’en-tête de répétition. Une empreinte différente est refusée pour éviter de créer des données incertaines.

## Dépannage

**Le corps ne peut pas être renvoyé.** Stockez-le dans un fichier temporaire avant la première requête ou désactivez les tentatives automatiques.

**Réponse 409 sans code de réutilisation.** Respectez `Retry-After: 5`. Ne créez pas de nouvelle clé tant que l’opération d’origine peut encore aboutir.

**Les octets du fichier ont changé, mais pas la taille.** Vérifiez l’intégrité avec `X-Dosya-Sha256` et utilisez une nouvelle clé d’idempotence pour la nouvelle importation logique.

## Guides associés

- [Importer avec l’API](/developers/api-upload-file)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
