---
{
  "articleId": "hc-cli-separate-profiles",
  "locale": "fr",
  "revision": 1,
  "title": "Séparer les profils CLI dosya",
  "summary": "Isolez les identifiants du CLI dosya avec des racines XDG distinctes ou des clés d’environnement, puis vérifiez le compte et l’espace de travail cible avant chaque tâche.",
  "category": "developers",
  "articleSlug": "cli-separate-profiles",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen local le 2026-10-15 de apps/cli/src/config.ts, apps/cli/src/parse-args.ts, apps/cli/src/commands/config-cmd.ts et apps/cli/src/commands/whoami.ts. Aucun profil de production modifié.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "séparer les profils CLI",
    "détails d’automatisation du CLI dosya",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6ce28624c74eac3d3d1af501de7c3c582de5e02ecc82644d745569ca5d6dcd61"
}
---
Le CLI n’a ni registre de profils nommés ni option `--profile`. Isolez les identités dans des dossiers `XDG_CONFIG_HOME` distincts ou injectez des valeurs `DOSYA_API_KEY` différentes dans chaque processus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" alt="Processus en quatre panneaux : racines XDG privées, connexion sans option de profil non prise en charge, vérification de whoami et choix explicite d’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre la création de racines XDG privées, la connexion sans option de profil non prise en charge, la vérification de whoami et le choix explicite d’un espace de travail. <a class="workflow-map-full" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Le fichier XDG habituel est `$XDG_CONFIG_HOME/dosya/config.json`. Sans configuration XDG, le repli est `~/.dosya/config.json`.
- La clé de `--key` en ligne de commande prime sur `DOSYA_API_KEY`, puis sur la configuration. L’URL de base définie dans l’environnement prime sur la valeur enregistrée et la valeur par défaut intégrée.
- Le CLI crée son dossier de configuration en mode 0700 et son fichier en 0600. Des droits existants trop larges déclenchent un avertissement.

## Étapes

1. Créez une racine de configuration privée par identité, par exemple `~/.config/dosya-work` et `~/.config/dosya-personal`, et réservez l’accès à chaque dossier parent au propriétaire du compte.
2. Définissez `XDG_CONFIG_HOME` pour l’identité voulue, puis enregistrez sa clé via l’entrée standard, sans argument littéral. N’inventez jamais `--profile` : l’analyse des arguments ne le prend pas en charge.
3. Exécutez `XDG_CONFIG_HOME=… dosya whoami --json` et vérifiez l’identifiant de compte attendu avant toute modification.
4. Indiquez explicitement l’espace de travail voulu aux commandes qui l’acceptent, ou vérifiez l’espace actuel renvoyé par la lecture appropriée. Isoler la configuration ne choisit pas d’espace pour vous.
5. Pour les tâches éphémères, préférez `DOSYA_API_KEY` du coffre de secrets de l’ordonnanceur et une racine XDG vide isolée. `--key` reste prioritaire sur les deux.
6. Consignez le nom non secret du profil, sa racine de configuration, l’ID de compte vérifié et l’ID d’espace de travail. Refusez l’exécution si une valeur diffère de la définition de la tâche.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Présentation du CLI dosya : installation et commandes pour des profils CLI séparés." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La présentation du CLI fournit les références d’installation et de commandes utilisées pour séparer les profils CLI dosya. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque processus sélectionne la clé voulue depuis une racine de configuration privée ou l’environnement, vérifie son compte et n’agit que dans l’espace de travail contrôlé explicitement. Aucune option de profil non prise en charge n’est nécessaire.

## Dépannage

**Le mauvais compte apparaît.** Cherchez un `--key` ou `DOSYA_API_KEY` prioritaire avant de modifier le fichier de configuration.

**Le CLI signale des droits incorrects.** Rétablissez 0700 sur le dossier et 0600 sur `config.json`, puis vérifiez le propriétaire.

**Deux tâches interfèrent encore.** Donnez-leur des valeurs `XDG_CONFIG_HOME` distinctes et évitez d’exporter une clé partagée dans le shell parent.

## Guides associés

- [Authentifier le CLI dosya](/developers/cli-authenticate)
- [Utiliser la sortie JSON du CLI](/developers/cli-json-output)
