---
{
  "articleId": "hc-cli-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir et vérifier un espace de travail dans le CLI dosya",
  "summary": "Listez les ID d’espace de travail, fixez ou remplacez le choix par défaut du CLI, comprenez la priorité des chemins et vérifiez la destination avant d’importer, déplacer ou supprimer.",
  "category": "developers",
  "articleSlug": "cli-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : commandes de liste et de sélection d’espace de travail, configuration enregistrée, ordre de résolution, syntaxe des chemins, listes et erreurs exactes de contexte manquant dans apps/cli/src/commands/workspace.ts ; apps/cli/src/commands/config-cmd.ts ; apps/cli/src/commands/ls.ts ; apps/cli/src/resolver.ts ; apps/cli/src/config.ts ; apps/cli/tests/integration/workspace.test.ts ; apps/cli/tests/unit/resolver.test.ts ; apps/cli/README.md. Preuves du dépôt local uniquement, sans requête de production.",
  "related": [
    "hc-cli-auth",
    "hc-cli-review-config",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "espace de travail du CLI dosya",
    "commande dosya workspace use",
    "paramètre default_workspace",
    "ID d’espace de travail du CLI",
    "préfixe de chemin d’espace de travail"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1d9ad2bead972d9288e9eaa5436c36df992726feb96d6e914ebae239fe50b38"
}
---
La plupart des chemins du CLI sont relatifs à un espace de travail. Fixez un choix par défaut pour l’usage courant, utilisez `--workspace` ponctuellement ou préfixez le chemin par `ws_ID:` si la référence doit identifier son espace. Vérifiez le contexte obtenu avant toute importation, tout déplacement, toute copie ou suppression.

## Étapes

Authentifiez-vous, puis listez les espaces de travail visibles par l’identifiant :

```bash
dosya workspace list
```

Le tableau affiche **ID**, **NAME** et **STORAGE**. Utilisez la valeur commençant par `ws_` : les noms d’affichage ne sont pas des identifiants d’espace de travail valides. Pour les scripts, `dosya workspace list --json` renvoie la réponse serveur avec un tableau `workspaces`.

Une clé API restreinte à un espace de travail ne peut exposer que cet espace. Une clé couvrant le compte ne voit que les espaces dont son propriétaire reste membre. Si une ligne manque, vérifiez le **Périmètre d’accès** de la clé API, l’adhésion actuelle et le point de terminaison avant de fixer un choix par défaut.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" alt="Choix d’espace dans le CLI dosya : liste des ID, contexte par défaut ou pour une commande, puis vérification de destination sans modification." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Copiez un ID d’espace de travail renvoyé, choisissez comment l’indiquer dans la commande et comparez un dossier connu avant d’écrire des données. <a class="workflow-map-full" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Définissez et vérifiez le choix par défaut

Enregistrez l’ID choisi :

```bash
dosya workspace use ws_REPLACE_ME
dosya config get default_workspace
dosya ls
```

`workspace use` écrit `default_workspace` dans la configuration du CLI et affiche `Default workspace set to …`, sans contacter l’API ni vérifier l’existence de l’ID. Le `dosya ls` suivant est décisif : comparez un fichier ou dossier racine connu avec le même espace de travail dans l’application web.

Utilisez `dosya config path` pour localiser le fichier de configuration actif, généralement `~/.dosya/config.json` ou `$XDG_CONFIG_HOME/dosya/config.json`. Une nouvelle connexion y fusionne les valeurs d’authentification et conserve l’espace de travail par défaut.

## Remplacez explicitement le choix par défaut

Pour les commandes utilisant des chemins, l’espace de travail est choisi ainsi :

1. Le préfixe explicite `ws_ID:path/to/item` de la référence.
2. `--workspace ws_ID` ou `-w ws_ID` dans la commande.
3. La valeur `default_workspace` enregistrée.

Exemples :

```bash
# Uses the saved default.
dosya info reports/q3.pdf

# Overrides the default for this command.
dosya info reports/q3.pdf --workspace ws_OTHER

# The prefix belongs to the reference and wins over --workspace.
dosya info ws_EXPLICIT:reports/q3.pdf --workspace ws_OTHER
```

Les ID bruts de fichier comme `file_…` sont adressables globalement, sans espace de travail pour la recherche. Les ID bruts de dossier et noms employés par des commandes exigeant un espace peuvent encore nécessiter ce contexte. Sans contexte pour un chemin, le résolveur indique `No workspace for "PATH". Use ws_id:path, --workspace <id>, or set a default workspace.`

`dosya ls` a sa propre forme positionnelle : `dosya ls ws_ID` privilégie son premier argument sur `--workspace` et le choix enregistré. Préférez un seul mécanisme de contexte par commande pour faciliter sa vérification sans valeurs concurrentes.

## Vérifiez avant d’écrire ou de supprimer

Lancez une lecture sans modification avec le contexte prévu :

```bash
TARGET_WORKSPACE='ws_REPLACE_ME'
dosya ls --workspace "$TARGET_WORKSPACE" --json > workspace-check.json
```

Examinez `workspace_id`, les noms de dossiers connus et les ID de fichiers renvoyés. Utilisez ensuite la même valeur `--workspace` pour l’écriture :

```bash
dosya upload ./sample.txt --workspace "$TARGET_WORKSPACE" --folder fld_REPLACE_ME
```

Dans une automatisation, un `--workspace` explicite ou un préfixe `ws_ID:` est plus facile à auditer qu’un choix par défaut modifiable sur la machine. Changer le choix par défaut affecte les futures commandes par chemin, sans déplacer les fichiers existants ni changer l’espace actif de l’application web.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Liste des clés API dosya pour comparer le périmètre de l’identifiant à l’espace de travail choisi dans le CLI." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>L’espace de travail du CLI ne peut élargir le périmètre enregistré de la clé API. Vérifiez les deux si l’espace attendu manque ou est refusé. <a href="/screenshots/api-key-listed-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résolvez un contexte inattendu

**`Workspace ID required.`** Fournissez `dosya ls ws_ID`, ajoutez `--workspace ws_ID` ou définissez `default_workspace`.

**Un chemin mène au mauvais espace de travail.** Vérifiez d’abord le préfixe `ws_ID:`, puis les options de commande, puis `dosya config get default_workspace`.

**Le choix par défaut est accepté, mais la liste échoue.** `workspace use` stocke du texte localement sans le valider. Copiez l’ID actuel depuis `dosya workspace list`, puis redéfinissez-le.

**L’espace de travail est listé, mais une opération renvoie 403.** La sélection a réussi. Comparez droit de la clé, accès au protocole, rôle d’espace, restriction de dossier, verrous et conditions de source pour l’opération tentée.

**Deux espaces de travail ont le même chemin de fichier.** Utilisez `ws_ID:path` ou un ID brut de fichier dans les scripts reproductibles. Les noms de fichiers et dossiers ne sont pas des ID à l’échelle du compte.

## Résultat attendu

La liste sans modification et l’application web identifient le même espace de travail et le même contenu connu. Les commandes suivantes indiquent explicitement l’espace voulu ou héritent d’un choix par défaut vérifié, sans recherche ambiguë par nom d’affichage.

## Guides associés

- [Authentifier le CLI](/developers/cli-authenticate)
- [Vérifier le point de terminaison et la configuration du CLI](/developers/cli-review-config)
- [Changer d’espace de travail dans l’application web](/account/switch-workspaces)
