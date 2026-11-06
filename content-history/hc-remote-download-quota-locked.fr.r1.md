---
{
  "articleId": "hc-remote-download-quota-locked",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargement distant : corrigez le quota dépassé ou la destination verrouillée",
  "summary": "Résolvez les refus de quota de stockage ou de destination en sauvegarde verrouillée. Tenez compte du contrôle final de quota, puis réessayez sans risque dans un dossier ouvert en écriture.",
  "category": "integrations",
  "articleSlug": "remote-download-quota-locked",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revue locale le 2026-10-14 du guide « Résolvez un quota dépassé ou une destination verrouillée en téléchargement distant » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/durable-object.ts`, `apps/api/src/lib/ingest/register.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "téléchargement à distance quota verrouillage",
    "détails des erreurs de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c65cbcfde3b99dffc9e34324e1bb05e0fd7fe909b86be0e549c1575270e2165c"
}
---
Un téléchargement à distance vérifie le stockage au départ, puis au passage à **Finalizing**, et effectue une réservation atomique lors de l’enregistrement du fichier. Si d’autres opérations consomment de la capacité pendant le transfert, **Stockage insuffisant** peut donc apparaître à la fin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" alt="Processus de téléchargement en quatre étapes : comparez l’espace libre à destination à la taille de la tâche, en prévoyant les importations simultanées. Choisissez une destination hors d’une sauvegarde encore verrouillée, qui refuse l’enregistrement. Corrigez le problème de capacité ou de verrou, puis créez une tâche : celles en erreur ne reprennent pas. Attendez la fin de Finalizing, exigez Done et vérifiez la taille complète stockée en octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus résout les erreurs de quota de stockage ou de destination verrouillée lors d’un téléchargement à distance. Comparez l’espace libre à la taille de la tâche, en prévoyant les importations simultanées. Choisissez une destination hors d’une sauvegarde encore verrouillée : ses dossiers refusent l’enregistrement. Après correction de la capacité ou du verrou, créez une tâche, car celles en erreur ne reprennent pas. Attendez la fin de Finalizing, exigez Terminé et vérifiez la taille complète stockée en octets. <a class="workflow-map-full" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

Un autre contrôle final protège les arborescences de sauvegarde WordPress. Si le dossier choisi est sous un verrou de sauvegarde actif, la ligne indique **La destination est une sauvegarde verrouillée**. Aucun fichier n’y est enregistré.

## Avant de commencer

Notez l’espace de travail et le dossier de destination, la taille source et le libellé d’erreur exact. Les limites du forfait du propriétaire et de l’espace, les règles de taille et d’extension des fichiers ou les droits d’importation peuvent bloquer la requête. Le tableau de téléchargement regroupe les refus de capacité de stockage sous **Stockage insuffisant**.

## Étapes

1. Ouvrez la vue de stockage de l’espace de travail destinataire. Comparez la capacité libre au total d’octets de la tâche en erreur, en gardant de la place pour les autres importations actives.
2. Supprimez les données inutiles ou augmentez la capacité concernée. Actualisez jusqu’à voir le nouvel espace libre.
3. Si la ligne indique **La destination est une sauvegarde verrouillée**, choisissez un dossier hors de cette sauvegarde ou attendez la fin du verrou. Les essais répétés vers le même dossier verrouillé seront encore refusés.
4. Revenez à **Intégrations → Téléchargement à distance**, puis resélectionnez l’espace de travail actif et le dossier dont vous avez vérifié le droit d’écriture.
5. Envoyez l’URL directe comme nouvelle tâche. Une tâche en erreur ne peut ni reprendre ni changer de destination. Son X ne fait que la retirer de la liste.
6. Attendez la fin de **Finalizing**, exigez **Terminé**, puis vérifiez la taille complète en octets du fichier dans le dossier choisi avant de masquer l’échec.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Page Remote Downloads de dosya : résoudre un problème de quota dépassé ou de destination verrouillée pour le téléchargement à distance." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour résoudre un problème de quota de stockage dépassé ou de destination verrouillée lors d’un téléchargement à distance. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La nouvelle tâche passe le contrôle initial, celui de fin de transfert et la réservation atomique finale. Le fichier est enregistré une fois dans une destination non verrouillée. La tâche en erreur ne reste que dans l’historique et peut en être retirée.

Si la capacité semble suffisante, vérifiez les règles de taille et d’extension des fichiers de l’espace de travail et les droits d’importation liés à votre appartenance actuelle. La notification API initiale conserve le détail du quota, même si la ligne de tâche terminée emploie le libellé de stockage plus court.

## Guides associés

- [Résolvez les problèmes de téléchargement à distance](/integrations/remote-download-errors)
- [Lancez un téléchargement à distance](/integrations/remote-download-start)
