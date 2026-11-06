---
{
  "articleId": "hc-cli-verify-scheduled-job",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier une tâche CLI planifiée",
  "summary": "Exécutez une tâche CLI dosya avec chemins, secret et espace de travail explicites. Gardez le JSON et le code de sortie, puis vérifiez le résultat distant avant de déclarer la réussite.",
  "category": "developers",
  "articleSlug": "cli-verify-scheduled-job",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié localement le 15/10/2026 dans apps/cli/src/index.ts, apps/cli/src/runtime.ts, apps/cli/src/config.ts, apps/cli/src/output.ts et packages/prod-smoke. Aucune tâche planifiée exécutée en production.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "vérifier une tâche CLI planifiée",
    "détails de l’automatisation du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d981bc267339d24272cfa99dc11d7e479508648f6fb875996ca07508e93e860e"
}
---
Les ordonnanceurs offrent un environnement minimal et peuvent démarrer dans un répertoire inattendu. Une tâche dosya fiable utilise des chemins absolus, des identifiants explicitement isolés, une sortie structurée et une lecture de vérification distincte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" alt="Quatre volets du processus consignent le contexte de l’ordonnanceur, vérifient l’identité et l’espace de travail, classent le code de sortie d’origine et vérifient l’état distant." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment consigner le contexte de l’ordonnanceur, vérifier l’identité et l’espace de travail, classer le code de sortie d’origine et vérifier l’état distant. <a class="workflow-map-full" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez des chemins absolus pour le binaire CLI et l’entrée locale. Le délai d’expiration des requêtes est de 30 secondes par défaut. Définissez un `--timeout` positif seulement si l’opération exige une autre limite.
- Injectez `DOSYA_API_KEY` via l’ordonnanceur ou attribuez un `XDG_CONFIG_HOME` privé. L’option `--profile` n’existe pas.
- Fixez et vérifiez l’espace de travail prévu avant de modifier des données.

## Étapes

1. Au démarrage, consignez l’heure UTC, la version du CLI, le chemin absolu de l’exécutable, le nom non secret de la tâche et l’espace de travail attendu. Ne journalisez ni le secret ni l’environnement complet.
2. Exécutez `whoami --json` avec l’identifiant de la tâche planifiée et rejetez tout compte inattendu. Confirmez l’espace de travail cible par une lecture explicite.
3. Lancez la commande métier avec des chemins absolus, `--json` et le délai approuvé. Redirigez stdout et stderr vers des fichiers protégés distincts.
4. Gardez le code de sortie d’origine : 3 pour l’authentification, 4 pour le réseau, 5 pour l’accès interdit, 75 pour la maintenance, 130 ou 143 pour une annulation. Ne réessayez que si répéter l’opération est sans risque.
5. Analysez le résultat propre à la commande et extrayez l’ID de la ressource. Vérifiez les échecs partiels des lots sans présumer une réussite globale.
6. Vérifiez à distance, en lecture seule, l’ID, le parent, le nom, la taille ou l’état supprimé attendu. Ne marquez la tâche planifiée comme réussie qu’une fois cette postcondition satisfaite.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya avec installation et références des commandes pour vérifier une tâche CLI planifiée." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation du CLI fournit les instructions d’installation et les références des commandes utilisées dans « Vérifier une tâche CLI planifiée ». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’ordonnanceur consigne l’identité, le résultat de la commande, le code de sortie et une postcondition distante vérifiée en lecture seule. Un code zéro local sans l’état distant attendu ne constitue pas une exécution réussie.

## Dépannage

**Cela fonctionne en mode interactif, mais pas en tâche planifiée.** Comparez chemin de l’exécutable, répertoire de travail, racine XDG, injection du secret et accès réseau.

**La tâche dépasse le délai.** Augmentez un `--timeout` positif seulement après avoir vérifié que l’opération et l’échéance de l’ordonnanceur le permettent.

**Une modification produit le code réseau 4.** Lisez l’état distant avant de réessayer. Un échec du transport ne prouve pas que le serveur a rejeté l’écriture.

## Guides associés

- [Authentifier le CLI dosya](/developers/cli-authenticate)
- [Utiliser la sortie JSON du CLI](/developers/cli-json-output)
