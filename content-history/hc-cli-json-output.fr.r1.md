---
{
  "articleId": "hc-cli-json-output",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser la sortie JSON du CLI dosya",
  "summary": "Utilisez --json pour les résultats propres à chaque commande CLI dosya, gardez les avertissements hors de stdout et examinez l’objet documenté de chaque commande, sans schéma unique.",
  "category": "developers",
  "articleSlug": "cli-json-output",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Examiné localement le 15/10/2026 : apps/cli/src/parse-args.ts, apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts et apps/cli/src/commands/config-cmd.ts. Aucune commande de production exécutée.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "sortie JSON du CLI",
    "processus avancés du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1758e5edbd8d91a48c892e2b97f47fcdbb7f6c8fd0dfc9b53961b56ea9a568b1"
}
---
Passez `--json` ou `-j` pour du JSON indenté sur stdout. dosya n’enveloppe pas chaque commande dans un schéma `{ok,data}` universel. `whoami` émet l’objet utilisateur, les listes gardent leur structure API et la commande de suivi de l’utilisation construit son propre rapport.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" alt="Quatre étapes du processus : JSON avec flux séparés, enregistrement du statut du processus, analyse de la structure propre à la commande et validation des champs requis." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma couvre le JSON avec flux séparés, l’enregistrement du statut du processus, l’analyse de la structure propre à la commande et la validation des champs requis. <a class="workflow-map-full" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez les champs disponibles pour votre script en exécutant une fois la commande sur des données jetables ou en lecture seule.
- Capturez stderr séparément. Les avertissements et données de débogage y restent même en mode JSON.
- `config get` masque la clé API enregistrée : son JSON convient au diagnostic, mais ne permet pas de reconstituer l’identifiant.

## Étapes

1. Lancez un test en lecture seule comme `dosya whoami --json`, en redirigeant stdout et stderr vers des fichiers distincts.
2. Gardez le code de sortie avant l’analyse. Une commande au code non nul peut laisser stdout vide ou incomplet, même si stderr explique clairement l’erreur.
3. Analysez la structure réelle au niveau supérieur. Pour `whoami`, lisez directement les champs utilisateur. Pour `ls`, examinez l’enveloppe de liste, sans vous attendre aux mêmes clés.
4. Sélectionnez uniquement les valeurs requises avec `jq -e`, pour qu’un champ absent fasse échouer le script. Ne stockez pas toute la réponse de compte ou de fichier si un identifiant suffit.
5. Gardez stderr avec le journal de tâche et stdout JSON avec le résultat machine. Ne les fusionnez jamais avec `2>&1` avant un analyseur JSON.
6. Vérifiez le sens du résultat, par exemple l’identifiant d’espace de travail voulu ou celui du fichier renvoyé, avant de lancer une commande qui en dépend.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vue d’ensemble du CLI dosya avec références d’installation et de commandes pour utiliser sa sortie JSON." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue d’ensemble du CLI fournit les références d’installation et de commandes utilisées par « Utiliser la sortie JSON du CLI dosya ». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une commande réussie écrit sur stdout un document JSON valide propre à cette commande. Progression et avertissements restent sur stderr. Le script contrôle le statut de sortie et les champs requis.

## Dépannage

**`jq` signale un JSON invalide.** Vérifiez que stdout et stderr n’ont pas été fusionnés, puis examinez le code de sortie initial.

**Un champ d’une autre commande manque.** Consultez la structure de sortie de cette commande. Il n’existe pas d’enveloppe de résultat universelle.

**La clé est masquée.** C’est normal pour `config get`. Récupérez les secrets dans le coffre qui les a fournis, pas dans la sortie de diagnostic du CLI.

## Guides connexes

- [Installer le CLI](/developers/cli-install)
- [Transférer avec le CLI](/developers/cli-transfer)
