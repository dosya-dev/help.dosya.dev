---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "fr",
  "revision": 2,
  "title": "Gérer les codes de sortie du CLI dosya",
  "summary": "Adaptez vos scripts aux codes de sortie du CLI dosya, gardez stderr et distinguez les échecs de syntaxe, d’authentification, de réseau, de droits, d’exécution partielle et de maintenance.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Vérifié localement le 11/12/2026 dans apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts et apps/cli/src/commands/upload.ts pour le CLI 1.2.0. Aucune commande exécutée en production.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "gestion des codes de sortie du CLI",
    "détails de l’automatisation du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "633692c4c2bc62297d578cb2148c84cd60fc997730da23a9f4d96ea8cd700e1f"
}
---
Le CLI dosya utilise des codes stables pour l’automatisation : 0 réussite, 1 échec générique, 2 syntaxe, 3 authentification, 4 réseau, 5 accès interdit, 6 résultat partiel et 75 maintenance. Les arrêts par signal restent 130 pour SIGINT et 143 pour SIGTERM. Le code 6 existe depuis le CLI 1.2.0 : lancez `dosya --version` pour connaître votre version.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" alt="Quatre volets du processus capturent les flux et le code, distinguent un résultat partiel (code 6) d’un échec (code 1), classent les erreurs de syntaxe ou d’authentification et replanifient en cas de maintenance." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre la capture des flux et du code, la distinction entre une exécution partielle (code 6) et une exécution en échec (code 1), le classement des erreurs de syntaxe ou d’authentification et la replanification en cas de maintenance. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Capturez séparément stdout, stderr et `$?`. Le texte courant et le JSON vont sur stdout. Diagnostics, avertissements, débogage et progression vont sur stderr.
- Décidez quelles classes d’échec autorisent une nouvelle tentative. Les échecs d’authentification ou de droits exigent une correction, pas des tentatives rapprochées.
- Une réponse 503 portant le code `surface_disabled` donne directement le code de maintenance 75.

## Étapes

1. Lancez la commande sans envoyer directement stdout à un autre processus par un pipeline. Conservez d’abord les deux flux et le code de sortie d’origine.
2. Le code 0 signifie que la commande a réussi. Le code 6 signale un résultat partiel : `dosya sync run` a fait une partie du travail mais certains fichiers ont échoué ou des suppressions sont retenues, ou bien `dosya verify` a trouvé des fichiers absents ou différents. Relancez la même commande, ou lisez sa sortie `--json` pour savoir quels fichiers sont concernés. Un `dosya upload` récursif renvoie toujours le code 1 dès qu’un fichier échoue ; avec `--json`, son bilan liste les fichiers importés et ceux en échec.
3. Le code 2 indique une syntaxe ou des arguments invalides, 3 un identifiant manquant ou rejeté, et 5 un appelant authentifié sans les droits requis.
4. Le code 4 indique un échec du transport ou de la connexion. Limitez les tentatives et ne réessayez que si répéter la commande ne présente pas de risque.
5. Le code 75 indique une maintenance temporaire, dont `surface_disabled`. Replanifiez après un délai approuvé par l’opérateur, sans traiter ce code comme une erreur de configuration permanente.
6. Enregistrez stderr et le code numérique. Conservez 130 et 143 comme annulations pour que l’ordonnanceur ne classe pas une tâche interrompue comme un échec de l’application.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya avec installation et références des commandes pour gérer ses codes de sortie." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation du CLI fournit les instructions d’installation et les références des commandes utilisées dans « Gérer les codes de sortie du CLI dosya ». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’automatisation suit le code numérique d’origine, garde les diagnostics lisibles de stderr et n’analyse jamais un message pour deviner la classe d’échec : syntaxe, authentification, réseau, accès interdit ou maintenance.

## Dépannage

**Un pipeline signale le code de l’analyseur.** Sauvegardez le code du processus dosya avant d’appeler `jq`, ou activez délibérément la gestion des codes du pipeline par le shell.

**Le code 1 fournit peu de détails.** Examinez stderr. C’est la classe générique des échecs sans code plus précis. Pour `dosya sync run`, le code 1 signifie que rien de ce qui était prévu n’a pu être fait, tandis que le code 6 signifie qu’une partie l’a été.

**Une tâche a traité le code 6 comme une réussite.** Le code 6 n’est jamais une réussite. Un ordonnanceur qui vérifie seulement un code non nul le détecte déjà ; celui qui ne teste que le code 1 le manque.

**Réessayer pourrait modifier deux fois les données.** Vérifiez d’abord l’état distant. Le code de sortie classe l’échec, sans dire si le serveur a validé l’opération avant la fin de la connexion.

## Guides associés

- [Authentifier le CLI dosya](/developers/cli-authenticate)
- [Utiliser la sortie JSON du CLI](/developers/cli-json-output)
- [Sauvegarder un dossier avec le CLI dosya](/developers/cli-backup-folder)
