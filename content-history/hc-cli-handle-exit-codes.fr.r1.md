---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les codes de sortie du CLI dosya",
  "summary": "Adaptez vos scripts aux codes de sortie du CLI dosya, gardez stderr et distinguez les échecs de syntaxe, d’authentification, de réseau, de droits et de maintenance.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié localement le 15/10/2026 dans apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/client.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts et apps/cli/src/commands/sync.ts. Aucune commande exécutée en production.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "gestion des codes de sortie du CLI",
    "détails de l’automatisation du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b7330c2bfd19550370d46d3a48f6924867223838f6b151ec34d2cf6544cde19"
}
---
Le CLI dosya utilise des codes stables pour l’automatisation : 0 réussite, 1 échec générique, 2 syntaxe, 3 authentification, 4 réseau, 5 accès interdit et 75 maintenance. Les arrêts par signal restent 130 pour SIGINT et 143 pour SIGTERM.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" alt="Quatre volets du processus capturent les flux et le code, analysent le bilan d’un lot lancé avec --json et terminé par le code 1, classent les erreurs de syntaxe ou d’authentification et replanifient en cas de maintenance." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre la capture des flux et du code, l’analyse du JSON propre à un lot lancé avec `--json` et terminé par le code 1 en cas d’échec partiel, le classement des erreurs de syntaxe ou d’authentification et la replanification en cas de maintenance. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Capturez séparément stdout, stderr et `$?`. Le texte courant et le JSON vont sur stdout. Diagnostics, avertissements, débogage et progression vont sur stderr.
- Décidez quelles classes d’échec autorisent une nouvelle tentative. Les échecs d’authentification ou de droits exigent une correction, pas des tentatives rapprochées.
- Une réponse 503 portant le code `surface_disabled` donne directement le code de maintenance 75.

## Étapes

1. Lancez la commande sans envoyer directement stdout à un autre processus par un pipeline. Conservez d’abord les deux flux et le code de sortie d’origine.
2. Le code 0 signifie que la commande a réussi. Pour un lot lancé avec `--json`, l’échec d’un ou plusieurs éléments produit normalement du JSON propre à la commande et le code 1. Analysez ce bilan pour garder le nombre de réussites et les détails des échecs.
3. Le code 2 indique une syntaxe ou des arguments invalides, 3 un identifiant manquant ou rejeté, et 5 un appelant authentifié sans les droits requis.
4. Le code 4 indique un échec du transport ou de la connexion. Limitez les tentatives et ne réessayez que si répéter la commande ne présente pas de risque.
5. Le code 75 indique une maintenance temporaire, dont `surface_disabled`. Replanifiez après un délai approuvé par l’opérateur, sans traiter ce code comme une erreur de configuration permanente.
6. Enregistrez stderr et le code numérique. Conservez 130 et 143 comme annulations pour que l’ordonnanceur ne classe pas une tâche interrompue comme un échec de l’application.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya avec installation et références des commandes pour gérer ses codes de sortie." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation du CLI fournit les instructions d’installation et les références des commandes utilisées dans « Gérer les codes de sortie du CLI dosya ». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’automatisation suit le code numérique d’origine, garde les diagnostics lisibles de stderr et n’analyse jamais un message pour deviner la classe d’échec : syntaxe, authentification, réseau, accès interdit ou maintenance.

## Dépannage

**Un pipeline signale le code de l’analyseur.** Sauvegardez le code du processus dosya avant d’appeler `jq`, ou activez délibérément la gestion des codes du pipeline par le shell.

**Le code 1 fournit peu de détails.** Examinez stderr. C’est la classe générique des échecs sans code plus précis.

**Réessayer pourrait modifier deux fois les données.** Vérifiez d’abord l’état distant. Le code de sortie classe l’échec, sans dire si le serveur a validé l’opération avant la fin de la connexion.

## Guides associés

- [Authentifier le CLI dosya](/developers/cli-authenticate)
- [Utiliser la sortie JSON du CLI](/developers/cli-json-output)
