---
{
  "articleId": "hc-api-key-scopes",
  "locale": "fr",
  "revision": 3,
  "title": "Choisir les droits d’une clé API : lecture, importation ou accès total",
  "summary": "Choisissez Lecture seule, Importation uniquement ou Accès total selon l’opération requise, puis vérifiez qu’une requête autorisée réussit et qu’une requête hors de la portée choisie est refusée.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts et apps/api/src/middleware.ts. En production : les exemples de droits révisés restent à vérifier sur le service réel.",
  "related": [
    "hc-api-key",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "portée de clé API",
    "clé de lecture",
    "clé d’importation",
    "accès total",
    "moindre privilège",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "acbb72215dd340b24f9550bce9dce558fc301893ceddf207175b545fbf7f1bd5"
}
---
Les droits dosya forment des classes d’opérations distinctes, sans hiérarchie cumulative. **Importation uniquement** n’inclut pas la lecture et les protocoles activés n’ajoutent jamais de capacité manquante.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" alt="Quatre volets : comparer les droits de lecture, d’importation et d’accès total, y rattacher les méthodes du client, tester une requête autorisée et vérifier le refus d’une opération hors portée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : comparer les droits de lecture, d’importation et d’accès total, y rattacher les méthodes du client, tester une requête autorisée et vérifier le refus d’une opération hors portée. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Modèle de droits

**Lecture seule** permet de lister et télécharger. **Importation uniquement** autorise les transactions d’importation et la création de dossiers de destination, sans lister ni supprimer les données existantes. **Accès total** couvre lecture, importation, déplacement, suppression et autres modifications de gestion, sous réserve du rôle du membre et des restrictions.

Pour REST, GET, HEAD et OPTIONS exigent normalement la lecture. Toutes les routes `/api/upload/*` et `POST /api/folders` exigent l’écriture. Par défaut, les mutations non classées nécessitent **Accès total**.

## Étapes

1. Notez les routes et méthodes exactes que le client appellera, y compris celles utilisées pour les vérifications ou le nettoyage.
2. Choisissez **Lecture seule** pour uniquement lister ou télécharger, ou **Importation uniquement** si la tâche ne fait qu’importer et peut être vérifiée ailleurs.
3. Ne choisissez **Accès total** que si le processus doit renommer, déplacer, partager, supprimer ou combiner lectures et écritures restreintes.
4. Ajoutez des limites de protocole, d’espace de travail, d’origine, d’usage et d’expiration en gardant à l’esprit qu’elles ne remplacent pas les droits d’opération.
5. Générez la clé et exécutez une requête prévue dont le statut et le résultat confirment la capacité choisie.
6. Exécutez une requête sans risque hors de la catégorie choisie et vérifiez que la réponse est `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Précision sur l’importation

La carte **Importation uniquement** indique **Ajouter des fichiers. Impossible de lire ou de supprimer ceux déjà présents.** Sur la route d’importation, un fichier actif de même nom peut recevoir une nouvelle version. Utilisez un nom unique si l’intégration ne doit jamais modifier l’historique d’un fichier existant.

L’accès effectif est l’intersection des droits, de l’interface choisie, du périmètre d’espace de travail ou de dossier, du rôle actuel, des conditions d’IP et d’heure, des limites d’usage, des règles du forfait et des verrous du contenu. **Accès total** ne contourne aucun de ces contrôles.

Les clés ne sont pas modifiables après création. Pour élargir ou réduire les droits d’un identifiant de production, dupliquez ses paramètres disponibles, générez un secret, migrez le client et révoquez l’ancienne clé après validation.

## Résultat attendu

La clé n’effectue que les opérations de la classe requise. La requête volontairement hors portée reçoit le refus exact. Aucune restriction n’est prise pour une autorisation supplémentaire.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Étape de définition des droits d’une clé API dosya : choix de lecture, d’importation ou d’accès total pour un identifiant aux droits minimaux." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Choisissez les droits minimaux et vérifiez ce qu’ils autorisent comme ce qu’ils refusent. <a href="/screenshots/api-key-permission-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Limiter une clé à un dossier](/developers/api-key-folder-access)
- [Limiter les protocoles](/developers/api-key-protocols)
