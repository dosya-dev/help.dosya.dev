---
{
  "articleId": "hc-api-trash-file",
  "locale": "fr",
  "revision": 2,
  "title": "Déplacer un fichier à la corbeille via l’API",
  "summary": "Mettez un fichier à la corbeille de façon idempotente avec trash_only, vérifiez sa présence parmi les éléments supprimés et évitez un second DELETE nu qui effacerait toutes les versions.",
  "category": "developers",
  "articleSlug": "api-trash-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 dans apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/files/delete-mode.ts, apps/api/src/pages/api/files/index.ts et apps/api/src/lib/access/rest-scope.ts. Aucune donnée de production n’a été supprimée.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "mettre un fichier à la corbeille via l’API",
    "protections des mutations de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1ba14ae01cd0765e32799d982d1bdb1708684da9ba013e1bed867c77eafb6ecb"
}
---
Utilisez `DELETE /api/files/:id?trash_only=1` pour automatiser une suppression récupérable. Cette protection rend les requêtes répétées inoffensives. Un DELETE nu dépend de l’état du fichier : il met un fichier actif à la corbeille, mais purge définitivement un fichier qui s’y trouve déjà.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" alt="Processus en quatre panneaux : consulter les informations de la cible active, demander une suppression récupérable, vérifier la confirmation de cette suppression et retrouver le même identifiant dans la corbeille." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment consulter les informations de la cible active, demander une suppression récupérable, vérifier la confirmation de cette suppression et retrouver le même identifiant dans la corbeille. <a class="workflow-map-full" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez une clé API avec accès complet. Le rôle dans l’espace de travail doit autoriser `delete_own_files` pour les fichiers de l’appelant ou `delete_any_file` pour ceux d’autres propriétaires.
- Notez l’identifiant du fichier, son nom, le nombre de versions et son parent actuel avant suppression.
- Les éléments supprimés occupent du stockage jusqu’à la purge définitive. La purge est irréversible.

## Étapes

1. Lisez les métadonnées de la cible et vérifiez que l’identifiant appartient à l’espace de travail voulu. Arrêtez-vous si le fichier est déjà supprimé, sauf si la tâche traite explicitement cet état.
2. Envoyez `DELETE /api/files/file_id?trash_only=1` avec la clé au porteur. N’incluez pas `permanent=1` dans la requête : ces deux paramètres ne doivent pas être combinés.
3. Pour la première mise à la corbeille, vérifiez la réponse `{ "ok": true, "permanent": false }`. La répétition de la requête sécurisée peut renvoyer `{ "ok": true, "already_trashed": true }`.
4. Interrogez `GET /api/files?deleted=1` et retrouvez le même identifiant. Sa seule absence de la liste normale ne suffit pas : les filtres et la pagination peuvent aussi masquer un élément.
5. Conservez la confirmation de mise à la corbeille dans le dossier de la tâche. Ne répétez pas un DELETE sans paramètre comme simple nouvelle tentative : le serveur interpréterait l’état supprimé comme une autorisation de purge.
6. Si la suppression définitive est explicitement approuvée, envoyez `DELETE /api/files/file_id?permanent=1` et vérifiez l’absence du fichier dans la liste des éléments supprimés. Cette action est irréversible et toutes les versions sont irrécupérables.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Présentation pour développeurs dosya : accès à l’API et aux SDK pour déplacer un fichier à la corbeille via l’API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation pour développeurs fournit les accès à l’API et aux SDK cités dans « Déplacer un fichier à la corbeille via l’API ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La requête sécurisée déplace un fichier actif vers la corbeille. Une répétition renvoie `already_trashed` au lieu de le purger. Le stockage utilisé ne diminue qu’après une suppression définitive demandée séparément.

## Dépannage

**Le fichier manque dans la liste des éléments supprimés.** Vérifiez la pagination, l’espace de travail et le statut de réponse avant de réessayer.

**La requête renvoie 403.** Vérifiez l’accès complet de la clé, les droits liés au propriétaire et les verrous.

**La réponse à un DELETE nu a été perdue.** Consultez la liste normale et celle des éléments supprimés avant tout nouvel appel. Ne réessayez jamais sans paramètre sur un élément peut-être déjà dans la corbeille.

## Guides associés

- [Utiliser les opérations sur les dossiers](/developers/api-folder-operations)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
