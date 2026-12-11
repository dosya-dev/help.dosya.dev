---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Sauvegarder un dossier avec le CLI dosya",
  "summary": "Configurez une paire de synchronisation en envoi seul, exécutez-la selon un planning, lisez son code de sortie et son résultat JSON, puis prouvez la sauvegarde avec dosya verify.",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Vérifié localement le 11/12/2026 dans apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/sync/engine.ts, apps/cli/src/compare.ts et apps/cli/tests/unit/backup-ready-2026-12-11.test.ts pour le CLI 1.2.0. Aucune commande exécutée en production.",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "sauvegarde avec le CLI dosya",
    "sauvegarde planifiée",
    "synchronisation push-safe",
    "dosya verify",
    "sauvegarde cron vers le stockage cloud",
    "aide dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a1e575ad1640a918cd3f26b816d6c9f5dce91b0dc62e5dea0252fd7622dea8e"
}
---
Le CLI dosya peut conserver une copie distante d’un dossier selon un planning. La configuration ci-dessous utilise une paire de synchronisation en mode **push-safe**, qui importe les fichiers nouveaux et modifiés sans jamais rien supprimer sur dosya, puis contrôle la copie avec `dosya verify`. Elle exige le CLI 1.2.0 ou une version ultérieure ; lancez `dosya --version` pour le vérifier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="Quatre volets du processus : ajouter une paire de synchronisation push-safe, planifier dosya sync run, lire les codes de sortie 0, 6 et 1, et prouver la copie avec dosya verify." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre l’ajout d’une paire push-safe, la planification de l’exécution, la lecture de son code de sortie et la preuve de la copie avec <code>dosya verify</code>. <a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez le CLI, sur la machine qui contient le dossier, avec une [clé API Sauvegarde](/developers/api-key-backup). Elle peut importer et contrôler des fichiers, mais pas les supprimer ni les partager.
- Choisissez le dossier de destination dans dosya, par exemple `ws_example:Backups/Archive`. La paire y copie le contenu du dossier local.
- Fixez la fréquence de la tâche. Une exécution chaque nuit convient à la plupart des dossiers ; la première dure le plus longtemps, car tous les fichiers sont nouveaux.

## Étapes

1. Ajoutez la paire avec `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe`, puis notez l’ID de paire affiché par `dosya sync list`.
2. Lancez `dosya sync run --dry-run` pour voir le plan, puis `dosya sync run` une fois à la main, et attendez la fin de la première importation.
3. Planifiez `dosya sync run --json` avec cron, launchd ou le Planificateur de tâches, en utilisant le chemin absolu du binaire `dosya` et en enregistrant stdout dans un fichier journal.
4. Faites réagir la tâche au code de sortie : 0 signifie que tout a été importé, 6 qu’une partie de l’exécution a échoué et doit être relancée, et 1 que rien n’a pu être fait.
5. Lancez `dosya verify --pair <pair-id>` après la première exécution complète, puis chaque semaine, pour comparer chaque fichier local à sa copie sur dosya par SHA-256.
6. Considérez un code 6 renvoyé par verify comme une sauvegarde incomplète : relancez `dosya sync run`, puis vérifiez de nouveau jusqu’à obtenir le code 0.

## Exemples de planification

Sous Linux ou macOS avec cron, une exécution chaque nuit à 02:30 se présente ainsi :

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

Sous macOS, launchd peut lancer la même commande depuis un LaunchAgent avec `StartCalendarInterval`. Sous Windows, le Planificateur de tâches peut démarrer `dosya.exe sync run --json` et enregistrer le dernier résultat de la tâche, qui correspond au code de sortie.

## Fonctionnement de push-safe

Une paire push-safe importe les fichiers nouveaux en local et importe un fichier modifié comme nouvelle version de sa copie sur dosya. Elle ne supprime, ne renomme et ne déplace jamais rien sur dosya : un fichier que vous supprimez ou renommez en local reste donc dans la sauvegarde sous son ancien nom. Un fichier supprimé sur dosya par quelqu’un d’autre est importé de nouveau à l’exécution suivante, tant que son dossier y existe encore ; si tout le dossier a été retiré, l’exécution signale ces fichiers au lieu de recréer le dossier. Pour reproduire aussi les suppressions locales, il faut le mode **push**, qui exige une clé capable de supprimer.

Utilisez `--exclude '<glob>'` à l’ajout de la paire, ou un fichier `.dosyaignore` dans le dossier, pour écarter les caches et les fichiers temporaires. Ajoutez `--one-file-system` si le dossier correspond à un disque entier, afin d’ignorer les lecteurs montés et les dossiers système.

## Lire le résultat

Avec `--json`, l’exécution affiche un objet par paire. Son `status` vaut `ok`, `partial` ou `failed`, `failures` liste chaque problème avec le motif indiqué par le serveur, et `files` liste chaque action prévue avec son chemin et `done` ou `failed`. Pour lister les fichiers qui n’ont pas été envoyés :

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify` classe les fichiers en identiques, de même taille seulement (dosya n’a pas encore calculé l’empreinte de ce fichier), différents, absents de dosya ou présents uniquement sur dosya. Des fichiers présents uniquement sur dosya sont normaux en push-safe, puisque les suppressions locales ne sont pas reportées. Ajoutez `--strict` si la tâche doit aussi échouer sur les correspondances par taille seule et les fichiers en trop.

## Résultat attendu

L’exécution planifiée renvoie le code 0, son JSON indique `"status": "ok"`, et `dosya verify --pair <pair-id>` renvoie le code 0 en signalant chaque fichier local comme identique.

## Dépannage

**L’exécution renvoie le code 6 chaque nuit.** Lisez `failures` dans le JSON. Un fichier modifié pendant sa lecture, ou refusé par les règles d’importation de l’espace de travail, échoue à chaque fois tant que la cause n’est pas corrigée.

**`dosya verify` signale de nombreux fichiers de même taille seulement.** Certaines importations, comme les gros fichiers multipart, reçoivent leur empreinte en arrière-plan après leur arrivée. Relancez verify plus tard ; le nombre baisse à mesure que le calcul des empreintes avance.

**L’exécution planifiée ne trouve pas son identifiant.** La tâche s’exécute sous un autre utilisateur ou avec un autre dossier personnel. Connectez-vous sous cet utilisateur, ou transmettez la clé via la variable d’environnement `DOSYA_API_KEY` depuis le gestionnaire de secrets de l’ordonnanceur.

**Un fichier a été écrasé par erreur.** Ouvrez le fichier dans dosya et restaurez la version précédente depuis son historique des versions avec votre propre compte.

## Guides associés

- [Créer une clé API de sauvegarde](/developers/api-key-backup)
- [Gérer les codes de sortie du CLI dosya](/developers/cli-handle-exit-codes)
- [Vérifier une tâche CLI planifiée](/developers/cli-verify-scheduled-job)
- [Importer un dossier avec le CLI dosya](/developers/cli-upload-directory)
