---
{
  "articleId": "hc-cli-review-config",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner la configuration du CLI dosya",
  "summary": "Trouvez la configuration active, examinez l’adresse API et l’espace de travail sans exposer la clé, puis repérez les priorités d’environnement ou d’options avant une commande.",
  "category": "developers",
  "articleSlug": "cli-review-config",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées le 14/10/2026. Clés de configuration prises en charge, masquage, emplacement du fichier, priorité de l’adresse API et de l’espace de travail, paramètres de synchronisation et avertissements de droits vérifiés dans apps/cli/src/commands/config-cmd.ts ; apps/cli/src/config.ts ; apps/cli/src/resolver.ts ; apps/cli/src/commands/auth.ts ; apps/cli/tests/integration/config.test.ts ; apps/cli/tests/unit/resolver.test.ts et apps/cli/README.md. Preuves du dépôt local uniquement. Aucune requête de production.",
  "related": [
    "hc-cli-auth",
    "hc-cli-workspace",
    "hc-cli-transfer"
  ],
  "keywords": [
    "commande dosya config get",
    "chemin de configuration du CLI dosya",
    "variable DOSYA_API_BASE",
    "réglage default_workspace",
    "configuration CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "4cf3268caebe4ba8bd0b66d73055b3d5f6bb75f00ab0bd6d7a64523605b57fb3"
}
---
Examinez la configuration CLI avant d’analyser un compte, un espace de travail ou un serveur inattendu. Les commandes sûres masquent la clé API enregistrée, mais affichent l’adresse API, l’espace par défaut et les options de synchronisation influençant les opérations suivantes.

## Étapes

```bash
dosya config path
dosya config get
dosya config get --json
```

`config path` affiche `~/.dosya/config.json`, sauf si `XDG_CONFIG_HOME` le redirige vers `$XDG_CONFIG_HOME/dosya/config.json`. `config get` présente ces valeurs prises en charge :

- `api_base` : serveur des requêtes REST.
- `default_workspace` : espace de travail hérité sans contexte explicite.
- `sync_delta` : `true` active volontairement les importations différentielles par blocs pour les changements de synchronisation admissibles.
- `sync_parallel` : transferts de synchronisation simultanés, 8 par défaut et 16 au maximum.

Les formes sans argument et JSON n’affichent jamais le jeton. Elles renvoient `api_key: "<redacted>"` si une clé enregistrée existe. Un nom inconnu donne `Unknown config key: NAME. Available keys: api_base, default_workspace, sync_delta, sync_parallel`.

<figure class="help-screenshot"><a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-review-config-help-workflow-2026-10-14.webp" alt="Examen de configuration du CLI dosya : chemin, valeurs masquées, priorités d’environnement et vérification d’identité sans risque." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Examinez les valeurs prises en charge avec les commandes CLI, puis tenez compte des remplacements par l’environnement et les options avant de tester le contexte effectif. <a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Déterminez l’adresse et l’identifiant effectifs

L’adresse API par défaut est `https://api.dosya.dev`. Ordre de priorité effectif :

1. `DOSYA_API_BASE` dans l’environnement du processus.
2. La valeur `api_base` enregistrée.
3. La valeur par défaut intégrée pour la production.

La priorité des identifiants diffère :

1. `--key` ou `-k` dans la commande.
2. `DOSYA_API_KEY` dans l’environnement.
3. `api_key` dans le fichier de configuration.

Vérifiez si le shell remplace les valeurs enregistrées, sans afficher leur contenu :

```bash
if test -n "${DOSYA_API_KEY+x}"; then echo 'DOSYA_API_KEY is set'; else echo 'DOSYA_API_KEY is not set'; fi
if test -n "${DOSYA_API_BASE+x}"; then printf 'DOSYA_API_BASE=%s\n' "$DOSYA_API_BASE"; else echo 'DOSYA_API_BASE is not set'; fi
dosya whoami
```

`dosya whoami` teste l’identifiant effectif. Il affiche le compte atteint par la clé et l’adresse prioritaires. Une connexion enregistrée réussie ne prouve pas qu’un shell ultérieur avec un autre dossier personnel ou `XDG_CONFIG_HOME` lira ce fichier.

## Vérifiez le choix effectif de l’espace de travail

```bash
dosya config get default_workspace
dosya ls
```

Pour les chemins ordinaires, `ws_ID:path` prime sur `--workspace`, qui prime sur `default_workspace`. Le choix par défaut ne régit que les futures commandes CLI, sans changer l’espace actif du navigateur. Si la liste est inhabituelle, comparez son `workspace_id` dans `dosya ls --json` à l’identifiant renvoyé par `dosya workspace list`.

## Modifiez seulement les valeurs prises en charge

```bash
dosya config set default_workspace ws_REPLACE_ME
dosya config set api_base https://api.dosya.dev
dosya config set sync_delta true
dosya config set sync_parallel 12
```

`config set` exige une configuration existante, sinon il renvoie `Not authenticated. Run: dosya auth login`. Les valeurs sont écrites comme chaînes de caractères. Relancez `config get KEY` et une commande sans risque après changement de contexte. Dans les scripts de déploiement, explicitez `--workspace` si la destination doit rester fixe malgré un changement de choix par défaut sur la machine.

Ne modifiez pas manuellement `api_key` via `config set` : cette clé est volontairement exclue. Utilisez `dosya auth login` pour une authentification enregistrée ou `DOSYA_API_KEY` pour un secret injecté.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vue d’ensemble du CLI dosya pour vérifier installation de production et documentation des commandes après examen de la configuration locale." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Comparez le comportement du CLI installé à sa vue d’ensemble actuelle si la configuration locale semble utiliser une adresse ou commande obsolète. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Protégez le fichier de configuration

Le fichier contient la clé API sous forme de texte en clair. Sur les systèmes de type Unix, la connexion le crée en mode `0600` dans un dossier `0700`. Si sauvegarde, copie ou archive élargit les droits, le CLI avertit avec le chemin et la correction `chmod 600` recommandée. Windows n’utilise pas ce contrôle de mode.

Ne joignez pas le fichier brut à une demande d’assistance. Préférez `dosya config get --json`, `dosya whoami --json`, la commande sans sa clé, le code de sortie et l’erreur expurgée. Les journaux de débogage ne doivent jamais contenir `DOSYA_API_KEY` ni une valeur littérale `--key`.

## Résolvez les écarts

**`config get` indique qu’aucune configuration n’existe.** Vérifiez le dossier personnel actuel et `XDG_CONFIG_HOME`, puis lancez `dosya auth login` pour cet environnement.

**`api_base` affiche la production, mais les requêtes visent un autre serveur.** Vérifiez `DOSYA_API_BASE`, prioritaire sur le fichier.

**`whoami` indique un autre compte.** Retirez la clé explicite de la commande ou vérifiez le `DOSYA_API_KEY` hérité par le processus.

**Le bon compte liste le mauvais espace de travail.** Examinez le préfixe de chemin `ws_ID:` et `--workspace` avant de changer le choix par défaut enregistré.

**Modifier `api_base` empêche l’authentification.** Les clés API appartiennent au service qui les a émises. Rétablissez `https://api.dosya.dev`, sauf si un environnement dosya fiable vous a explicitement donné une autre adresse.

## Résultat attendu

Le chemin de configuration est connu et la clé reste masquée. `dosya whoami` et une liste en lecture seule confirment adresse, compte et espace de travail effectifs. Les priorités d’environnement et de commande sont délibérées ou retirées avant l’exécution en production.

## Guides connexes

- [S’authentifier sans exposer de jeton](/developers/cli-authenticate)
- [Choisir et vérifier un espace de travail](/developers/cli-workspace)
- [Importer et télécharger avec le CLI](/developers/cli-transfer)
