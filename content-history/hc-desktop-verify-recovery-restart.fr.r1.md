---
{
  "articleId": "hc-desktop-verify-recovery-restart",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier la récupération de l’application de bureau après un redémarrage",
  "summary": "Après avoir redémarré dosya, laissez sa file d’attente persistante reprendre, consultez Activité et Problèmes, puis vérifiez un résultat cloud ou consignez l’erreur répétée.",
  "category": "desktop",
  "articleSlug": "desktop-verify-recovery-restart",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du code effectuée le 15/10/2026 sur les sources apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/index-db.ts, apps/desktop/src/main/sync/ops-queue.test.ts, apps/desktop/src/main/sync/restart-policy.ts, apps/desktop/src/main/sync/remote-client.ts et apps/desktop/src/renderer/pages/SyncPage.tsx ; la récupération en production n’a pas été forcée.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "vérifier la récupération de l’application de bureau après un redémarrage",
    "diagnostics et détails de récupération de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a0665dc1efd8a833f600c23956b87577d2c26d8e94d1866205992db35feb377"
}
---
dosya stocke les opérations de synchronisation inachevées dans SQLite. Après redémarrage, les opérations en cours repassent en attente et peuvent reprendre ; attendez que cette file soit traitée avant de réessayer manuellement un fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes : consignez le travail en attente, redémarrez dosya, laissez les opérations persistantes reprendre, puis vérifiez un résultat ou consignez l’erreur qui se répète." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez **Activité**, **Problèmes** et un reçu cloud concret pour distinguer une récupération réussie après redémarrage d’un échec stable et reproductible. <a class="workflow-map-full" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Consignez la paire concernée, le chemin, l’état, l’horodatage et l’erreur sans informations secrètes. Évitez de modifier le même fichier local pendant le redémarrage : une modification manuelle en double pourrait empêcher de voir si l’opération persistante a été récupérée.

## Étapes

1. Dans **Synchronisation**, relevez l’entrée actuelle d’**Activité** ainsi que toute ligne sous **N files not synced** avant de fermer dosya.
2. Redémarrez l’application une fois, rouvrez **Synchronisation** et recherchez **Resuming N operations...** avant toute autre action.
3. Laissez la file de synchronisation de bureau et les vérifications d’état multipart s’exécuter ; ne créez pas de doublon d’importation pour ce chemin.
4. S’il reste des lignes, lisez l’état de chaque **nouvelle tentative prévue** ou **aucune nouvelle tentative**, corrigez les causes, puis utilisez l’unique contrôle **Réessayer** de la paire pour réessayer toutes les erreurs listées.
5. Utilisez **Synchroniser maintenant** lorsque la paire nécessite une nouvelle analyse plutôt que la relance d’une seule erreur enregistrée.
6. Vérifiez le chemin cloud, la version et la taille du fichier, ou consignez l’erreur répétée identique avec son nouvel horodatage.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Référence pour « Récupération après redémarrage » : activité de synchronisation dosya vérifiée et états des transferts." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Vérifier la récupération de l’application de bureau après un redémarrage » : activité de synchronisation vérifiée et états des transferts de l’application de bureau dosya. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les opérations terminées sont conservées sept jours ; ce nettoyage ne supprime pas les tâches échouées ou en attente. Les importations multipart peuvent vérifier l’état distant et poursuivre l’envoi des parties manquantes au lieu de recommencer tout le fichier.

Si le moteur de rendu ne joint pas le moteur, il affiche **Impossible de lire l’état de synchronisation** et **Impossible de contacter le moteur de synchronisation depuis l’application. Redémarrez dosya.**, avec **Réessayer**. Le moteur redémarre aussitôt après son premier plantage, attend une seconde après un deuxième plantage dans les 60 secondes, puis se met en attente après un troisième ; 60 secondes sans incident réinitialisent la séquence.

## Résultat attendu

L’opération persistante se termine et le reçu cloud correspond au fichier attendu, ou la même erreur précise réapparaît avec suffisamment d’éléments pour établir un diagnostic. L’absence de problème en l’absence d’un résultat cloud correspondant ne prouve pas la réussite.

Si le moteur s’est mis en attente après des plantages répétés, redémarrez l’application et conservez les éléments recueillis pour un rapport de problème au lieu de cliquer sans cesse sur Réessayer.

## Guides associés

- [Dépanner la synchronisation sur ordinateur](/desktop/sync-issues)
- [Créer un rapport de problème sur ordinateur](/desktop/desktop-problem-report)
