---
{
  "articleId": "hc-cli-install",
  "locale": "fr",
  "revision": 2,
  "title": "Installer le CLI dosya",
  "summary": "Installez le CLI dosya sur macOS, Linux ou Windows, vérifiez l’exécutable, authentifiez-vous en toute sécurité et comprenez la mise à niveau et la désinstallation.",
  "category": "developers",
  "articleSlug": "cli-install",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Sources examinées le 14/10/2026 : src/pages/developer/cli.astro ; apps/cli/package.json ; .github/workflows/cli-release.yml ; apps/api/src/pages/api/cli/install.ts ; apps/api/src/pages/api/cli/latest.ts ; apps/api/src/pages/api/cli/latest.unit.test.ts ; apps/api/src/middleware.ts ; apps/cli/src/index.ts ; apps/cli/src/config.ts ; apps/cli/src/commands/auth.ts ; apps/cli/src/commands/workspace.ts ; apps/cli/src/commands/upgrade.ts ; apps/cli/src/commands/upgrade-policy.ts ; apps/cli/src/commands/uninstall.ts ; apps/cli/tests/unit/upgrade-host-guard.test.ts ; apps/cli/tests/unit/upgrade-manifest-guard.test.ts ; apps/web/src/components/api-keys/create-key-dialog.tsx. Image Zapier sans rapport retirée. Illustration d’installation CLI claire/sombre existante régénérée : sa première étape nommait auparavant une commande Intégrations CLI inexistante. Aucune installation ni authentification en production. Examen du dépôt local. Commandes vérifiées sans identifiants de production.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "installer le CLI",
    "ligne de commande",
    "version du CLI",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "dbba81a88a75abd511c9cdc71bd04bf69c4854f45f96960c12f26954e98cd3db"
}
---
Installez le CLI dosya depuis le service de téléchargement officiel, puis exécutez `dosya --version` et `dosya --help` avant de connecter votre compte. La version est un exécutable autonome. Le binaire installé n’exige ni Node.js, ni npm, ni Bun.

## Plateformes prises en charge et prérequis

| Ordinateur | Sélecteur de version | Installation |
| --- | --- | --- |
| Linux x86-64 | `linux` | Script shell ou binaire téléchargé |
| macOS Apple Silicon | `mac-arm64` | Script shell ou binaire téléchargé |
| macOS Intel | `mac-x64` | Script shell ou binaire téléchargé |
| Windows x64 | `windows` | Télécharger `dosya.exe` avec PowerShell |

L’installeur et l’outil de mise à jour refusent les autres combinaisons système/architecture. Cette configuration ne fournit ni version Linux ARM64 ni Windows ARM64. Il faut une connexion HTTPS et le droit d’écrire dans le dossier d’installation. Installer ou lire l’aide n’exige pas de compte dosya. Les opérations sur fichiers exigent une clé API et les droits de l’espace de travail concerné.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-install-workflow-map-2026-10-14.webp" alt="Processus d’installation : téléchargement officiel pour la plateforme, exécutable dans PATH, dosya --version, puis authentification avec saisie masquée de la clé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’installation : téléchargement officiel pour la plateforme, exécutable dans PATH, dosya --version, puis authentification avec saisie masquée de la clé. <a class="workflow-map-full" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

L’illustration résume la procédure. Les commandes ci-dessous viennent de l’installeur et de la référence CLI actuels. Ce n’est pas un enregistrement de terminal d’une installation achevée.

## Étapes : installer sur macOS ou Linux

Exécutez ceci dans votre terminal habituel :

```sh
curl -fsSL https://api.dosya.dev/api/cli/install | sh
```

Le script détecte la plateforme, télécharge le binaire adapté dans `/tmp/dosya`, le rend exécutable et le déplace vers `/usr/local/bin/dosya`. Si `/usr/local/bin` n’est pas accessible en écriture, il demande ce déplacement à `sudo`. Sur macOS, il tente aussi de retirer l’attribut de quarantaine du binaire téléchargé. Le script affiche **dosya CLI installed successfully!** dans sa sortie finale et exécute la commande de version.

Pour examiner le script avant de l’exécuter, téléchargez-le d’abord dans un fichier :

```sh
curl -fsSL https://api.dosya.dev/api/cli/install -o dosya-install.sh
less dosya-install.sh
sh dosya-install.sh
```

Lisez-le avant la dernière commande. L’installation remplace tout exécutable à `/usr/local/bin/dosya`. Gardez à part un ancien binaire fiable pour restaurer une version locale. L’installeur ne garde pas de sauvegarde et n’a pas d’option de choix de version.

