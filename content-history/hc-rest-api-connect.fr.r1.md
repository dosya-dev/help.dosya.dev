---
{
  "articleId": "hc-rest-api-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Premiers pas avec l’API REST de stockage cloud",
  "summary": "Créez une clé REST en lecture seule, listez espaces de travail et fichiers avec curl, puis diagnostiquez authentification, accès et reprises sans modifier les données stockées.",
  "category": "developers",
  "articleSlug": "rest-api-quickstart",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 14/10/2026. Éléments examinés : src/pages/developer/api.astro ; apps/api/src/middleware.ts ; apps/api/src/lib/api-key-auth.ts ; apps/api/src/lib/api-key-auth.unit.test.ts ; apps/api/src/lib/api-key-limits.ts ; apps/api/src/pages/api/me/api-keys/index.ts ; apps/api/src/lib/auth-guards.ts ; apps/api/src/lib/access/rest-scope.ts ; apps/api/src/lib/access/conditions.ts ; apps/api/src/pages/api/workspaces/index.ts ; apps/api/src/pages/api/files/index.ts ; apps/api/src/lib/paging.ts ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/api/src/pages/api/files/[id]/download-url.ts ; apps/api/src/lib/listing/folder-listing-core.ts ; apps/api/src/lib/access/rest-scope.unit.test.ts ; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts. Contrats et tests du dépôt vérifiés localement. Aucune requête ni aucun identifiant de production utilisés.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "API REST",
    "premiers pas API",
    "jeton au porteur",
    "intégration API",
    "requête HTTP",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1335b2d00671adbbbec3fd70b8ed44cf95ba1d9205a82c68bd197fc4edcd1ea"
}
---
Utilisez l’API REST de stockage cloud à `https://api.dosya.dev/api` pour lister vos espaces de travail, choisir une destination et lire ses fichiers. Ce guide envoie des requêtes de lecture authentifiées sans modifier les fichiers stockés. L’API utilise `/api` : n’ajoutez ni `/v1` ni `/v2`.

## Créez l’identifiant de test

