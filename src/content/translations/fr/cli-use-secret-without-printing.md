---
{
  "articleId": "hc-cli-use-secret-without-printing",
  "locale": "fr",
  "revision": 1,
  "title": "Transmettre un identifiant au CLI sans l’afficher",
  "summary": "Fournissez une clé API dosya via l’entrée standard ou une variable d’environnement secrète, conservez les droits privés des fichiers et révoquez les identifiants sans les journaliser.",
  "category": "developers",
  "articleSlug": "cli-use-secret-without-printing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen local le 2026-10-15 de apps/cli/src/commands/auth.ts, apps/cli/src/config.ts, apps/cli/src/commands/config-cmd.ts et apps/cli/tests. Aucun identifiant de production créé ou révoqué.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "utiliser un secret dans le CLI sans l’afficher",
    "détails d’automatisation du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebe1f0dc5e47ddabb37002517f9817f164c3f4f00b81e262111f3ff2d61e2984"
}
---
Les clés API dosya commencent par `dos_`. Évitez les secrets passés en arguments littéraux : les listes de processus et l’historique du shell peuvent les exposer. Le CLI avertit si la clé est fournie directement en ligne de commande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" alt="Processus en quatre panneaux : chargement privé de la clé, passage hors argv, effacement du secret temporaire et choix entre déconnexion locale et révocation côté serveur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma couvre le chargement privé de la clé, son passage hors argv, l’effacement du secret temporaire et le choix entre déconnexion locale et révocation côté serveur. <a class="workflow-map-full" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Récupérez la clé depuis un gestionnaire de secrets approuvé à l’exécution.
- Enregistrez-la dans un `XDG_CONFIG_HOME` privé. Conservez les modes 0700 des dossiers et 0600 des fichiers de configuration.
- `config get` masque la clé. Ne créez pas de processus qui tente de la relire.

## Étapes

1. Chargez le secret dans une variable d’environnement temporaire sans l’afficher. Désactivez le traçage des commandes pendant la récupération et l’appel du CLI.
2. Pour une seule commande, exportez `DOSYA_API_KEY` uniquement vers ce processus. Pour enregistrer l’authentification, transmettez le secret par un tube à l’entrée standard avec `--key -`.
3. Lancez `dosya whoami --json` et vérifiez l’identité attendue. Capturez stdout et stderr sans afficher l’environnement.
4. Supprimez la variable du shell dès la fin du processus. Vérifiez que journaux de tâches, rapports de plantage et scripts de débogage n’affichent pas l’environnement.
5. Déconnectez-vous localement pour retirer seulement l’identifiant enregistré sur la machine. Utilisez `logout --revoke` pour invalider aussi la clé côté serveur.
6. Vérifiez le résultat : si la révocation serveur échoue, la clé locale reste pour réessayer. Une réponse 401 efface l’identifiant local déjà inutilisable. Vérifiez que la sortie de configuration masque toujours la clé.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya : installation et commandes pour transmettre un identifiant sans l’afficher." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation du CLI fournit les références d’installation et de commandes pour transmettre un identifiant sans l’afficher. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le CLI s’authentifie sans placer la clé dans argv ni les journaux. Son fichier reste privé et la déconnexion correspond au choix : retrait local seul ou révocation côté serveur.

## Dépannage

**Le CLI signale une clé littérale.** Remplacez l’identifiant exposé et passez à l’entrée standard ou à l’injection d’un secret dans l’environnement.

**La révocation échoue à cause du réseau.** La clé locale reste pour retenter l’action serveur. Protégez le fichier de configuration en attendant.

**Un journal de CI contient l’environnement.** Retirez les étapes qui l’affichent et remplacez la clé. Le masquage de `config get` ne nettoie pas les autres outils de journalisation.

## Guides associés

- [Authentifier le CLI dosya](/developers/cli-authenticate)
- [Utiliser la sortie JSON du CLI](/developers/cli-json-output)
