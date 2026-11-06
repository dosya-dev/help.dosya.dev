---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "fr",
  "revision": 1,
  "title": "Créer une clé API dosya réservée aux importations",
  "summary": "Créez une clé REST Importation uniquement, lancez et terminez un transfert de fichier sans accès aux listes, puis vérifiez le résultat dans la réponse ou une autre vue fiable.",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/upload-page-gate.unit.test.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/folders/index.ts et apps/web/src/lib/api-keys.ts. En production, la transaction Importation uniquement et les contrôles de refus restent à retester.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "clé API importation uniquement",
    "opérations des clés API",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "044a824191533f00ef2040c21cec6d811b506e99344750ca3350f931bcd722be"
}
---
Un identifiant REST **Importation uniquement** peut créer des dossiers et effectuer une transaction d’importation, y compris sa requête d’état. La même clé ne peut pas ensuite lister le fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="Quatre vues : création d’une clé REST Importation uniquement, lancement d’un transfert au nom unique, sauvegarde de sa confirmation de fin et vérification du refus de GET files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : création d’une clé REST Importation uniquement, lancement d’un transfert au nom unique, sauvegarde de sa confirmation de fin et vérification du refus de GET files. <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Configuration compatible

La carte d’autorisation indique **Ajouter des fichiers. Impossible de lire ou de supprimer ceux déjà présents.** Sélectionnez l’interface **API REST** et, si possible, une restriction à un espace de travail. L’ancrage de dossier bloque tout accès REST : définissez donc la destination avec `folder_id` dans chaque corps d’initialisation d’importation.

Une importation REST ordinaire exige `upload_files` et `access_upload` dans le rôle de l’espace de travail. Seul SFTP contourne `access_upload`, car `access_sftp` régit cette passerelle. Créer le dossier de destination exige aussi `create_folders`.

## Étapes

1. Ouvrez **Profil → Clés API**, appuyez sur **Créer une clé API**, nommez la tâche d’importation et choisissez **Importation uniquement**.
2. Sous **Restrictions et expiration**, activez **API REST**, limitez la clé à l’espace de travail de destination et laissez l’ancrage de dossier vide.
3. Générez le secret affiché une seule fois, puis lancez un petit test au nom unique avec `POST /api/upload/init` et le `folder_id` voulu.
4. Envoyez les octets via les URL renvoyées, PUT unique ou multipart, et conservez `file.id` et la taille réelle `size_bytes` de la réponse de finalisation.
5. Essayez `GET /api/files?workspace_id=wks_…` avec l’identifiant d’importation et exigez un refus lié aux droits plutôt qu’une liste.
6. Vérifiez le nouveau fichier via sa confirmation de fin, l’interface dosya ou un autre identifiant de lecture fiable. Révoquez ensuite la clé de test si elle est jetable.

## Opérations autorisées et refusées

Tout le préfixe `/api/upload` relève de l’écriture, même sa route GET d’état : la clé ayant créé une session peut donc la reprendre. `POST /api/folders` relève aussi de l’écriture. Lectures ordinaires, déplacements, suppressions et modifications de gestion sont exclus d’Importation uniquement.

Le refus de lister produit `This credential's scope is 'upload' and cannot perform GET /api/files`. Les règles d’interface, de restriction, de rôle, de taille, de quota, d’extension, de verrouillage et de simultanéité peuvent refuser l’importation plus tôt, avec leurs propres messages.

À la finalisation, un fichier actif de même nom peut recevoir une nouvelle version. Pour créer sans remplacement, utilisez un nom de destination unique. La finalisation valide le stockage et les métadonnées du fichier. Supprimer ensuite le résultat exige le processus normal de mise en corbeille.

## Résultat attendu

La confirmation d’importation identifie le fichier stocké, une vue indépendante confirme sa destination et la même clé reçoit une erreur 403 lorsqu’elle tente de lister les fichiers de l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Clé API dosya réservée aux importations » : aperçu de l’API REST dosya et liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Clé API dosya réservée aux importations » : aperçu de l’API REST dosya et liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer une clé API](/developers/api-key)
- [Choisir les droits des clés](/developers/api-key-scopes)
