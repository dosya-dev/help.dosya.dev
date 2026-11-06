---
{
  "articleId": "hc-api-rate-limit-handling",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les limites de fréquence des requêtes de l’API dosya",
  "summary": "Lisez les en-têtes de limite de fréquence des requêtes dosya, respectez Retry-After, ajoutez un délai aléatoire borné et réessayez sans risque ni boucle rapide sur un 429 temporaire.",
  "category": "developers",
  "articleSlug": "api-rate-limit-handling",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts et apps/cli/src/client.ts. Aucun test de charge en production.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "gestion des limites de fréquence des requêtes API",
    "opérations développeur",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe4cb1bca8462b684624914506b35e7d00ba6208b9437aff247f3da7f0daf2d3"
}
---
dosya applique plusieurs limites. Le trafic authentifié général et d’importation est limité à 300 requêtes par minute par utilisateur, les listes à 600 par minute et le trafic IP authentifié à 600 par minute, sauf exception de synchronisation de bureau. Une clé API peut aussi avoir son propre quota de requêtes par minute.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : lire les en-têtes de limite de fréquence des requêtes et Retry-After, ne réessayer qu’une opération sûre et plafonner chacune des trois attentes à 60 secondes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre la lecture des en-têtes de limite de fréquence des requêtes et de Retry-After, la répétition d’une opération sûre uniquement et le plafond de 60 secondes pour chacune des trois attentes. <a class="workflow-map-full" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Faites conserver l’état et les en-têtes par l’appelant. Un analyseur JSON seul perd l’indication de nouvelle tentative.
- Déterminez si la requête est répétable sans risque. Les lectures le sont généralement. Les mutations exigent un reçu propre à la route ou un contrat d’idempotence.
- Gardez la simultanéité sous la limite documentée sans compter sur les nouvelles tentatives pour réguler le flux.

## Étapes

1. Cherchez `X-RateLimit-Limit`, `X-RateLimit-Remaining` et `X-RateLimit-Reset` dans chaque réponse. Le limiteur général inclut aussi ces en-têtes lors des réussites.
2. Sur un état 429, lisez `Retry-After` avant d’analyser le corps. Un refus par clé peut indiquer `This API key has exceeded its requests-per-minute limit`. Seul `Retry-After` est garanti.
3. Attendez le délai du serveur, puis ajoutez un petit délai aléatoire pour que les unités d’exécution parallèles ne repartent pas ensemble. Plafonnez un délai mal formé ou excessif selon l’échéance de la tâche.
4. Après l’attente, répétez une lecture ou une importation idempotente. Pour un déplacement, renommage, envoi à la corbeille ou autre mutation au résultat incertain, vérifiez l’état distant sans répéter automatiquement.
5. Limitez les nouvelles tentatives. La CLI dosya réessaie au plus trois fois, avec des délais de repli de 1, 3 et 8 secondes, et plafonne `Retry-After` valide à 60 secondes.
6. Consignez route, état, numéro de tentative et durée d’attente, sans identifiants. Réduisez la simultanéité si les 429 reviennent après une fenêtre complète de réinitialisation.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur dosya : accès à l’API et aux SDK pour gérer les limites de fréquence des requêtes dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur donne accès à l’API et aux SDK cités dans « Gérer les limites de fréquence des requêtes de l’API dosya ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client attend sans boucler, réussit quand la capacité revient et s’arrête au plafond de tentatives. L’automatisation distingue le quota de clé du limiteur global par utilisateur ou IP, sans supposer des en-têtes identiques.

## Dépannage

**`Retry-After` absent.** Utilisez un délai exponentiel prudent avec une part aléatoire. Le repli de la CLI est de 1, 3, puis 8 secondes.

**Délai dépassé avant réception de l’état de la mutation.** Consultez la route de la ressource ou du reçu. Ne répétez que si l’idempotence de l’opération est documentée.

**429 persiste après réinitialisation.** Réduisez la simultanéité et vérifiez le quota de requêtes par minute de la clé API. Une nouvelle clé ne supprime pas les protections par utilisateur ou IP.

## Guides associés

- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
- [Examiner les envois de webhooks](/developers/webhook-deliveries)
