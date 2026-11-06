---
{
  "articleId": "hc-desktop-sync-local-disk-space",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir la synchronisation de bureau lorsque l’espace disque est insuffisant",
  "summary": "Débloquez un téléchargement faute d’espace disque : libérez l’espace nécessaire au fichier et à la marge de 256 Mio de dosya, relancez le transfert, puis vérifiez le fichier local.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-disk-space",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de la source effectuée le 15/10/2026 avec apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/remote-client.ts et apps/desktop/src/renderer/pages/SyncPage.tsx ; la récupération liée à l’espace insuffisant n’a pas été répétée en production.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "espace disque local de la synchronisation de bureau",
    "détails de l’échec de la synchronisation de bureau",
    "aide dosya",
    "stockage cloud de bureau"
  ],
  "sourceRevision": 6,
  "sourceHash": "9bc1c8383f32bd0a156f5e470c9a16706a07f423cfe93f73e3704df6b0caab28"
}
---
dosya vérifie l’espace libre avant le téléchargement. Le volume de destination doit disposer d’assez d’espace pour le téléchargement et une marge de sécurité de 256 Mio. Pour un lot, l’espace doit suffire à tous les téléchargements avant leur démarrage.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes pour récupérer de l’espace : relever le besoin, mettre la paire en pause, supprimer ou déplacer des données vers un autre volume, puis vérifier le fichier téléchargé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le besoin affiché inclut déjà la marge de 256 Mio de dosya ; supprimez des données du volume de destination ou déplacez-les vers un autre volume avant de vérifier le téléchargement. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Trouvez la paire ou le fichier concerné dans **Synchronisation**. Message préalable exact : **Espace disque insuffisant : {freeMB} Mo libres, environ {needMB} Mo requis. Libérez de l’espace pour continuer.** Cette protection concerne les téléchargements ; une action limitée à l’importation n’a pas besoin de copie locale de destination.

dosya écrit les données de reprise dans un fichier temporaire dont le nom se termine par `.dosya-sync-tmp`, avec un fichier `.meta`, dans le dossier du fichier final, puis le renomme à la fin du téléchargement. Au démarrage de la paire de synchronisation, dosya supprime les fichiers temporaires abandonnés. Le fichier final et les données temporaires nécessitent de l’espace sur le même volume de destination.

## Étapes

1. Relevez le chemin de synchronisation, la taille du téléchargement, l’espace libre et l’espace requis indiqués par l’erreur de l’application de bureau.
2. Mettez la paire en pause afin que les changements du cloud n’ajoutent pas de téléchargements pendant la libération d’espace.
3. Supprimez les données inutiles du volume de destination ou déplacez-les vers un autre volume, en laissant au moins l’espace requis, marge de 256 Mio de dosya incluse.
4. Si ce volume ne peut être étendu, choisissez **Retirer** pour la paire, puis ajoutez un dossier cloud plus petit ou renforcez les exclusions ; l’option Remove ne supprime aucun fichier local ni cloud.
5. Reprenez la synchronisation de la paire et sélectionnez **Réessayer** pour relancer tous les transferts en erreur, ou utilisez **Synchroniser maintenant** si aucune liste de transferts en erreur n’est conservée.
6. Vérifiez que le fichier à son emplacement local final s’ouvre, a la même taille que le fichier cloud et n’existe plus uniquement sous forme de données temporaires.

Sur certains systèmes de fichiers réseau, le système d’exploitation ne peut pas indiquer l’espace libre. dosya ignore alors la vérification préalable, et l’écriture peut échouer plus tard avec le message du système de fichiers.

## Résultat attendu

Le téléchargement se termine lorsque l’espace disponible sur le volume de destination est suffisant. Le fichier temporaire devient le fichier final, qui s’ouvre normalement, et le problème d’espace insuffisant disparaît.

Si l’espace vient à manquer pendant un lot, mettez la paire en pause et libérez davantage que le minimum requis. Effacer l’erreur à répétition sans réserver suffisamment d’espace peut laisser les téléchargements restants bloqués.

## Guides associés

- [Problèmes de synchronisation](/desktop/sync-issues)
- [Conflits](/desktop/sync-conflicts)
