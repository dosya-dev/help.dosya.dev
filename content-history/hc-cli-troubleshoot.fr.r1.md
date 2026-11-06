---
{
  "articleId": "hc-cli-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre les problèmes d’authentification et de transfert du CLI dosya",
  "summary": "Avec les codes de sortie et le débogage du CLI, isolez les erreurs d’installation, d’URL API, d’identifiant, d’espace de travail, de droits, de délai, de quota et d’importation.",
  "category": "troubleshooting",
  "articleSlug": "cli",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées le 14/10/2026 : apps/cli/src/index.ts, apps/cli/src/config.ts, apps/cli/src/client.ts, apps/cli/src/errors.ts, apps/cli/src/output.ts, apps/cli/src/runtime.ts, apps/cli/src/commands/auth.ts, apps/cli/src/commands/whoami.ts, apps/cli/src/commands/workspace.ts, apps/cli/src/commands/ls.ts, apps/cli/src/commands/upload.ts et apps/cli/src/multipart.ts. Aucune commande exécutée avec des identifiants de production.",
  "related": [
    "hc-cli-install",
    "hc-cli-auth",
    "hc-cli-workspace"
  ],
  "keywords": [
    "problème d’authentification du CLI dosya",
    "codes de sortie du CLI dosya",
    "échec d’importation par le CLI",
    "variable DOSYA_API_BASE"
  ],
  "sourceRevision": 6,
  "sourceHash": "591881bf56f447a83fdff901a5f5b8c671758b9dbdc4b25ba5b696fdb68bb8c2"
}
---
Exécutez une commande en lecture seule avant de réessayer un transfert. Le CLI dosya distingue les échecs de syntaxe, d’authentification, de réseau, de droits et de maintenance par des codes de sortie. Gardez le message et `$?`/`%ERRORLEVEL%` au lieu de créer une clé à chaque refus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workflow-map-2026-10-14.webp" alt="Diagnostic CLI : confirmer le binaire et l’origine API, lancer whoami, lister les espaces de travail, en sélectionner un explicitement, puis réessayer un transfert." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La réussite de `whoami` valide l’identifiant et l’origine API. Lister les espaces de travail permet ensuite de distinguer un problème de contexte d’une règle propre au transfert. <a class="workflow-map-full" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Exécutez ces commandes dans l’ordre :

```sh
dosya --version
dosya --help
dosya whoami
dosya workspace list
dosya ls --workspace REPLACE_WITH_WORKSPACE_ID
```

Si `--version` échoue, l’exécutable est absent, bloqué ou hors de `PATH`. Si `--help` réussit et `whoami` échoue, le binaire démarre : le problème vient de la configuration, du réseau ou des autorisations. `whoami` affiche le nom, l’adresse e-mail et l’ID du compte authentifié, ainsi que son nombre d’espaces de travail. Vérifiez cette identité avant toute écriture.

Utilisez `--debug` pour afficher méthode, URL, tentative et statut HTTP sur stderr. La clé API n’y est pas volontairement affichée, mais relisez la sortie avant de la partager : commandes, chemins et messages du serveur peuvent révéler des noms privés. `--json` garde les résultats lisibles par machine sur stdout et les diagnostics sur stderr.

## Corrigez l’identifiant et l’origine API

L’ordre de priorité est `--key`, puis `DOSYA_API_KEY`, puis la configuration enregistrée. Une ancienne variable d’environnement peut donc primer sur un identifiant nouvellement enregistré. Examinez l’environnement et relancez `dosya whoami` sans remplacement involontaire.

L’URL de base API normale est `https://api.dosya.dev`. `DOSYA_API_BASE` prime sur la configuration enregistrée et la valeur par défaut. Si elle pointe vers le site promotionnel ou un autre point de terminaison HTML, un message 4xx contient **the API returned a non-JSON response - check DOSYA_API_BASE** et l’origine configurée.

Utilisez `dosya auth login` pour une saisie interactive masquée, ou transmettez une clé par un pipeline avec `dosya auth login --key -`. La fournir en clair via `--key <key>` l’expose dans l’historique du shell et la liste des processus. Les clés doivent commencer par `dos_`. Créez-les sur `https://app.dosya.dev/profile/api`.

