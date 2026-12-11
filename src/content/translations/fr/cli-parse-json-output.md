---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "fr",
  "revision": 2,
  "title": "Analyser le JSON du CLI dosya dans un script",
  "summary": "Conservez le code de sortie du CLI dosya, analysez le JSON propre à la commande même en cas d’échec partiel et vérifiez la réussite avant toute opération dépendante.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Vérifié localement le 11/12/2026 dans apps/cli/src/output.ts, apps/cli/src/commands/sync.ts, apps/cli/src/sync/outcome.ts et apps/cli/src/commands/upload.ts pour le CLI 1.2.0. Aucune commande exécutée en production.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "analyser la sortie JSON du CLI",
    "détails de l’automatisation du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9f16c794848ec1fca25553232a57b985b18277230a00ab1967aee4d262f26219"
}
---
Un script shell fiable conserve le code de sortie du processus dosya avant de lancer `jq`. Le JSON est propre à chaque commande. Les commandes par lots produisent normalement des résultats exploitables, succès et échecs, puis se terminent avec un code non nul si un élément a échoué : 1 pour la plupart des commandes par lots, 6 pour un `dosya sync run` partiel.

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
5. Pour les lots `mv`, `rm`, d’importation ou de téléchargement récursif, de mise à la corbeille ou d’ajout aux favoris, examinez les entrées `failures` et le nombre de réussites ; un travail partiel produit normalement du JSON valide et le code 1. `dosya sync run --json` affiche un objet par paire de synchronisation, avec un `status` valant `ok`, `partial` ou `failed`, et une liste `files` qui donne chaque action prévue, son `path` et `done` ou `failed` avec le motif indiqué par le serveur ; une exécution partielle renvoie le code 6.
6. Lancez les opérations dépendantes uniquement si le code dosya vaut 0 et si la postcondition propre à la commande est satisfaite. Gardez un bilan partiel expurgé des données sensibles pour la reprise, puis supprimez les fichiers temporaires sensibles.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya avec installation et références des commandes pour analyser son JSON dans un script." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation du CLI fournit les instructions d’installation et les références des commandes utilisées dans « Analyser le JSON du CLI dosya dans un script ». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le script conserve la classe d’échec du CLI, extrait les résultats utiles d’une sortie valide à code non nul et ne lance les opérations dépendantes qu’après un code 0 et une postcondition propre à la commande satisfaite.

## Dépannage

**Le fichier JSON est vide.** Lisez stderr et le code de sortie enregistré. Ne laissez pas `jq` remplacer l’échec signalé.

**Un lot se termine avec le code 1 ou 6 et du JSON valide.** Gardez les nombres de réussites et les entrées d’échec, corrigez ou signalez chaque élément en échec et maintenez l’échec de la tâche globale. Pour une synchronisation, `jq -r '.[].files[] | select(.status=="failed") | .path'` liste les fichiers à relancer.

**Les avertissements perturbent l’analyse.** Ils doivent aller sur stderr. Supprimez la fusion des flux et vérifiez que le script appelle le binaire CLI actuel.

## Guides associés

- [Authentifier le CLI dosya](/developers/cli-authenticate)
- [Utiliser la sortie JSON du CLI](/developers/cli-json-output)
- [Sauvegarder un dossier avec le CLI dosya](/developers/cli-backup-folder)