Pour télécharger manuellement, utilisez `https://api.dosya.dev/api/cli/latest?platform=linux` en remplaçant `linux` par le sélecteur du tableau. Renommez le fichier `dosya`, rendez-le exécutable sous Unix et placez-le dans un dossier déjà dans PATH. La [page CLI](https://dosya.dev/developer/cli/) publique sert de référence d’installation, pas une commande **Intégrations → interface en ligne de commande** dans l’application.

## Installez sur Windows

Dans PowerShell, téléchargez l’exécutable x64 et déplacez-le dans le dossier PATH utilisateur documenté :

```powershell
curl.exe -fsSL -o dosya.exe "https://api.dosya.dev/api/cli/latest?platform=windows"
Move-Item dosya.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
dosya --version
dosya --help
```

Utilisez `curl.exe`, qui appelle l’exécutable, pas l’alias PowerShell `curl`. Ce dossier utilisateur évite une installation administrateur. Si `dosya` est introuvable, vérifiez sa présence dans PATH. Si `Move-Item` signale une destination existante, identifiez le binaire actuel et gardez-en une copie avant un remplacement délibéré. N’écrasez pas silencieusement un exécutable inconnu.

## Vérifiez l’exécutable lancé

```sh
dosya --version
dosya --help
dosya upload --help
```

La version affichée commence par `dosya`, suivi du numéro installé. L’aide liste commandes et options sans connexion. Sur macOS/Linux, `command -v dosya` indique l’exécutable choisi par le shell. Sur PowerShell, utilisez `Get-Command dosya`. Un ancien binaire situé plus tôt dans PATH peut primer même après installation réussie.

En cas de **command not found**, ouvrez un nouveau terminal après modification de PATH et vérifiez le dossier d’installation. `/usr/local/bin/dosya --version` sous Unix ou `& "$env:LOCALAPPDATA\Microsoft\WindowsApps\dosya.exe" --version` sous Windows teste directement le chemin documenté. S’il fonctionne, corrigez PATH au lieu de réinstaller.

## Connectez le compte et l’espace de travail

1. Ouvrez [Profil → Clés API](https://app.dosya.dev/profile/api), sélectionnez **Créer une clé API**, donnez un nom propre au CLI et choisissez les droits nécessaires. Pour parcourir et importer, utilisez **Accès total**. Cette portée permet aussi les opérations destructives autorisées par votre rôle.
2. Sous **Restrictions et expiration**, autorisez **API REST** si vous choisissez des protocoles individuels. Laissez **Dossier** vide : une clé ordinaire ancrée à un dossier ne peut utiliser les requêtes REST du CLI. Elle est refusée avec **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway**. Vérifiez espace, expiration et limites d’usage, puis sélectionnez **Générer la clé**. Conservez la clé `dos_` complète tant qu’elle est affichée. Le préfixe d’une ligne n’authentifie pas.
3. Exécutez `dosya auth login` et collez la clé à **Enter API key:**. Cette invite interactive masque la clé. L’authentification réussie affiche **Authenticated as**, votre nom de compte et votre adresse e-mail.
4. Exécutez `dosya workspace list`, puis `dosya workspace use ws_example` avec un véritable identifiant d’espace de travail renvoyé. Il devient l’espace par défaut des commandes suivantes. L’option explicite `--workspace` le remplace.

Le CLI garde une configuration locale unique, sans profils de connexion nommés. Par défaut, c’est `~/.dosya/config.json`. Définir `XDG_CONFIG_HOME` la place dans le sous-dossier `dosya` de ce répertoire. La connexion conserve l’espace de travail par défaut existant. Le fichier contient la clé et, sous Unix, seuls les droits du propriétaire sont accordés. Pour automatiser, fournissez `DOSYA_API_KEY` en variable d’environnement privée ou transmettez un secret par pipe à `dosya auth login --key -`. Évitez les clés littérales dans les arguments ou l’historique du shell. `DOSYA_API_BASE` remplace l’adresse API enregistrée, normalement `https://api.dosya.dev`.

## Mise à niveau, restauration et désinstallation

Exécutez `dosya upgrade` depuis un binaire installé. Il consulte le manifeste le plus récent, vérifie le SHA-256 publié, puis remplace l’exécutable sur place. **Already on latest version** indique qu’aucun remplacement n’était nécessaire. Une somme absente ou mal formée bloque la mise à niveau. Des octets différents donnent **Checksum mismatch - refusing to install**. Il faut parfois le droit d’écrire à cet emplacement. La requête de manifeste expire après **30 secondes**, le téléchargement du binaire après **5 minutes**.

Un hôte API non fiable configuré est refusé sans autorisation explicite. Rétablissez l’API officielle avant une mise à jour normale. `--force` permet une réinstallation ou une version antérieure annoncée par le serveur configuré, sans choisir de version historique. Gardez un binaire fiable à part pour restaurer une version : remplacer l’exécutable ne migre ni ne retire la configuration locale. Les derniers téléchargements peuvent rester en cache jusqu’à **1 heure** après publication. Vérifiez donc la version réelle après mise à jour.

`dosya uninstall` demande confirmation et retire l’exécutable installé ainsi que tout le dossier de configuration CLI, dont la connexion enregistrée et l’espace de travail par défaut. Aucune commande d’annulation. Ni fichiers cloud ni clé API côté serveur ne sont supprimés ou révoqués. Révoquez la clé dans Profil si l’ordinateur doit perdre l’accès. Depuis les sources, la désinstallation ne retire que la configuration, et `dosya upgrade` refuse de s’exécuter depuis les sources.

**Unsupported platform** signifie qu’aucune version ne correspond au système détecté. **No CLI build found for** un sélecteur indique un fichier de version indisponible. Réessayez le téléchargement officiel plus tard. **Authentication failed: invalid API key.** exige de vérifier clé complète, expiration et révocation, sans télécharger de nouveau le CLI.

## Résultat attendu

Le shell choisit l’exécutable officiel, qui affiche version et aide et s’authentifie avec le compte voulu. L’installation seule ne crée aucun fichier d’espace de travail. L’espace par défaut enregistré ne s’applique qu’après votre sélection.

## Guides connexes

- [Importer un dossier avec le CLI](/developers/cli-upload-directory)
- [Gérer les clés API](/developers/api-key)
