---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "fr",
  "revision": 1,
  "title": "Analyser le JSON du CLI dosya dans un script",
  "summary": "Conservez le code de sortie du CLI dosya, analysez le JSON propre à la commande même en cas d’échec partiel et vérifiez la réussite avant toute opération dépendante.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié localement le 15/10/2026 dans apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts, apps/cli/src/commands/ls.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts et apps/cli/src/commands/sync.ts. Aucune commande exécutée en production.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "analyser la sortie JSON du CLI",
    "détails de l’automatisation du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "83c48c0a7a3c2f939082c7189a59d212d463438c04b3c654de42fea04091c68d"
}
---
Un script shell fiable conserve le code de sortie du processus dosya avant de lancer `jq`. Le JSON est propre à chaque commande. Les commandes par lots produisent normalement des résultats exploitables, succès et échecs, puis se terminent avec le code 1 si un élément a échoué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="Quatre volets du processus séparent les sorties, conservent la classe du code de sortie du CLI, valident le JSON propre à la commande et examinent les résultats des échecs du lot." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment séparer les sorties, conserver la classe du code de sortie du CLI, valider le JSON propre à la commande et examiner les échecs du lot avant toute opération dépendante. <a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez des fichiers temporaires aux droits restreints pour les sorties susceptibles de contenir des noms ou des ID.
- Conservez `set -o pipefail` avec un pipeline, ou évitez le pipeline pour que l’analyseur ne masque pas le code de sortie du CLI.
- Choisissez un test `jq -e` précis pour la réponse documentée de la commande.

## Étapes

1. Créez des fichiers distincts pour stdout et stderr, puis lancez la commande avec `--json`, par exemple `dosya whoami --json >result.json 2>result.err`.
2. Capturez aussitôt `status=$?` et classez ce code sans le remplacer par celui de `jq`. Conservez stderr avec ce résultat numérique d’origine.
3. Si stdout n’est pas vide, lancez `jq -e . result.json`, même après un code non nul. Conservez la sortie valide. Signalez séparément un échec d’analyse sans perdre le code dosya.
4. Appliquez un sélecteur propre à la commande, tel l’identifiant utilisateur requis de `whoami` ou la collection d’éléments attendue de `ls`. Aucune enveloppe de réponse n’est universelle.
5. Pour les lots `mv`, `rm`, de téléchargement récursif, de mise à la corbeille, d’ajout aux favoris ou de synchronisation, examinez les entrées `failures` et le nombre de réussites. Un travail partiel produit normalement du JSON valide et le code 1.
6. Lancez les opérations dépendantes uniquement si le code dosya vaut 0 et si la postcondition propre à la commande est satisfaite. Gardez un bilan partiel expurgé des données sensibles pour la reprise, puis supprimez les fichiers temporaires sensibles.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya avec installation et références des commandes pour analyser son JSON dans un script." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation du CLI fournit les instructions d’installation et les références des commandes utilisées dans « Analyser le JSON du CLI dosya dans un script ». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le script conserve la classe d’échec du CLI, extrait les résultats utiles d’une sortie valide à code non nul et ne lance les opérations dépendantes qu’après un code 0 et une postcondition propre à la commande satisfaite.

## Dépannage

**Le fichier JSON est vide.** Lisez stderr et le code de sortie enregistré. Ne laissez pas `jq` remplacer l’échec signalé.

**Un lot se termine avec le code 1 et du JSON valide.** Gardez les nombres de réussites et les entrées d’échec, corrigez ou signalez chaque élément en échec et maintenez l’échec de la tâche globale.

**Les avertissements perturbent l’analyse.** Ils doivent aller sur stderr. Supprimez la fusion des flux et vérifiez que le script appelle le binaire CLI actuel.

## Guides associés

- [Authentifier le CLI dosya](/developers/cli-authenticate)
- [Utiliser la sortie JSON du CLI](/developers/cli-json-output)