1. Connectez-vous sur [Profil → Clés API](https://app.dosya.dev/profile/api) et choisissez **Créer une clé API**.
2. Saisissez un nom reconnaissable dans **À quoi sert-elle ?** et choisissez **Read only** sous **Que peut-elle faire ?**
3. Dépliez **Restrictions et expiration**. Sous **Protocoles**, choisissez **Uniquement les protocoles choisis** et cochez **API REST**. Sélectionnez l’**Espace** voulu si l’intégration doit se limiter à un espace de travail. Laissez **Dossier** vide : les clés ordinaires avec ancrage de dossier sont refusées via REST.
4. Choisissez **Expire dans 30 jours**, vérifiez le résumé, puis sélectionnez **Générer la clé**. Copiez le jeton `dos_` complet dans la boîte **La clé … est prête** avant de choisir **Terminer**. La liste des clés ne pourra plus le révéler.

Un compte gratuit accepte trois clés API, et les autres forfaits au plus 20 pour tout le compte. Les clés expirées comptent aussi. Les droits d’une clé restreignent l’accès de votre compte, sans vous accorder d’appartenance à un espace de travail ni de droit de rôle manquant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" alt="Processus « Connecter une petite intégration à l’API REST » : stockez le secret dans une variable d’environnement ou un gestionnaire de secrets. Testez une opération connue comme interdite, puis révoquez la clé jetable." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus « Connecter une petite intégration à l’API REST » : stockez le secret dans une variable d’environnement ou un gestionnaire de secrets. Testez une opération connue comme interdite, puis révoquez la clé jetable. <a class="workflow-map-full" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : envoyez la première requête

Les exemples exigent un shell, curl et Python 3. Définissez `DOSYA_API_KEY` via un gestionnaire de secrets ou une invite interactive. Ne remplacez jamais la variable par un vrai jeton dans une commande enregistrée. Voici une option interactive pour Bash :

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o workspaces.json
python3 -c 'import json; d=json.load(open("workspaces.json")); print([(w["id"],w["name"]) for w in d["workspaces"]])'
```

Une requête réussie renvoie HTTP **200**, avec `ok: true` et un tableau `workspaces`. Utilisez un ID d’espace de travail renvoyé, pas son nom d’affichage. Une clé limitée à un espace de travail ne voit que celui-ci. Un tableau vide ne prouve pas que le compte n’a aucun espace de travail : vérifiez le périmètre de la clé et votre appartenance actuelle.

Listez les fichiers du dossier racine d’un espace de travail :

```bash
DOSYA_WORKSPACE_ID='REPLACE_WITH_RETURNED_WORKSPACE_ID'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' --data-urlencode 'per_page=100' \
  -o files.json
python3 -m json.tool files.json
```

La liste contient 100 éléments par page par défaut et accepte `per_page` de 10 à 500. Fournissez `folder_id` pour un sous-dossier connu. Les ID de fichiers renvoyés servent aux routes de métadonnées et de téléchargement. Votre rôle dans l’espace de travail doit autoriser l’accès à la page des fichiers. Les contenus masqués et restrictions de dossiers peuvent limiter la liste.

## Vérifiez les erreurs avant d’ajouter l’écriture

| Réponse | Action |
| --- | --- |
| **401**, `Invalid or expired API key` | Utilisez le jeton complet, vérifiez expiration et révocation, et gardez l’en-tête exact `Authorization: Bearer …`. |
| **403**, `This API key is not permitted to use the api surface` | Incluez API REST dans les protocoles de l’identifiant. |
| **403**, `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway` | Générez une clé REST limitée à un espace de travail, sans ancrage de dossier. |
| **403**, `This API key is restricted to specific source addresses` | Envoyez depuis une adresse autorisée, sans falsifier les en-têtes de transfert. |
| **403**, `This API key is being used outside its allowed hours` | Vérifiez le fuseau horaire, les jours et la plage hebdomadaire choisis. |
| **429** avec `Retry-After` | Attendez le nombre de secondes indiqué. Ralentissez les requêtes simultanées plutôt que de réessayer en boucle. |
| **503**, `Service temporarily unavailable` | Gardez l’identifiant et réessayez après les cinq secondes indiquées. Cette erreur de recherche d’authentification ne justifie pas de remplacer la clé. |

Après l’authentification, les protocoles, l’adresse et l’horaire, l’ancrage de dossier, les droits et la restriction d’espace de travail sont vérifiés avant de débiter le compteur de requêtes. Une clé **Read only** peut lister et télécharger. Toute écriture est refusée par un message indiquant les droits, la méthode et le chemin. Ne testez pas cette limite sur des données précieuses avec une clé à accès total.

Le statut HTTP et le champ JSON `error` identifient l’erreur. Beaucoup de réponses JSON ont `ok`, mais la route d’URL de téléchargement renvoie `url`, `size`, `name` et `region` sans champ `ok`. Validez la réponse propre à la route, sans supposer un format universel. Conservez le statut, l’erreur et tout identifiant de requête fourni, en masquant l’en-tête d’autorisation.

## Résultat attendu et nettoyage du test

Comparez les ID d’espaces de travail et noms de fichiers à ceux affichés dans l’application connectée. La consultation de la liste n’importe ni ne supprime de fichier, ne crée aucun lien de partage et n’envoie aucun fichier à un destinataire. Ne conservez que les métadonnées autorisées.

À la fin du test, revenez à **Profil → Clés API**, dépliez la clé de test, choisissez **Révoquer**, puis confirmez avec **Révoquer**. La révocation est irréversible : les intégrations utilisant cet identifiant ne peuvent plus s’authentifier. Créer, lister et supprimer les clés par ID exige une session connectée : un jeton au porteur ne peut créer ni administrer d’autres clés. En production, séparez les identifiants de lecture, d’importation et de gestion. Vérifiez le résultat d’une écriture incertaine avant de renvoyer la requête.

## Guides associés

- [Créer et gérer les clés API](/developers/api-key)
- [Importer les octets d’un fichier et reprendre les transferts multipart](/developers/api-upload-file)
- [Télécharger via une URL signée temporaire](/developers/api-download-file)
- [Enregistrer et vérifier un récepteur de webhook](/developers/webhook-create)
