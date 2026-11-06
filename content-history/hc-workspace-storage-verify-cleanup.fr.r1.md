---
{
  "articleId": "hc-workspace-storage-verify-cleanup",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le stockage après nettoyage",
  "summary": "Confirmez que la suppression définitive a libéré du stockage de l’espace de travail. Distinguez corbeille et purge, puis rapprochez les octets une fois versions et activité concurrente stabilisées.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-verify-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 à partir de apps/api/src/lib/files/purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/files/prune-versions.ts, apps/web/src/pages/dashboard.tsx et apps/api/src/lib/upload/measured-quota.ts. Aucun fichier de production supprimé.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "vérifier le stockage d’espace de travail après nettoyage",
    "contrôles du stockage d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "b517d8b947873c2755977a7a7b4c9e612a502cf18f0a749426800ac81a224986"
}
---
Mettre un fichier dans la corbeille ne réduit pas `storage_used_bytes`. La capacité n’est libérée qu’après purge définitive de l’objet stocké et des versions comptabilisées. Cette opération est irréversible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" alt="Nettoyage en quatre étapes : usage initial, stockage inchangé après mise à la corbeille, suppression définitive irréversible et rapprochement des octets après actualisation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notez la valeur initiale, ne purgez que les entrées vérifiées de la corbeille, puis rapprochez les totaux actualisés des octets purgés et des changements concurrents. <a class="workflow-map-full" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ne sélectionnez que des éléments jetables. Notez la taille des fichiers et de leurs versions avant d’agir.
- Suspendez les importations, copies, importations distantes et créations de versions pendant la mesure, ou tenez-en compte.
- Après suppression définitive, fichier, versions, contexte de partage, commentaires et historique associé ne sont pas récupérables.

## Étapes

1. Ouvrez la vue de stockage de l’espace de travail de destination et notez les octets utilisés avant nettoyage.
2. Mettez l’élément choisi dans la corbeille. Vérifiez que l’usage ne diminue pas encore.
3. Réexaminez la sélection de la corbeille, y compris les dossiers et chaque fichier ou version stockée qu’ils contiennent.
4. Choisissez la suppression définitive ou le vidage de la corbeille et confirmez l’avertissement d’irréversibilité.
5. Attendez la fin de la purge et de la mise à jour du compteur de stockage, puis actualisez les vues de l’espace et du compte.
6. Soustrayez la nouvelle valeur de la valeur initiale. Rapprochez le résultat des octets purgés et des changements de stockage concurrents.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Illustration de la vérification du stockage après nettoyage : détail dosya de la capacité utilisée et disponible dans l’espace de travail." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Illustration de la vérification du stockage après nettoyage : détail dosya de la capacité utilisée et disponible dans l’espace de travail. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Ce qui libère de la capacité

La corbeille garde le contenu récupérable, donc comptabilisé. La purge retire les objets stockés, entrées de fichiers et versions concernées, puis réduit le compteur de l’espace de travail sans passer sous zéro. La suppression des versions selon leur durée de conservation peut aussi libérer des octets séparément.

Un total affiché peut être arrondi. Les indications de quota préalables en cache peuvent dater d’environ 60 secondes. Pour comparer précisément, utilisez des tailles exactes et une période de test sans activité.

## Résultat attendu

Le compteur utilisé ne change pas après mise à la corbeille. Il ne baisse qu’après purge définitive. Les versions supprimées et les écritures concurrentes éventuelles expliquent la différence mesurée.

## Dépannage

**L’usage n’a pas changé.** Vérifiez la suppression définitive de l’élément, et non sa seule mise à la corbeille. Actualisez après le délai du cache de quota.

**La baisse est inférieure à la taille visible du fichier.** Vérifiez les versions ou contenus de dossiers restants et les nouvelles importations éventuelles.

**La baisse dépasse les prévisions.** Des versions ont pu être supprimées ou un autre administrateur a pu nettoyer en parallèle. Consultez les horodatages d’activité et les entrées exactes des éléments.

## Guides connexes

- [Examiner le stockage attribué](/workspaces/storage-allocation)
- [Comprendre le stockage utilisé](/uploading/storage-usage)
