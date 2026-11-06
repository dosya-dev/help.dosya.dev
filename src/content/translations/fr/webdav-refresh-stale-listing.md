---
{
  "articleId": "hc-webdav-refresh-stale-listing",
  "locale": "fr",
  "revision": 1,
  "title": "Actualiser une liste de dossier WebDAV obsolète",
  "summary": "Actualisez un dossier WebDAV dosya modifié par un autre client, tenez compte du délai de secours du cache de 60 secondes et repérez les longues listes tronquées.",
  "category": "integrations",
  "articleSlug": "webdav-refresh-stale-listing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/views.ts et apps/api/src/pages/webdav/[...path].ts. Aucun cache de dossier mesuré en production.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "actualiser une liste WebDAV obsolète",
    "fiabilité de la connexion WebDAV",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0520d7744c32cfc3219f4eaa2b981c6d2aa9d1ba5757f1c4f808f3fe3a73fe4"
}
---
dosya invalide les caches de dossiers WebDAV après les modifications prises en charge. Un délai de secours de 60 secondes limite les listes obsolètes d’enfants directs si l’invalidation est manquée. Le client de bureau peut garder son cache plus longtemps : actualisez le dossier exact et comparez-le à Fichiers dans dosya avant de remonter le volume.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : vérifier l’élément dans Files de dosya, ouvrir le dossier correspondant sous All, attendre 60 secondes et vérifier si PROPFIND a tronqué la liste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : vérifier l’élément dans Files de dosya, ouvrir le dossier correspondant sous All, attendre 60 secondes et vérifier si PROPFIND a tronqué la liste. <a class="workflow-map-full" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Une réponse tirée du cache peut conserver une ancienne entrée enfant jusqu’à son expiration. Un élément absent n’est pas toujours un problème de droits. Le contenu masqué reste absent pour qui n’y a pas accès. Les vues intelligentes à plat peuvent changer indépendamment de l’emplacement réel d’un fichier sous **All**.

## Étapes

1. Dans **Fichiers** de dosya, vérifiez l’espace de travail actuel, le dossier réel et le nom exact de l’élément, puis vérifiez s’il a été créé, renommé, déplacé, remplacé, mis à la corbeille ou restauré. Gardez cette vue du navigateur comme référence.
2. Dans le client WebDAV, ouvrez le dossier correspondant sous **All** ou dans la racine ancrée. Ne comparez pas un dossier de l’arborescence réelle à **Documents**, **Images**, **Shared** ou à une autre vue à plat.
3. Utilisez la commande d’actualisation du client sur ce dossier, puis quittez-le et rouvrez-le. Une écriture WebDAV réussie invalide normalement les listes source et destination immédiatement.
4. Si l’ancienne liste persiste, attendez au moins 60 secondes, puis actualisez. Le cache serveur de dosya utilise cette expiration fixe pour les dossiers d’au plus 1 000 enfants directs ; les plus grands sont servis sans cache.
5. Déconnectez puis remontez le volume seulement après la seconde actualisation, sans écriture active. Rouvrez le même chemin et comparez le nom et la taille avec le navigateur.
6. S’il manque encore des entrées, testez l’accès direct à un chemin connu et capturez la réponse PROPFIND. Une liste Depth:1 est plafonnée à 25 000 éléments visibles et signale `X-Dosya-Truncated: returned/total`. Actualiser ne révèle pas les entrées au-delà de ce plafond.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Page d’accueil WebDAV dosya montrant l’URL de connexion avec libellé et l’étape Browse actualisée dans ce guide." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Page d’accueil WebDAV dosya montrant l’URL de connexion avec libellé et l’étape Browse actualisée dans ce guide. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

**Resource not found** peut indiquer un chemin absent ou masqué. Une clé ancrée à un dossier n’affiche que sa sous-arborescence ; mettre l’ancrage à la corbeille fait refuser l’accès au montage. N’utilisez une clé plus large pour faire apparaître un élément que si le rôle et la tâche de l’utilisateur nécessitent réellement cet accès.

Actualiser ou remonter le volume sans fichier ouvert ne fait que lire. Cela n’annule aucun renommage, ne restaure aucun élément supprimé et ne recrée aucune importation manquante.

## Résultat attendu

Le dossier monté correspond à l’emplacement vérifié dans Fichiers de dosya après une actualisation, l’expiration du délai de 60 secondes ou un remontage propre. Sinon, les preuves identifient un chemin masqué ou ancré, un mauvais espace de travail, une ressource absente ou une troncature à 25 000 éléments, sans supposer indéfiniment un problème de cache.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Résoudre les erreurs WebDAV de verrou et de droits](/integrations/webdav-lock-permission-errors)
