---
{
  "articleId": "hc-cli-upload-directory",
  "locale": "fr",
  "revision": 1,
  "title": "Importer un dossier avec le CLI dosya",
  "summary": "Importez un dossier en ligne de commande : options d’espace de travail et de dossier, chemins récursifs, progression, échecs partiels et reprise des transferts.",
  "category": "developers",
  "articleSlug": "cli-upload-directory",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : apps/cli/src/index.ts, apps/cli/src/config.ts, apps/cli/src/commands/auth.ts, apps/cli/src/commands/workspace.ts, apps/cli/src/commands/ls.ts, apps/cli/src/commands/upload.ts, apps/cli/src/batch-upload.ts, apps/cli/src/multipart.ts, apps/cli/src/output.ts, apps/cli/tests/unit/upload-folder-paths.test.ts, apps/cli/tests/unit/upload-parallel.test.ts, apps/cli/tests/unit/batch-upload.test.ts, apps/cli/tests/unit/multipart.test.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/pages/api/upload/batch.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/versioned-write.ts. Exemples vérifiés localement avec le parseur et l’aide, sans réseau. Illustration du processus conservée, vue marketing retirée car elle ne montre pas le transfert. Examen du dépôt local ; commandes vérifiées sans identifiants de production.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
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
  "sourceRevision": 5,
  "sourceHash": "723db20779dce9ba9e75c87fee766fc9c9f6245aed90564f271397eff50eedf3"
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
- Un fichier actif de même nom dans le dossier de destination reçoit une nouvelle version, et non un second fichier distinct. L’importation ne fait pas la comparaison d’une synchronisation incrémentale : la relancer peut créer des versions de fichiers inchangés. Les fichiers présents uniquement à distance ne sont pas supprimés.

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

Après une interruption du dossier, repérez les fichiers incomplets dans le bilan et la liste de destination. Retentez-les individuellement avec les ID de leurs dossiers existants. Relancer aveuglément toute l’arborescence importe aussi les fichiers réussis et peut créer des versions supplémentaires. Le parcours inclut les fichiers compagnons ordinaires `.dosya-upload` : une relance récursive n’est donc pas une reprise filtrée. Si une ancienne session est inutilisable, retirez uniquement le fichier compagnon du fichier à reprendre lors d’un redémarrage volontaire. Cette suppression locale ne touche pas les fichiers cloud déjà stockés.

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