| Message / code | Signification | Action corrective |
| --- | --- | --- |
| **Not authenticated. Run: dosya auth login** / code 3 | Aucune clé dans les options, l’environnement ou la configuration | Authentifiez-vous ou définissez `DOSYA_API_KEY` pour ce processus. |
| **Authentication failed. Run 'dosya auth login' to re-authenticate.** / code 3 | Le serveur a renvoyé 401 : clé invalide, expirée ou révoquée | Remplacez l’identifiant et retestez `whoami`. |
| Message de droits du serveur / code 5 | Le serveur a renvoyé 403 : identifiant actif mais refus lié à la portée, au protocole, à une règle IP/horaire, à l’adhésion ou au rôle | Corrigez la restriction indiquée. Se réauthentifier avec les mêmes droits ne résoudra rien. |
| **Cannot reach … Check your internet connection.** / code 4 | Échec DNS, de connexion ou de transport | Vérifiez le réseau et l’URL de base API, puis réessayez une requête en lecture seule. |
| **Request timed out after …s.** / code 4 | La requête a dépassé son délai | Vérifiez le service et le réseau. Augmentez `--timeout <seconds>` uniquement si l’opération doit prendre plus de temps. |
| **The dosya CLI is paused for maintenance.** / code 75 | Un réglage administratif de la plateforme a désactivé les requêtes CLI | Rien n’a été importé ni modifié. Surveillez `https://status.dosya.dev` et réessayez plus tard. |

`dosya config path` affiche le chemin de configuration. Sur macOS/Linux, il s’agit normalement de `~/.dosya/config.json` ou `$XDG_CONFIG_HOME/dosya/config.json`, en mode 0600. Si le CLI avertit que d’autres utilisateurs peuvent lire le fichier, appliquez la commande `chmod 600` affichée et remplacez toute clé potentiellement exposée.

## Corrigez le contexte de l’espace de travail

Lancez `dosya workspace list` et copiez l’ID de l’espace de travail voulu. `dosya workspace use <id>` enregistre une valeur par défaut sans contacter le serveur pour valider l’ID. Confirmez-la donc avec :

```sh
dosya ls --workspace ws_example
```

Pendant le diagnostic, un `--workspace` explicite est plus sûr qu’une ancienne valeur par défaut. Le message **Workspace ID required** s’accompagne du code 2, sans requête. Un code 403 après sélection d’un espace de travail réel indique un problème d’adhésion, de rôle ou de portée de clé. Un 404 peut signaler une ressource ou un chemin disparu ou invisible.

## Diagnostiquez les échecs d’importation

Avant de réessayer, comparez le nom et la taille du fichier local ainsi que sa destination aux règles d’importation et au stockage disponible de l’espace de travail. Le CLI contrôle extensions autorisées ou bloquées, taille maximale et stockage restant si ce point de terminaison est disponible. Le serveur fait autorité.

`dosya upload` traite trois fichiers à la fois par défaut, accepte `--parallel` jusqu’à 16 et réduit ce nombre au plafond actif d’importations simultanées de l’espace de travail. Sans place libre, il attend 0,5, 1,5, 3, 5 et 8 secondes avant de transmettre le refus du serveur. Les autres appareils et sessions en attente partagent cette capacité.

Les petites importations en flux sont réessayées trois fois en cas d’échec de transport/5xx après 1, 3 et 8 secondes, en recréant le flux. Au-dessus du seuil multipart, les fichiers gardent un fichier compagnon `.dosya-upload` pour reprendre les parties importées en relançant la même source. Gardez-le auprès du fichier inchangé jusqu’à la fin. Changer la taille de la source ou l’origine API rend la session enregistrée inutilisable.

Le délai par défaut des requêtes de métadonnées est de 30 secondes. Les importations et téléchargements ont des délais plus longs propres à l’opération, dont 10 minutes pour importer un fichier entier, sauf remplacement par un `--timeout` global explicite. Un 4xx est un refus de règle ou d’entrée : renvoyer les mêmes octets ne le corrige pas.

Le client HTTP réessaie automatiquement GET, HEAD et PUT après les échecs 5xx/de transport admissibles, avec des délais de 1, 3 et 8 secondes. Il ne répète pas aveuglément POST, qui pourrait créer des doublons, ni DELETE, dont la répétition peut devenir une suppression définitive. Après une erreur d’écriture ambiguë, examinez dosya avant de relancer la commande.

## Résultat attendu

1. Confirmez que `dosya whoami` indique le compte prévu.
2. Listez la cible avec un ID d’espace de travail explicite.
3. Réessayez avec un fichier sans risque au nom unique et le moins de transferts simultanés possible.
4. Ouvrez **Fichiers** dans dosya, vérifiez son nom, sa taille et son dossier, puis téléchargez et comparez l’échantillon si l’intégrité compte.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Liste des clés API dosya pour repérer par son nom l’identifiant dédié au CLI avant de l’examiner, le remplacer ou le révoquer." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Nommez les clés CLI par machine ou automatisation pour remplacer un identifiant défaillant sans révoquer les autres clients. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si la même commande minimale échoue, transmettez en privé à l’assistance la version du CLI, le système, la commande exacte sans secrets, le code de sortie, l’heure approximative et le fuseau, l’ID d’espace de travail, la taille du fichier et les sorties de débogage/erreur expurgées. Jamais de clé complète, de copie de l’environnement, de fichier de configuration ni d’octets confidentiels.

## Guides associés

- [Installer le CLI](/developers/cli-install)
- [Authentifier le CLI](/developers/cli-authenticate)
- [Sélectionner un espace de travail](/developers/cli-workspace)
