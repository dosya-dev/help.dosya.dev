---
{
  "articleId": "hc-cli-upload-directory",
  "locale": "fr",
  "revision": 2,
  "title": "Importer un dossier avec le CLI dosya",
  "summary": "Importez un dossier en ligne de commande : options d’espace de travail et de dossier, chemins récursifs, progression, échecs partiels, reprise des transferts et relances qui ignorent les fichiers déjà importés.",
  "category": "developers",
  "articleSlug": "cli-upload-directory",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Vérifié localement le 11/12/2026 dans apps/cli/src/commands/upload.ts, apps/cli/src/compare.ts, apps/cli/src/multipart.ts et apps/cli/tests/unit/backup-ready-2026-12-11.test.ts pour le CLI 1.2.0. Aucune commande exécutée en production.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "importation de dossier avec le CLI",
    "importer un dossier en ligne de commande",
    "importation récursive",
    "importation multipart",
    "reprise d’importation",
    "ID d’espace de travail",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "4d4256f88c6d947aae5e9a04fced2d20ea8b35d815332e82a454576c7ce4bbaa"
}
---
Utilisez `dosya upload ./sample-source --recursive --workspace ws_example` pour importer un dossier en ligne de commande. Remplacez l’ID d’espace de travail fictif par le vôtre. Par défaut, dosya crée ou réutilise un dossier de destination nommé `sample-source` et conserve les chemins des fichiers qu’il contient. Avec `--contents`, ce contenu est placé directement dans la destination choisie.

<figure class="help-screenshot"><a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp" alt="Processus d’importation d’un dossier avec le CLI dosya : lancer la commande récursive et conserver le bilan du transfert. La destination contient l’arborescence attendue." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Processus d’importation d’un dossier avec le CLI dosya : lancer la commande récursive et conserver le bilan du transfert. La destination contient l’arborescence attendue. <a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

L’image illustre le processus. Les options et limites ci-dessous ont été vérifiées dans le parseur de commandes et le code de transfert actuels.

## Authentifiez-vous et choisissez la destination

