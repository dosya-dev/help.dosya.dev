---
{
  "articleId": "hc-rclone-limit-transfer-concurrency",
  "locale": "fr",
  "revision": 1,
  "title": "Limiter le nombre de transferts simultanés avec rclone",
  "summary": "Réduisez les fichiers et flux de téléchargement parallèles de rclone, testez une copie WebDAV contrôlée et utilisez Retry-After pour choisir un nombre stable de transferts simultanés.",
  "category": "integrations",
  "articleSlug": "rclone-limit-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/pages/webdav/[...path].usage-placement.unit.test.ts et apps/api/src/lib/webdav/methods/get.ts. Aucun test de charge n’a atteint la production.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "limiter le nombre de transferts simultanés rclone",
    "détails de l’automatisation rclone",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ba34c926bdcf33183eb78cce71acb8ee83328a6ada195b44e7efb8131ca8a6d4"
}
---
rclone transfère normalement quatre fichiers en parallèle. Au-delà de 256 Mio, un gros fichier distant téléchargé en local peut aussi ouvrir quatre flux de plages. `--transfers 1` seul ne garantit donc pas un téléchargement dosya actif unique.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : simuler pour vérifier le sens, limiter les transferts et vérifications, désactiver les flux multithreads et conserver Retry-After." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : simuler pour vérifier le sens, limiter les transferts et vérifications, désactiver les flux multithreads et conserver Retry-After. <a class="workflow-map-full" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Commencez par un dossier non confidentiel. Notez la commande actuelle, la version de rclone, le sens et les limites de transfert de la clé API ou du rôle.
2. Simulez avec les mêmes chemins et `--dry-run`. Modifier le nombre de transferts simultanés ne corrige pas une inversion source/destination.
3. Pour les importations ou les copies ordinaires, commencez avec `--transfers 1 --checkers 2`. N’augmentez qu’une valeur à la fois, après une exécution mesurée sans erreur.
4. Pour les téléchargements dosya vers la machine locale, ajoutez `--multi-thread-streams 0` si un fichier doit utiliser un seul flux de plages : `rclone copy dosya-webdav:All/sample ./sample-download --transfers 1 --multi-thread-streams 0 --progress`.
5. Surveillez les codes HTTP `429` et conservez la valeur `Retry-After`. Réduire le nombre de transferts simultanés ne contourne pas les limites de trafic sortant quotidien, de stockage, de fréquence des requêtes ou de taille par fichier.
6. Relevez la durée, les erreurs finales et le code de sortie. Gardez les paramètres les plus bas respectant l’échéance de la tâche sans limitations répétées.

Chaque GET WebDAV en flux, y compris une requête de plage, occupe sa propre place d’usage. Le trafic de protocole échappe aux plafonds d’appels et de simultanéité du forfait, mais les limites explicites de clé et de rôle restent applicables. Les importations restent soumises aux contrôles de stockage et de fichiers.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Référence pour limiter les transferts simultanés rclone : présentation de rclone dans dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour limiter les transferts simultanés rclone : présentation de rclone dans dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le transfert contrôlé se termine sans `429`, délai dépassé ni refus de place inexpliqués. Les options consignées limitent le nombre de fichiers parallèles et, pour les téléchargements, les flux au sein d’un gros fichier.

Si le serveur indique un délai de reprise, attendez-le sans lancer d’exécutions qui se chevauchent. Un test sans erreur à faible simultanéité puis des échecs à une valeur supérieure justifient de reprendre le dernier réglage stable, pas d’ajouter des reprises sans limite.

## Guides associés

- [Utiliser rclone avec dosya](/integrations/rclone)
- [Simuler une synchronisation rclone](/integrations/rclone-sync-dry-run)
