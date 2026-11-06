---
{
  "articleId": "hc-cli-download-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Télécharger un dossier avec le CLI dosya",
  "summary": "Identifiez un dossier distant, téléchargez son arborescence dans un répertoire local vide, examinez les échecs partiels et comparez les noms et tailles obtenus sans risque.",
  "category": "developers",
  "articleSlug": "cli-download-folder",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées le 14/10/2026 : syntaxe récursive, résolution des dossiers, instantanés, confinement des chemins relatifs, lots de manifeste de 500 fichiers, fichiers temporaires, sortie et gestion des échecs dans apps/cli/src/commands/download.ts, apps/cli/src/resolver.ts, apps/cli/src/sync/remote.ts, apps/cli/src/sync/safe-path.ts, apps/api/src/pages/api/sync/download-manifest.ts, apps/cli/tests/unit/sync-safe-path.test.ts, apps/cli/tests/unit/sync-safe-path-symlink.test.ts et apps/cli/README.md. Vérification locale du dépôt uniquement. Aucune requête en production.",
  "related": [
    "hc-cli-transfer",
    "hc-cli-workspace",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "télécharger un dossier avec le CLI dosya",
    "téléchargement récursif de dossier",
    "télécharger un dossier cloud",
    "téléchargement récursif dosya",
    "sauvegarde de dossier par CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe8b286b28ee2d5bb64851a711bbeb568ac92b3379a18b04b4952181669b0c0e"
}
---
Utilisez `dosya download --recursive` pour copier tous les fichiers visibles d’un dossier dosya dans un répertoire local en conservant leur arborescence relative. Partez d’une destination vide : le mode récursif écrit chaque chemin renvoyé sans demander confirmation pour écraser les fichiers.

## Préparez la source et la destination

L’identifiant doit permettre de lire l’espace de travail, et le rôle doit autoriser l’accès aux fichiers et leur téléchargement. Une restriction à un dossier, les contenus masqués et les verrous peuvent limiter les éléments de l’instantané.

Listez d’abord le parent, puis copiez l’ID du dossier ou confirmez son chemin exact :

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
dosya ls --workspace "$DOSYA_WORKSPACE_ID"
```

Créez une destination locale et vérifiez qu’elle est vide :

```bash
DEST='./dosya-folder-check'
mkdir -p "$DEST"
find "$DEST" -mindepth 1 -print -quit
```

Si la dernière commande affiche quoi que ce soit, choisissez un autre répertoire. Le téléchargement récursif n’applique ni la confirmation d’écrasement interactive, ni le contrôle `--force`, ni le fichier compagnon de reprise segmentée, ni la vérification d’intégrité ETag du mode fichier unique.

<figure class="help-screenshot"><a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp" alt="Téléchargement récursif d’un dossier par le CLI dosya, du chemin distant vérifié vers une destination vide, puis comparaison d’arborescence et de tailles." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifiez d’abord le dossier distant, gardez la cible locale vide et, une fois la commande terminée, comparez l’arborescence téléchargée à la source. <a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Utilisez un chemin relatif à l’espace de travail :

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST"
```

Vous pouvez aussi utiliser l’ID d’un dossier ou inclure l’espace de travail dans la référence :

```bash
dosya download -r fld_REPLACE_ME -w "$DOSYA_WORKSPACE_ID" -o "$DEST"
dosya download -r "${DOSYA_WORKSPACE_ID}:reports/2026" -o "$DEST"
```

La forme `ws_ID:path` prime sur `--workspace`, et `--workspace` sur la valeur par défaut enregistrée. Un chemin introuvable produit `No such folder: …` ou `No such file or folder: …`. Fournir un fichier au mode récursif provoque un échec : le résolveur attend explicitement un dossier.

La commande prend un instantané distant, construit les chemins sous le dossier choisi et demande des URL de téléchargement temporaires par groupes d’au plus **500 ID de fichiers**. Chaque objet est d’abord écrit dans un chemin `.dosya-partial`, puis renommé une fois la réponse terminée. Les chemins fournis par le serveur qui sortent de la destination, par traversée ou liens symboliques dangereux notamment, sont refusés.

Un dossier distant vide affiche `No files to download.` et la commande se termine avec succès. Les dossiers sont représentés par les chemins des fichiers téléchargés : un sous-dossier vide peut donc ne pas créer de répertoire local.

## Lisez le résultat final

La sortie interactive se termine par `Downloaded N file(s) to DEST/`. Si le téléchargement d’un fichier échoue, la commande affiche une ligne comme `Failed: relative/path: HTTP STATUS`, poursuit les autres téléchargements, résume les téléchargements terminés et se termine avec un code non nul.

Pour l’automatisation, demandez une sortie structurée :

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST" \
  --json > recursive-download-result.json
python3 -m json.tool recursive-download-result.json
```

Le JSON contient `ok`, `downloaded` et `failures`. Considérez `ok: false` ou tout élément en échec comme une copie locale incomplète. Les fichiers terminés restent à destination. Choisissez entre réessayer dans un répertoire vide et réconcilier délibérément l’arborescence partielle. Ne supposez pas qu’une seconde exécution remplace tout de façon atomique.

## Comparez les contenus distant et local

Relevez l’arborescence locale et les tailles sans les modifier :

```bash
find "$DEST" -type f -print0 \
  | sort -z \
  | xargs -0 -n1 sh -c 'wc -c < "$1" | tr -d "\n"; printf "  %s\n" "$1"' sh
```

Comparez le nombre, les noms relatifs et les tailles en octets avec le dossier dosya. Pour vérifier une sauvegarde avec plus de garanties, téléchargez les fichiers critiques séparément avec `dosya download FILE -o NEW_PATH`, qui effectue le contrôle de contenu ETag pris en charge par le CLI, ou calculez et comparez une somme de contrôle applicative déjà fiable. Le mode récursif confirme la fin des réponses HTTP et les échecs signalés. Il ne calcule pas le hachage de chaque fichier enregistré.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya avec la commande de téléchargement récursif de dossier documentée pour le terminal." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Utilisez la version actuelle du CLI et `dosya download --help` si votre version locale ne propose pas les options récursives présentées ici. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résolvez les échecs courants

**`Folder required.`** Placez le dossier distant après `--recursive`, par exemple `dosya download -r reports -o ./backup`.

**`No workspace for "…".`** Ajoutez `ws_ID:` au chemin, passez `--workspace` ou définissez un espace de travail par défaut.

**Des chemins manquent sans erreur HTTP.** Vérifiez si la clé ou le membre est limité à un dossier, si des contenus sont masqués et si le rôle actuel autorise le téléchargement.

**Un fichier local existait déjà.** Le mode récursif suppose une destination préparée et ne demande pas confirmation à chaque chemin. Si la copie locale a été remplacée, restaurez sa sauvegarde, puis recommencez dans un répertoire vide.

**Une exécution s’est arrêtée en cours de route.** Examinez le tableau des échecs ou stderr, conservez-le pour le diagnostic et utilisez une nouvelle destination pour une vérification complète. La reprise du mode fichier unique via `.dosya-download` ne s’applique pas à la récursion des dossiers.

## Résultat attendu

La commande réussit sans aucun échec. La destination contient les mêmes chemins de fichiers visibles et les mêmes tailles en octets que la sous-arborescence distante choisie. Le répertoire local préexistant est resté vide jusqu’au début de ce téléchargement contrôlé.

## Guides associés

- [Importer et télécharger des fichiers individuellement](/developers/cli-transfer)
- [Vérifier l’espace de travail du CLI](/developers/cli-workspace)
- [Télécharger un dossier depuis l’application web](/uploading/download-folder-archive)
