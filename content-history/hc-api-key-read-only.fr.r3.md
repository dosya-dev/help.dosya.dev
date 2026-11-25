---
{
  "articleId": "hc-api-key-read-only",
  "locale": "fr",
  "revision": 3,
  "title": "Créer une clé API dosya en lecture seule",
  "summary": "Créez une clé Lecture seule pour lister et télécharger des fichiers, limitez son périmètre avec des restrictions compatibles et vérifiez que sa portée interdit de créer un dossier.",
  "category": "developers",
  "articleSlug": "api-key-read-only",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts et apps/api/src/lib/kv-defer.ts. En production : les contrôles de portée Read only n’ont pas encore été répétés pour ce texte.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "clé API en lecture seule",
    "opérations de clé API",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "328b8e18f42dcf48c5fc238c0f68263bf231a265789ae2b637de36483639e4ec"
}
---
Un identifiant **Lecture seule** permet de lister et télécharger, sans ouvrir de transaction d’importation ni modifier les données stockées. Utilisez-le pour produire des rapports, consulter des sauvegardes ou réaliser des inventaires.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" alt="Quatre volets : choisir Lecture seule, limiter la clé REST à un espace de travail, exécuter GET files avec succès et recevoir une réponse 403 liée à la portée lors de POST folders." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : choisir **Lecture seule**, limiter la clé REST à un espace de travail, exécuter GET files avec succès et recevoir une réponse 403 liée à la portée lors de POST folders. <a class="workflow-map-full" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Définir un périmètre compatible

La carte indique **Lister et télécharger. Impossible d’importer, de déplacer ou de supprimer quoi que ce soit.** Pour un client REST, choisissez **API REST** et, au besoin, une restriction à un espace de travail. N’ajoutez pas d’ancrage de dossier pour REST : les identifiants ainsi restreints fonctionnent seulement via WebDAV ou S3.

Le rôle actuel doit inclure `access_files`. Les ressources masquées ou verrouillées restent soumises à leurs contrôles habituels.

## Étapes

1. Ouvrez **Profil → Clés API**, sélectionnez **Créer une clé API** et donnez à la clé un nom distinct associé au client utilisé pour les rapports ou le téléchargement.
2. Choisissez **Lecture seule** sous **Que peut-elle faire ?**, puis ouvrez **Restrictions et expiration**.
3. Autorisez **API REST**, limitez la clé à l’espace de travail voulu si possible et réglez les restrictions d’origine, d’usage ou d’expiration adaptées à la tâche.
4. Sélectionnez **Générer la clé**, copiez le secret lors de son unique affichage et stockez-le dans le système d’identifiants du client.
5. Vérifiez les droits accordés avec `GET /api/files?workspace_id=wks_…` et confirmez que la réponse contient la liste attendue.
6. Vérifiez le refus avec une requête `POST /api/folders` visant un dossier de test jetable. Vérifiez que la réponse est un 403 lié à la portée et confirmez qu’aucun dossier n’a été créé.

## Limite de la portée

REST traite GET, HEAD et OPTIONS comme des lectures. Les routes POST documentées de téléchargement groupé sont classées en lecture, car elles renvoient des octets existants. Les routes d’importation et `POST /api/folders` exigent l’écriture. Renommer, déplacer, partager et supprimer exigent généralement **Accès total**.

La requête de création de dossier refusée indique `This credential's scope is 'read' and cannot perform POST /api/folders`. Un autre 403 peut venir de l’interface, de la restriction d’espace de travail, du rôle ou d’un verrou et doit être diagnostiqué séparément.

La révocation supprime définitivement la ligne de clé et programme l’invalidation du cache REST/S3. L’authentification en cache peut rester valide jusqu’à cinq minutes. Arrêtez le client et vérifiez le refus de l’ancien secret avant de considérer l’accès fermé. Ne conservez un identifiant de lecture en production qu’après la réussite de l’opération prévue de listage ou de téléchargement et la vérification du refus de modification.

## Résultat attendu

L’identifiant renvoie les métadonnées ou téléchargements autorisés. Le test de création sans risque est refusé avant toute modification, et la limite de l’espace de travail reste intacte.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Créer une clé API dosya en lecture seule » : vue d’ensemble API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Créer une clé API dosya en lecture seule » : vue d’ensemble de l’API REST dosya avec les liens **Get API Key** et **View SDKs**. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer une clé API](/developers/api-key)
- [Choisir les portées de clé](/developers/api-key-scopes)
