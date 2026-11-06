---
{
  "articleId": "hc-api-stream-download",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer un téléchargement API sur disque en continu",
  "summary": "Suivez la redirection de téléchargement contrôlée de dosya sans transmettre la clé API, écrivez le flux du stockage sur disque et validez le fichier avec ses métadonnées.",
  "category": "developers",
  "articleSlug": "api-stream-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 avec apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/[id]/download-url.ts, apps/api/src/pages/api/files/[id]/raw.ts et apps/api/src/lib/download-ttl.ts. Aucun téléchargement depuis la production n’a été effectué.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "télécharger en continu via l’API",
    "processus de lecture de l’API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "95d99f815c9dac9ded90c7251be6e135ec444f65be10a3e511bcd0ce67e8d2af"
}
---
La route de téléchargement standard autorise la requête, puis renvoie HTTP 302 vers une URL de stockage présignée valable cinq minutes. La route brute reste sur dosya et accepte les plages d’octets. Ces contrats sont distincts : une réponse 302 n’est pas un flux de fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" alt="Processus en quatre panneaux : noter les métadonnées du fichier, capturer l’URL contrôlée de la réponse 302, recevoir le flux sans identifiant dosya et vérifier le nombre d’octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma couvre la consignation des métadonnées du fichier, la capture de l’URL contrôlée de la réponse 302, la réception du flux sans identifiant dosya et la validation du nombre d’octets. <a class="workflow-map-full" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Une clé API autorisant la lecture suffit, mais le rôle dans l’espace de travail doit donner accès à la page **Fichiers** et inclure `download_files`.
- Relevez l’identifiant du fichier. Ajoutez `version=N` pour une version précédente ou `ut=token` uniquement si votre processus a reçu un jeton de déverrouillage.
- Écrivez dans un chemin local temporaire pour qu’une réponse interrompue ne remplace jamais un fichier vérifié.

## Étapes

1. Récupérez d’abord les métadonnées et notez le nom et la taille attendus. Refusez la tâche si la version ou le contexte de déverrouillage choisi diffère de celui prévu par l’appelant.
2. Demandez `GET /api/files/file_id/download` sans suivi automatique des redirections. Exigez 302 et lisez `Location`. L’URL signée expire normalement après 300 secondes.
3. Ouvrez `Location` dans une requête distincte, sans `Authorization` ni clé API dosya. Écrivez les blocs de réponse dans le fichier temporaire au fil de leur arrivée, sans mettre l’objet entier en mémoire tampon.
4. Vous pouvez aussi appeler `GET /api/files/file_id/download-url`. Son JSON contient `url`, `size`, `name` et `region`. La durée de validité demandée vaut 300 secondes par défaut et ne peut dépasser 3 600 secondes.
5. Pour télécharger des octets avec reprise, utilisez `GET /api/files/file_id/raw` avec `Range: bytes=start-`. Attendez 206 et `Accept-Ranges`. Une plage hors de l’objet renvoie 416.
6. À la fermeture du flux, comparez le nombre d’octets écrits à celui indiqué dans les métadonnées ou à `size` de download-url. Ne renommez le fichier temporaire vers sa destination finale qu’après validation.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Présentation développeur dosya : accès API et SDK pour enregistrer un téléchargement API en continu sur disque." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation développeur fournit les accès API et SDK cités dans « Enregistrer un téléchargement API sur disque en continu ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client enregistre l’objet complet sans exposer son identifiant API à l’hôte de stockage. Un téléchargement complet contient le nombre d’octets attendu ; une requête brute reprise renvoie la plage restante correcte.

## Dépannage

**La première réponse est 302.** C’est la réponse de réussite prévue par la route standard. Suivez `Location` dans une requête sans identifiant.

**L’URL signée a expiré.** Demandez une nouvelle URL après réautorisation, sans modifier sa chaîne de requête.

**La requête brute renvoie 416.** Comparez la taille locale partielle à la taille distante actuelle. Recommencez si le fichier partiel la dépasse ou correspond à une autre version.

## Guides associés

- [Lister les fichiers avec l’API](/developers/api-list-files)
- [Traiter les erreurs de l’API](/developers/api-errors-pagination)