Installez le CLI et vérifiez `dosya upload --help`. Dans [Profil → Clés API](https://app.dosya.dev/profile/api), sélectionnez **Créer une clé API**, choisissez **Accès total** pour le processus de consultation et d’importation, autorisez **API REST** dans les restrictions de protocole et limitez la clé à l’espace de travail voulu si nécessaire. Conservez la clé complète après **Générer la clé**.

```sh
dosya auth login
dosya workspace list
dosya workspace use ws_example
```

Saisissez l’identifiant dans l’invite masquée **Enter API key:**. Remplacez `ws_example` par l’ID renvoyé dans la liste des espaces de travail. La dernière commande enregistre ce choix par défaut. Vous pouvez l’omettre et fournir `--workspace` à chaque importation. La variable d’environnement `DOSYA_API_KEY` prime sur la clé enregistrée. Le CLI conserve une seule configuration, sans profils de compte nommés. Vérifiez donc le compte connecté et l’espace de travail avant de transférer des fichiers privés.

Vos droits de membre doivent autoriser l’importation et la création des dossiers nécessaires. Une clé limitée à l’importation ne permet pas de parcourir ni de vérifier les fichiers ; une clé en lecture seule ne permet pas d’importer. Règles de l’espace de travail, limites de clé, capacité de stockage et restrictions de dossier s’appliquent aussi à une clé avec accès total. Pour choisir un dossier existant, obtenez son ID avec `dosya ls --workspace ws_example`, puis passez `--folder fld_example`. Il doit appartenir à l’espace de travail choisi et être dans votre périmètre d’accès.

## Examinez l’arborescence locale avant l’importation

- Les sous-dossiers sont parcourus récursivement. Les fichiers ordinaires cachés, dont `.env` et les fichiers dont le nom commence par un point, sont inclus. Cette commande n’a ni fichier de règles d’exclusion ni option d’exclusion. Préparez un dossier source trié s’il contient des secrets ou des fichiers à ne pas importer.
- Les liens symboliques imbriqués, sockets et fichiers de périphériques sont ignorés, avec le message **Skipping … non-regular file(s)** dans la sortie normale. Le chemin source initial est résolu par un stat ordinaire du système de fichiers : n’utilisez pas de lien symbolique si vous voulez éviter sa cible.
- Seuls les dossiers nécessaires aux fichiers acceptés sont créés. Les sous-dossiers vides ne sont pas copiés. Sans fichier ordinaire, l’importation s’arrête avec **Directory is empty.**
- Un fichier actif de même nom dans le dossier de destination reçoit une nouvelle version, et non un second fichier distinct ; une clé **Importation uniquement** refuse au contraire ces fichiers. Sans `--skip-existing`, une relance crée des versions même pour les fichiers inchangés. Les fichiers présents uniquement à distance ne sont jamais supprimés.

Ne modifiez pas les fichiers sources avant la fin du transfert et de la vérification. Si la destination contient des copies de travail, choisissez d’abord un nouveau dossier de test.

## Étapes : lancez l’importation du dossier

```sh
dosya upload ./sample-source --recursive --workspace ws_example --parallel 3
```

Pour le placer dans un dossier distant existant :

```sh
dosya upload ./sample-source --recursive --workspace ws_example --folder fld_example
```

Pour éviter le niveau supplémentaire `sample-source` :

```sh
dosya upload ./sample-source --recursive --contents --workspace ws_example --folder fld_example
```

Mettez entre guillemets les chemins locaux avec espaces. `--recursive` s’abrège en `-r`, `--workspace` en `-w`. Le nombre de fichiers importés simultanément vaut **3** par défaut, au plus **16**. Réglez-le avec `--parallel` ou `-c` ; le CLI l’abaisse à la limite de sessions de l’espace de travail si elle est inférieure. Pour un seul fichier multipart, cette option règle le nombre de parties simultanées.

Les fichiers ordinaires de **5 Mio** au plus sont regroupés en requêtes de **200 fichiers** et **48 Mio** de données maximum. Jusqu’à **4** lots s’exécutent en parallèle, dans la limite choisie. Si un lot est inutilisable, le client passe aux importations individuelles. Au-delà de **50 Mio**, les fichiers utilisent une importation avec reprise par parties de **10 Mio**, la dernière pouvant être plus petite. Ces seuils de transfert n’autorisent pas toute taille : règles d’extension, taille maximale, quota du membre et stockage disponible peuvent encore entraîner un refus.

Le CLI lit les règles de l’espace de travail avant de créer les dossiers. La sortie normale liste au plus **10** chemins refusés et poursuit avec les fichiers acceptés. Ignorer les fichiers non conformes ne signifie donc pas que tout le dossier a été importé. Avec `--json`, tout fichier refusé produit `files_rejected` et le code **2** avant la création des dossiers. Si le quota estimé est insuffisant, le client avertit et laisse le serveur décider pour chaque fichier. Certains peuvent être refusés.

## Lisez le résultat et vérifiez l’arborescence distante

La sortie normale indique d’abord le nombre de fichiers et leur taille totale. La progression interactive va dans stderr, puis vient **Done. N uploaded, M failed.** Utilisez JSON si un script a besoin des ID et du résultat de chaque fichier :

```sh
dosya upload ./sample-source --recursive --workspace ws_example --json > upload-result.json
```

Le résultat du dossier contient `uploaded`, `failed`, `failures` et `files`. Chaque réussite inclut l’ID, le nom, la taille et la version du fichier. Vérifiez le code de sortie du processus et le JSON. Un échec de transfert ou de création de dossier renvoie **1**, même si d’autres fichiers sont terminés. Les catégories globales incluent aussi **2** utilisation, **3** authentification, **4** réseau, **5** accès interdit et **75** maintenance. La réussite correspond à **0**.

Ouvrez **Fichiers** dans le même espace de travail et examinez la racine et les sous-dossiers créés. Comparez noms, tailles et nombres attendus avec l’arborescence locale, puis téléchargez et ouvrez un fichier représentatif. Examinez tous les chemins ignorés et avertissements. En cas d’avertissement lors de la création d’un dossier, les fichiers descendants peuvent finir dans un parent existant. Le nombre de réussites ne prouve donc pas que l’arborescence est correcte.

## Interruptions, reprise et nouvelles tentatives sûres

Ctrl+C affiche **Interrupted.** et renvoie **130**. Les fichiers terminés et dossiers créés restent dans le stockage cloud. L’interruption n’annule pas la transaction et ne les supprime pas.

Pour les fichiers multipart, le client écrit `<local-file>.dosya-upload` avant d’envoyer les octets et le supprime une fois terminé. Une nouvelle importation du même fichier peut réutiliser les parties stockées si sa taille en octets et sa date de modification concordent encore et si les URL de reprise appartiennent à l’hôte API configuré. Conservez le fichier compagnon pour reprendre le transfert, sans le modifier. Les importations à flux unique sont retentées en cas d’échec temporaire jusqu’à **3** fois après **1, 3 et 8 secondes** d’attente. Un refus 4xx n’entraîne pas de nouvelle tentative pour erreur temporaire.

Après une interruption du dossier, ou pour un dossier que vous importez à nouveau chaque nuit, relancez la même commande avec `--skip-existing` :

```sh
dosya upload ./sample-source --recursive --skip-existing --workspace ws_example
```

Avant tout envoi, le CLI lit le contenu déjà présent dans la destination et compare chaque fichier local au fichier situé au même chemin, par taille et par SHA-256. Les fichiers identiques sont ignorés, les fichiers modifiés sont importés comme nouvelle version et les nouveaux fichiers sont importés normalement. La sortie normale affiche **N file(s) already on dosya, skipped** avant le transfert, et `--json` ajoute `skipped` et `skipped_files`. Un fichier dont dosya n’a pas encore calculé l’empreinte est comparé par sa seule taille, et la sortie indique combien de fichiers sont dans ce cas. L’option exige une clé capable de lister les fichiers : une clé **Lecture seule** ne peut pas importer et une clé **Importation uniquement** ne peut pas lister, utilisez donc **Sauvegarde** ou **Accès total**. Si la liste ne peut pas être lue, rien n’est importé. Sans cette option, une relance renvoie tous les fichiers et chacun devient une nouvelle version de lui-même.

Le parcours récursif n’importe jamais les fichiers compagnons `.dosya-upload`. Si une ancienne session est inutilisable, retirez uniquement le fichier compagnon du fichier à reprendre lors d’un redémarrage volontaire. Cette suppression locale ne touche pas les fichiers cloud déjà stockés.

## Résolvez le refus indiqué

| Sortie | Action suivante |
| --- | --- |
| `Use --recursive to upload a directory.` | Ajoutez `--recursive` après avoir vérifié l’arborescence source. |
| `Workspace ID required.` | Fournissez `--workspace` ou définissez le choix par défaut avec `dosya workspace use`. |
| `Every file was refused by this workspace's upload rules.` | Vérifiez les restrictions d’extension et de taille. Ne relancez pas avec les mêmes données. |
| `--version-of can only be used with a single file.` | Lancez une importation récursive ordinaire, ou importez un seul fichier de remplacement avec une cible de version explicite. |
| `Warning: failed to create folder` | Ne vous fiez plus aux nombres. Vérifiez où les fichiers sont arrivés et corrigez les droits du dossier ou la destination avant de réessayer. |

L’option `--version-of` vise un seul fichier, pas un dossier. Elle permet de cibler explicitement un fichier existant. La récupération des versions dépend de la durée de conservation de l’historique de l’espace de travail. Gardez donc le dossier local d’origine jusqu’à la fin des vérifications.

## Résultat attendu

Les fichiers acceptés apparaissent sous la destination choisie, avec les chemins relatifs attendus, ou directement dedans avec --contents. Le bilan complet inclut les chemins ignorés ou refusés et les échecs partiels, ainsi que les fichiers importés. Examinez-les avant de considérer le dossier comme complet.

## Guides associés

- [Installer le CLI dosya](/developers/cli-install)
- [Historique des versions de fichiers](/files/version-history)
- [Sauvegarder un dossier avec le CLI dosya](/developers/cli-backup-folder)
