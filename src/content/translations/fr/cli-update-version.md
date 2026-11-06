---
{
  "articleId": "hc-cli-update-version",
  "locale": "fr",
  "revision": 1,
  "title": "Mettre à jour le CLI dosya",
  "summary": "Vérifiez la version du CLI dosya installé et la somme de contrôle de la version fiable. Ne remplacez qu’un binaire compilé pris en charge, par une version approuvée.",
  "category": "developers",
  "articleSlug": "cli-update-version",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Examiné localement le 15/10/2026 : apps/cli/src/commands/upgrade.ts, apps/cli/src/commands/upgrade-policy.ts, apps/cli/src/runtime.ts et apps/cli/package.json. Aucun binaire de production remplacé. Correction vérifiée dans les sources locales le 22/10/2026, apps/cli/src/commands/upgrade.ts : contrôle de somme avant écriture sur disque. Une différence rejette le téléchargement et laisse le binaire installé intact. Aucun binaire de production remplacé.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "mettre à jour la version du CLI",
    "processus avancés du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "7b0b9058edb09bf2778a012df4fa96b04eee9a459bd20492bdb56783025ece70"
}
---
`dosya upgrade` vise un binaire compilé installé, pas une copie des sources. Les versions prises en charge sont Linux x64, macOS arm64 ou x64, et Windows x64.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" alt="Quatre étapes du processus : noter version et chemin, lancer délibérément la mise à niveau, vérifier le SHA-256 de la version et retester dans un nouveau processus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma couvre le relevé de version et chemin, la mise à niveau délibérée, le contrôle SHA-256 et un nouveau test dans un processus neuf. <a class="workflow-map-full" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Exécutez `dosya --version` et notez le chemin du binaire actuel avant de le modifier.
- Utilisez l’origine API officielle fiable. Un hôte personnalisé de versions exige une autorisation explicite et devrait être approuvé par votre organisation.
- La requête de manifeste expire après 30 secondes. Le téléchargement du binaire dispose de 300 secondes.

## Étapes

1. Exécutez `dosya --version` et vérifiez l’exécutable actif avec la recherche de chemin du système. Arrêtez si la tâche appelle une copie de développement.
2. Lancez `dosya upgrade` dans une session de maintenance interactive. N’utilisez `--force` que pour réinstaller la même version ou passer délibérément à une version antérieure approuvée.
3. Laissez l’outil choisir le fichier de la plateforme. Refusez une architecture non prise en charge au lieu de substituer un binaire au nom similaire.
4. Exigez un SHA-256 du téléchargement conforme au manifeste. En cas de différence, rejetez le fichier téléchargé et laissez le binaire installé intact.
5. Laissez l’outil préparer un fichier temporaire exécutable en mode 0755, puis remplacer la cible par renommage ou, à défaut, par copie.
6. Relancez `dosya --version` depuis un nouveau shell, puis vérifiez `whoami --json` en lecture seule avant de réactiver les tâches planifiées.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vue d’ensemble du CLI dosya avec références d’installation et de commandes pour sa mise à jour." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue d’ensemble du CLI fournit les références d’installation et de commandes utilisées par « Mettre à jour le CLI dosya ». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le binaire compilé pris en charge n’est remplacé qu’après vérification du manifeste et du SHA-256. Un nouveau lancement indique la version approuvée et permet l’authentification pour un contrôle en lecture seule.

## Dépannage

**La mise à niveau refuse l’environnement d’exécution.** Installez un binaire compilé publié pour le système et l’architecture pris en charge.

**La somme de contrôle diffère.** Réessayez depuis l’origine fiable. Ne contournez jamais la vérification.

**L’ancienne version s’exécute encore.** Examinez l’ordre de recherche des commandes et les processus persistants. Remplacer le fichier ne change pas un processus déjà lancé.

## Guides connexes

- [Installer le CLI](/developers/cli-install)
- [Transférer avec le CLI](/developers/cli-transfer)
