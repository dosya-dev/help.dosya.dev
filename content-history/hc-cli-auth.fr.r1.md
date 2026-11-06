---
{
  "articleId": "hc-cli-auth",
  "locale": "fr",
  "revision": 1,
  "title": "Authentifier le CLI dosya en sécurité",
  "summary": "Effectuez la connexion en mode interactif, via stdin ou DOSYA_API_KEY. Vérifiez le compte, comprenez la priorité des identifiants et révoquez l’accès enregistré en toute sécurité.",
  "category": "developers",
  "articleSlug": "cli-authenticate",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées le 14/10/2026. Formes de connexion, validation de clé, priorité des identifiants, stockage de configuration, droits du fichier, sortie du compte, déconnexion et révocation côté serveur vérifiés dans apps/cli/src/commands/auth.ts ; apps/cli/src/commands/whoami.ts ; apps/cli/src/config.ts ; apps/cli/src/output.ts ; apps/cli/tests/integration/auth.test.ts ; apps/cli/tests/integration/whoami.test.ts et apps/cli/README.md. Preuves du dépôt local uniquement, sans requête de production. Correction examinée localement le 22/10/2026 dans apps/cli/src/commands/auth.ts, apps/api/src/pages/api/me/api-keys/current.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts et apps/api/src/lib/kv-defer.ts. Confirmation : l’autorévocation supprime la clé et demande l’invalidation différée des caches. Une authentification déjà en cache n’est pas coupée immédiatement partout. Aucune requête de production.",
  "related": [
    "hc-cli-install",
    "hc-cli-workspace",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "connexion au CLI dosya",
    "variable DOSYA_API_KEY",
    "authentification CLI",
    "commande dosya auth login",
    "révoquer une clé API du CLI"
  ],
  "sourceRevision": 7,
  "sourceHash": "c38c6f8211f6421631148a1998b7fe5180342e02e51a0a848042c8857c6d5b53"
}
---
Le CLI dosya s’authentifie avec une clé API `dos_`. Utilisez l’invite masquée sur un terminal personnel, l’entrée standard par pipe pour un script de configuration ou `DOSYA_API_KEY` dans un environnement d’automatisation. Évitez un secret réutilisable juste après `--key` : l’historique du shell et la liste des processus peuvent l’exposer.

## Créez une clé pour cette installation CLI

