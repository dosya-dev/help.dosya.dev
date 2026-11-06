---
{
  "articleId": "hc-cli-transfer",
  "locale": "fr",
  "revision": 1,
  "title": "Importer et télécharger des fichiers avec le CLI dosya",
  "summary": "Transférez un fichier test avec espace de travail et chemins explicites, comprenez reprise, transferts simultanés et remplacement, puis vérifiez les octets téléchargés sans risque.",
  "category": "developers",
  "articleSlug": "cli-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14. Vérification des options de commande, résolution des chemins, contrôles d’importation, seuils de reprise et multipart, reprise par fichier compagnon, segmentation des téléchargements, renouvellement des URL, confirmations de remplacement, vérification ETag, sortie JSON et codes de sortie dans apps/cli/src/commands/upload.ts, apps/cli/src/batch-upload.ts, apps/cli/src/multipart.ts, apps/cli/src/commands/download.ts, apps/cli/src/resolver.ts, apps/cli/tests/integration/upload.test.ts, apps/cli/tests/integration/download.test.ts, apps/cli/tests/unit/multipart.test.ts, apps/cli/README.md. Preuves du dépôt local uniquement ; aucune requête de production. Correction d’unité vérifiée localement le 2026-10-22 dans apps/api/src/pages/api/upload/init.ts et apps/api/src/lib/upload/body-pipeline.ts : le seuil multipart vaut 50 × 1024 × 1024 octets, donc le texte utilise désormais les Mio. Aucune requête de production.",
  "related": [
    "hc-cli-workspace",
    "hc-cli-download-folder",
    "hc-upload-files"
  ],
  "keywords": [
    "importation avec le CLI dosya",
    "téléchargement avec le CLI dosya",
    "importation de fichiers avec reprise",
    "transfert de fichiers en ligne de commande",
    "importation de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "8ee67f68bcd13283faa88e7e2da8dab1d8e2aaa33c7edfc0bcb6ae9f684ff8cf"
}
---
Commencez avec un fichier non confidentiel, un espace de travail explicite et des chemins locaux distincts pour la source et le téléchargement. Une importation réussie stocke du contenu dans dosya ; un téléchargement avec `--force` peut remplacer un fichier local. Vérifiez l’aller-retour avant d’automatiser l’une ou l’autre commande.

## Étapes

Choisissez un espace de travail et, si besoin, un ID de dossier de destination :

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
DOSYA_FOLDER_ID='fld_REPLACE_ME'

printf 'Dosya CLI transfer check\n' > cli-transfer-check.txt
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID"
```

Omettez `--folder` pour importer à la racine de l’espace de travail. Sans `--workspace` ni choix enregistré par défaut, la commande s’arrête avec `Workspace ID required. Use -w <id> or set default: dosya workspace use <id>`. Un chemin local absent produit `File not found: …`. Sans `--recursive`, un dossier est refusé pour éviter d’aplatir son arborescence par surprise.

Le CLI lit les règles d’importation actuelles de l’espace de travail avant le transfert si ce point de terminaison est disponible. Les extensions bloquées et fichiers dépassant la taille maximale sont refusés localement selon la règle du serveur. Si le total dépasse le stockage restant, un avertissement s’affiche ; le serveur garde le dernier mot sur le quota. Le rôle et la clé doivent tous deux autoriser l’importation.

Au-delà de **50 Mio**, les fichiers utilisent l’importation multipart. Chaque partie est retentée et un fichier compagnon `<filename>.dosya-upload` enregistre la session reprenable. Relancez la même commande après interruption. Le fichier compagnon ne sert que si la taille et la date de modification concordent encore ; il est supprimé après réussite. Les fichiers plus petits passent par une requête unique en flux, avec des attentes de 1, 3 et 8 secondes avant chaque nouvelle tentative en cas d’échec admissible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" alt="Aller-retour de fichier via CLI dosya : espace de travail explicite, résultat d’importation, chemin de téléchargement distinct, contrôle de taille ou d’intégrité." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conservez le fichier original, importez-le une fois, téléchargez-le sous un nouveau nom et comparez le résultat avant d’étendre l’usage de la commande. <a class="workflow-map-full" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Récupérez l’ID du fichier importé

Dans les scripts, utilisez JSON au lieu d’analyser le texte de progression :

```bash
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID" \
  --json > upload-result.json

DOSYA_FILE_ID=$(python3 -c 'import json; print(json.load(open("upload-result.json"))["file"]["id"])')
printf '%s\n' "$DOSYA_FILE_ID"
```

La réponse pour un seul fichier contient `file.id` et `file.name`. Conservez `upload-result.json` seulement si ses métadonnées sont utiles ; il ne contient pas la clé API. Pour importer volontairement une nouvelle version de remplacement, utilisez `--version-of` avec son ID ou son chemin existant :

```bash
dosya upload ./report-v2.pdf --workspace "$DOSYA_WORKSPACE_ID" --version-of reports/report.pdf
```

Importer une version modifie la version actuelle du fichier stocké. Gardez la source locale jusqu’à l’apparition de la nouvelle version dans dosya. N’utilisez pas `--version-of` pour créer un fichier distinct.

## Téléchargez vers un nouveau chemin local

Désignez le fichier par l’ID renvoyé ou un chemin relatif à l’espace de travail :

```bash
mkdir -p ./dosya-transfer-check
dosya download "$DOSYA_FILE_ID" --output ./dosya-transfer-check/received.txt
cmp ./cli-transfer-check.txt ./dosya-transfer-check/received.txt
```

Si `--output` désigne un dossier, le fichier y prend le nom fourni par le serveur. Sans option de sortie, le dossier courant est utilisé. Si la destination existe, un terminal interactif demande confirmation avant remplacement ; en JSON ou sans interaction, l’exécution s’arrête avec `already exists. Use --force to overwrite.` L’option `--force` remplace ce fichier local sans autre confirmation.

Les petits fichiers se téléchargent sur une connexion ; les plus gros utilisent **jusqu’à 8 connexions parallèles par défaut**. `--connections` accepte de 1 à 16. Un téléchargement segmenté interrompu conserve `<output>.dosya-download`. Relancez la même commande avec le même fichier et chemin pour reprendre en tenant compte des plages terminées. Les URL temporaires expirées sont renouvelées jusqu’à trois fois.

Après transfert, le CLI vérifie le contenu enregistré avec un ETag d’origine reconnu : MD5 ordinaire ou forme composite multipart de dosya. Les formats ETag inconnus sont ignorés, sans supposition. `--no-verify` désactive ce contrôle d’intégrité ; réservez cette option à un problème de compatibilité diagnostiqué. La taille seule ne détecte pas toute corruption.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page de configuration dosya pour Zapier, distincte des commandes du terminal et de la clé API du CLI dosya." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Le CLI utilise sa propre clé API avec accès REST. L’invitation et les commandes de configuration Zapier ne règlent pas les transferts du terminal. <a href="/screenshots/zapier-setup-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Transférez des dossiers et plusieurs fichiers

Importez un dossier avec `--recursive`. Par défaut, dosya crée un dossier de premier niveau portant le nom du dossier local. Ajoutez `--contents` pour placer uniquement son contenu dans la destination choisie :

```bash
dosya upload ./project --recursive --workspace "$DOSYA_WORKSPACE_ID" --parallel 3
dosya upload ./project --recursive --contents --workspace "$DOSYA_WORKSPACE_ID"
```

Le nombre d’importations simultanées vaut 3 par défaut, au plus 16. Il est réduit si la limite de l’espace de travail est inférieure. Pour télécharger un dossier distant, utilisez le processus récursif dédié. Pour réunir plusieurs fichiers précis dans une archive, utilisez `dosya download --zip FILE... -o bundle.zip`.

## Résultat attendu

L’importation renvoie un ID de fichier précis dans l’espace de travail et le dossier voulus. Télécharger cet ID vers un nouveau chemin local évite toute ambiguïté de remplacement. `cmp` ou le contrôle d’intégrité du CLI confirme que les octets reçus correspondent à la source.

## Guides associés

- [Choisir le bon espace de travail dans le CLI](/developers/cli-workspace)
- [Télécharger toute une arborescence de dossiers](/developers/cli-download-folder)
- [Importer des fichiers dans l’application web](/uploading/files-and-folders)
