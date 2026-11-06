---
{
  "articleId": "hc-rclone-verify-exit-status",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le code de sortie d’une automatisation rclone",
  "summary": "Relevez aussitôt le code de sortie de rclone, conservez ses dernières erreurs et comparez les octets à destination avant que l’automatisation enregistre une réussite.",
  "category": "integrations",
  "articleSlug": "rclone-verify-exit-status",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts et apps/api/src/lib/webdav/methods/put.ts. La gestion du code de sortie a été documentée sans transfert de production.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "vérifier le code de sortie rclone",
    "détails de l’automatisation rclone",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e762cef8cc557fe63084afede6f878882108761d5fe2c829e4b9833f052818a"
}
---
Relevez le code de sortie de rclone dès la fin de la commande, avant qu’une autre commande ne l’écrase. Le code `0` signifie qu’aucune erreur ne subsiste pour cette exécution. Il peut aussi indiquer qu’il n’y avait rien à transférer. Il ne prouve pas que le contenu est identique.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : copier avec un journal, relever aussitôt le code de sortie, comparer les octets séparément et exiger deux codes de réussite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : copier avec un journal, relever aussitôt le code de sortie, comparer les octets séparément et exiger deux codes de réussite. <a class="workflow-map-full" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Lancez la copie planifiée ou manuelle avec un journal durable et des statistiques, en indiquant explicitement la source et la destination.
2. Dans un shell POSIX, affectez `status=$?` dès la ligne suivante. Dans PowerShell, affectez `$status = $LASTEXITCODE` avant tout autre listage ou toute vérification.
3. Conservez le bilan final du transfert et chaque erreur précédente. L’échec d’un transfert de plusieurs fichiers peut laisser les premiers fichiers stockés avec succès.
4. Si `status` est non nul, marquez la tâche en échec et inspectez la destination avant de réessayer. N’effacez pas le journal et ne relancez pas automatiquement tout le lot.
5. Si le code de copie est nul, lancez une comparaison distincte en lecture seule, comme `rclone check SOURCE DESTINATION --download`. Relevez séparément son code de sortie.
6. Ne signalez une réussite que si les deux codes sont nuls et si les octets représentatifs à destination correspondent. Conservez l’heure d’exécution, les chemins, la version de rclone et les nombres d’éléments avec le reçu.

Avec WebDAV dosya, un PUT réussi sous le même nom crée une version de fichier. Une erreur ultérieure ne l’annule pas. De même, un `copy` laisse en place les fichiers présents uniquement à destination. Leur présence ne prouve pas que cette exécution a traité la source.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Référence pour vérifier le code de sortie d’une automatisation rclone : présentation de rclone dans dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour vérifier le code de sortie d’une automatisation rclone : présentation de rclone dans dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’automatisation n’enregistre une réussite qu’après la fin sans erreur du transfert et de la comparaison indépendante, avec des journaux identifiant précisément l’exécution. Tout code non nul bloque les actions en aval conditionnées à la réussite ; les preuves sont conservées.

Une chaîne de commandes peut masquer le code de rclone derrière celui d’un autre processus s’il n’est pas relevé correctement. Testez le script d’encapsulation avec une source volontairement absente avant de vous fier aux alertes, puis retirez ce chemin de test.

## Guides associés

- [Utiliser rclone avec dosya](/integrations/rclone)
- [Simuler une synchronisation rclone](/integrations/rclone-sync-dry-run)