Ouvrez [Profil → Clés API](https://app.dosya.dev/profile/api), sélectionnez **Créer une clé API** et nommez-la pour cette machine ou tâche automatisée. Choisissez les droits minimaux compatibles avec les commandes prévues :

- **Read only** permet de lister et télécharger, mais pas d’importer, déplacer ou supprimer.
- **Importation uniquement** ajoute des fichiers, sans lister ni télécharger les fichiers stockés.
- **Accès total** permet de lire et modifier le contenu, selon les droits du rôle dans l’espace de travail.

Sous **Protocoles**, incluez **API REST** : le CLI appelle des routes REST. Ajoutez une restriction à un espace de travail, des plages IP, horaires actifs, limites d’usage ou une expiration si cela convient. Gardez le jeton complet affiché une seule fois. Le tableau n’en montre ensuite qu’un préfixe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" alt="Choix d’authentification du CLI dosya : invite masquée, entrée standard ou secret d’environnement, suivis d’une vérification d’identité." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez la source d’identifiant adaptée à l’environnement, vérifiez-la avec `dosya whoami` et gardez la possibilité de révocation via l’entrée de clé API nommée. <a class="workflow-map-full" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Exécutez la commande interactive et collez la clé à l’apparition de l’invite masquée :

```bash
dosya auth login
dosya whoami
```

La connexion réussie affiche `Authenticated as NAME (EMAIL)`. `dosya whoami` affiche ensuite nom de compte, adresse e-mail, identifiant utilisateur et nombre d’espaces de travail. `dosya whoami --json` émet l’objet du compte pour un script.

Le CLI stocke jeton et adresse API dans `~/.dosya/config.json`, ou `$XDG_CONFIG_HOME/dosya/config.json` si `XDG_CONFIG_HOME` est défini. Sur les systèmes de type Unix, le dossier est créé en mode `0700` et le fichier en `0600`. Ce fichier protégé contient la clé sous forme de texte en clair. Si les droits restaurés permettent sa lecture par le groupe ou d’autres utilisateurs, le CLI avertit et propose une commande `chmod 600` corrective.

## Authentifiez un script sans exposer la clé dans argv

Transmettez la clé via stdin par pipe :

```bash
printf '%s\n' "$MY_KEY" | dosya auth login --key -
dosya whoami --json
```

Un pipe vide donne `No API key on stdin.` Une exécution non interactive sans `--key -` ni `DOSYA_API_KEY` donne `Cannot prompt for API key in non-interactive mode.` Toute valeur ne commençant pas par `dos_` est rejetée avant la requête réseau.

Pour la CI ou un conteneur temporaire, injectez la clé comme secret d’environnement sans l’écrire sur disque :

```bash
export DOSYA_API_KEY="$MY_KEY"
dosya whoami --json
```

Priorité des identifiants : `--key`, puis `DOSYA_API_KEY`, puis configuration enregistrée. Pour l’adresse API : `DOSYA_API_BASE`, puis fichier de configuration, puis `https://api.dosya.dev`. Sachez quelle source prime avant d’analyser un compte ou un environnement inattendu.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Liste Clés API de Profil dans dosya : identifiants nommés distincts, reconnaissables et révocables par installation CLI." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Nommez chaque identifiant CLI selon sa machine ou sa tâche pour révoquer la bonne clé sans toucher aux intégrations sans rapport. <a href="/screenshots/api-key-listed-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Corrigez les erreurs d’authentification courantes

| Sortie CLI | Action |
| --- | --- |
| `Authentication failed: invalid API key.` | Copiez le jeton complet affiché une seule fois ou créez-en un autre si l’original n’est plus disponible. |
| `Not authenticated. Run: dosya auth login` | Fournissez `DOSYA_API_KEY` ou effectuez une connexion enregistrée. |
| `Authentication failed. Run 'dosya auth login' to re-authenticate.` | Le serveur a renvoyé 401. Vérifiez expiration ou révocation, puis remplacez l’identifiant. |
| `Permission denied. You don't have access to this resource (403).` | La clé est active, mais sa portée, son protocole, ses conditions d’origine, sa restriction à un espace de travail ou le rôle actuel refuse l’opération. |
| La clé fonctionne en local, pas en CI | Comparez la clé injectée, `DOSYA_API_BASE`, les IP source autorisées, le fuseau des horaires actifs et l’adhésion à l’espace choisi. |

Code de sortie **3** : erreur d’authentification ; **5** : refus d’un identifiant actif ; **4** : erreur réseau ; **2** : usage CLI invalide. Une automatisation ne doit pas répondre au code 5 par des reconnexions répétées.

## Déconnectez-vous ou révoquez la clé

`dosya auth logout` ne retire que le fichier de configuration local. La clé API fonctionne ailleurs jusqu’à son expiration ou sa révocation :

```bash
dosya auth logout
```

Pour détruire la clé enregistrée sur le serveur, puis effacer le fichier local, exécutez :

```bash
dosya auth logout --revoke
```

La révocation côté serveur est irréversible. Elle supprime la clé et demande l’invalidation du cache. L’authentification en cache peut rester acceptée jusqu’à son effacement ou expiration. Arrêtez les anciens clients et vérifiez le refus avant de considérer l’accès fermé. Si la révocation échoue, le CLI garde l’identifiant local pour réessayer. Un 401 indique une clé déjà invalide, que le CLI efface sans risque. La déconnexion ne gère pas `DOSYA_API_KEY` fourni uniquement par l’environnement. Révoquez cet identifiant dans **Profil → Clés API**.

## Résultat attendu

`dosya whoami` identifie le compte voulu sans afficher la clé. Source d’identifiant et adresse API sont connues. Le fichier enregistré, s’il est utilisé, n’est lisible que par son propriétaire. La clé peut être révoquée séparément à l’abandon de cette installation CLI.

## Guides connexes

- [Installer le CLI dosya](/developers/cli-install)
- [Choisir l’espace de travail par défaut du CLI](/developers/cli-workspace)
- [Choisir les droits d’une clé API](/developers/api-key-scopes)
