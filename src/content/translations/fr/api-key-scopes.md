---
{
  "articleId": "hc-api-key-scopes",
  "locale": "fr",
  "revision": 4,
  "title": "Choisir les droits d’une clé API : lecture, importation, sauvegarde ou accès total",
  "summary": "Choisissez Lecture seule, Importation uniquement, Sauvegarde ou Accès total selon les opérations requises par le client, puis vérifiez qu’une requête autorisée réussit et qu’une requête hors de la portée choisie est refusée.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Vérification locale le 11/12/2026 à partir de apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts et apps/api/src/middleware.ts. En production : le droit Sauvegarde et le refus des importations de même nom par Importation uniquement sont actifs ; les exemples n’ont pas été exécutés sur le service réel pour cette révision.",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "portée de clé API",
    "clé de lecture",
    "clé d’importation",
    "clé de sauvegarde",
    "accès total",
    "moindre privilège",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "c3d7b0d96358c5234f7033561264ef4cd66d724726768f3804c8af56b6cda33d"
}
---
Les droits dosya forment des classes d’opérations distinctes, sans hiérarchie cumulative. **Importation uniquement** n’inclut pas la lecture, **Sauvegarde** ajoute la lecture et les nouvelles versions sans jamais permettre de retirer quoi que ce soit, et les protocoles activés n’ajoutent jamais de capacité manquante.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="Quatre volets : comparer les quatre droits, réserver Accès total à la suppression et au partage, tester une requête autorisée et vérifier le refus d’une opération hors portée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : comparer Lecture seule, Importation uniquement, Sauvegarde et Accès total, réserver Accès total à la suppression et au partage, tester une requête autorisée et vérifier le refus d’une opération hors portée. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Modèle de droits

**Lecture seule** permet de lister et télécharger. **Importation uniquement** autorise les transactions d’importation et la création de dossiers de destination, sans lister les données existantes ni modifier un fichier déjà présent. **Sauvegarde** réunit les deux et peut aussi ajouter une nouvelle version d’un fichier existant ; elle ne peut ni supprimer, ni mettre à la corbeille, ni renommer, déplacer, copier ou partager, ni gérer les membres, les clés ou les paramètres. **Accès total** couvre toutes les opérations que le rôle du membre autorise, sous réserve des restrictions de la clé.

Pour REST, GET, HEAD et OPTIONS exigent normalement la lecture. Toutes les routes `/api/upload/*` et `POST /api/folders` exigent l’écriture. Les routes de synchronisation utilisées par `dosya sync` et `dosya upload --skip-existing` (`/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` et `/api/sync/chunks/*`) exigent à la fois la lecture et l’écriture, que seuls **Sauvegarde** et **Accès total** réunissent. Par défaut, les mutations non classées nécessitent **Accès total**.

## Étapes

1. Notez les routes et méthodes exactes que le client appellera, y compris celles utilisées pour les vérifications ou le nettoyage.
2. Choisissez **Lecture seule** pour uniquement lister ou télécharger, **Importation uniquement** si la tâche ne fait qu’ajouter de nouveaux fichiers et que la vérification se fait ailleurs, ou **Sauvegarde** si une tâche automatique importe, renvoie les fichiers modifiés sous forme de versions et contrôle elle-même le résultat.
3. Ne choisissez **Accès total** que si le processus doit renommer, déplacer, partager, supprimer ou gérer l’espace de travail.
4. Ajoutez des limites de protocole, d’espace de travail, d’origine, d’usage et d’expiration en gardant à l’esprit qu’elles ne remplacent pas les droits d’opération.
5. Générez la clé et exécutez une requête prévue dont le statut et le résultat confirment la capacité choisie.
6. Exécutez une requête sans risque hors de la catégorie choisie et vérifiez que la réponse est `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Précision sur l’importation

La carte **Importation uniquement** indique **Ajouter des fichiers. Impossible de lire ou de supprimer ceux déjà présents.** Une importation qui vise un fichier actif, par son ID ou par un nom déjà présent dans le dossier, est refusée avec `This API key can only upload new files; it cannot replace an existing file.` Un fichier placé dans la corbeille ne compte pas : l’importation crée alors un nouveau fichier à côté de lui.

La carte **Sauvegarde** indique **Lire, importer et ajouter de nouvelles versions. Impossible de supprimer, renommer, déplacer ou partager.** Avec une clé Sauvegarde, la même importation devient une nouvelle version et les octets précédents restent dans l’historique des versions du fichier. Chaque espace de travail conserve un nombre limité de versions par fichier : à force de réimporter le même fichier, sa version la plus ancienne finit par disparaître.

L’accès effectif est l’intersection des droits, de l’interface choisie, du périmètre d’espace de travail ou de dossier, du rôle actuel, des conditions d’IP et d’heure, des limites d’usage, des règles du forfait et des verrous du contenu. **Accès total** ne contourne aucun de ces contrôles.

Les clés ne sont pas modifiables après création. Pour élargir ou réduire les droits d’un identifiant de production, dupliquez ses paramètres disponibles, générez un secret, migrez le client et révoquez l’ancienne clé après validation.

## Résultat attendu

La clé n’effectue que les opérations de la classe requise. La requête volontairement hors portée reçoit le refus exact. Aucune restriction n’est prise pour une autorisation supplémentaire.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Étape de définition des droits d’une clé API dosya : choix Lecture seule, Importation uniquement, Sauvegarde et Accès total pour un identifiant aux droits minimaux." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Choisissez les droits minimaux et vérifiez ce qu’ils autorisent comme ce qu’ils refusent. <a href="/screenshots/api-key-permission-2026-12-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Créer une clé API de sauvegarde](/developers/api-key-backup)
- [Limiter une clé à un dossier](/developers/api-key-folder-access)
- [Limiter les protocoles](/developers/api-key-protocols)
