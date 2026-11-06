---
{
  "articleId": "hc-rclone-schedule-copy-job",
  "locale": "fr",
  "revision": 1,
  "title": "Planifier une tâche de copie rclone",
  "summary": "Planifiez une copie rclone testée avec des chemins absolus, une configuration protégée, des journaux durables et un code de sortie consigné. Vérifiez la première exécution sans surveillance.",
  "category": "integrations",
  "articleSlug": "rclone-schedule-copy-job",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-copy-vs-sync.md, apps/web/src/pages/integrations/webdav.tsx et apps/api/src/lib/webdav/auth.ts. La planification d’une tâche de copie rclone n’a pas été testée en production. Cette révision attend sa publication.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "planifier une copie rclone",
    "détails de l’automatisation rclone",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9bd706ffd82233559a7a83025a12972acf31a1a8ab71dc6b5aabc5c5c31ae3f3"
}
---
Ne planifiez qu’une commande `rclone copy` déjà vérifiée. `copy` préserve les chemins présents uniquement à destination, mais peut remplacer un fichier dosya de même nom par une nouvelle version. Isolez la destination et gardez les journaux.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : vérifier une copie manuelle, utiliser des chemins absolus protégés, planifier sans chevauchement et contrôler la première exécution." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : vérifier une copie manuelle, utiliser des chemins absolus protégés, planifier sans chevauchement et contrôler la première exécution. <a class="workflow-map-full" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Lancez manuellement la commande exacte avec `--dry-run`, puis sans cette option sur un fichier sans risque. Vérifiez la destination avant d’ajouter un planificateur.
2. Repérez les chemins absolus de l’exécutable rclone, de la source, du fichier de configuration et du dossier des journaux. Le planificateur peut avoir un PATH, un dossier personnel et un répertoire de travail différents de ceux du terminal.
3. Placez la commande testée dans un script protégé avec les chemins absolus de rclone, de la source, de la connexion rclone, de la configuration et du journal.
4. Empêchez le chevauchement avec l’exécution précédente grâce au verrou ou au mécanisme d’instance unique de la plateforme. Gardez la clé API dans la configuration restreinte, pas dans la crontab ni l’historique des commandes.
5. Ajoutez l’entrée cron POSIX ou l’action du Planificateur de tâches Windows sous le compte de service voulu, avec le chemin absolu du script et un répertoire de travail choisi.
6. Déclenchez la tâche une fois maintenant. Relevez son code de sortie, lisez le nouveau journal, listez la destination dosya et comparez un échantillon téléchargé avant d’attendre l’intervalle habituel.

Un script POSIX peut exécuter `/usr/local/bin/rclone copy /srv/export dosya-webdav:All/nightly --config /etc/rclone/dosya.conf --log-file /var/log/rclone/nightly.log --log-level INFO`.

Une clé limitée à un dossier ou un espace de travail réduit la portée du planificateur sans dépasser les droits du membre. Sa révocation arrête les exécutions futures, sans supprimer les fichiers déjà copiés. Remplacer un fichier de même nom ajoute une version à l’historique et consomme du stockage.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Référence pour planifier une copie rclone : présentation de rclone dans dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour planifier une copie rclone : présentation de rclone dans dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La première exécution sans surveillance utilise la configuration et les chemins voulus, produit un journal durable et un résultat vérifié à destination, et consigne un échec si le transfert ou sa commande de vérification échoue.

`Unknown remote`, `config file not found` et les erreurs de source locale révèlent souvent un environnement différent pour le compte de service. Corrigez cet environnement sans copier le secret dans un emplacement lisible par tous.

## Guides associés

- [Utiliser rclone avec dosya](/integrations/rclone)
- [Simuler une synchronisation rclone](/integrations/rclone-sync-dry-run)
