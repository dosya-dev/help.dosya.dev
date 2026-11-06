---
{
  "articleId": "hc-selection-contiguous-file-group",
  "locale": "fr",
  "revision": 1,
  "title": "Sélectionner un groupe de fichiers contigus",
  "summary": "Sélectionnez des fichiers contigus sans raccourci de plage Shift, avec les cases ou Tout sélectionner puis des retraits. Vérifiez chaque élément inclus.",
  "category": "files",
  "articleSlug": "selection-contiguous-file-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source vérifié localement le 2026-10-14 dans apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. Le fonctionnement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "sélection de fichiers contigus",
    "opérations de sélection de plusieurs fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a9d3e82df7db05878580d0d0b742ab1cc46a38397a89b9323a3bbd6dda767032"
}
---
La liste web Fichiers de dosya ne gère pas la sélection de plage par Shift-clic. Cochez les lignes pour former un ensemble contigu, ou utilisez **Tout sélectionner** puis retirez toutes les lignes hors de l’ensemble voulu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" alt="Processus de sélection contiguë : ordonner les fichiers, utiliser Tout sélectionner si utile, vérifier les deux limites, puis agir quand nombre et surlignages concordent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordonnez les fichiers contigus voulus, utilisez Tout sélectionner seulement si cela aide, vérifiez les deux limites et lancez l’action quand le nombre et les surlignages concordent. <a class="workflow-map-full" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les cases apparaissent au survol et restent visibles dès qu’une sélection existe. Ctrl-clic sous Windows/Linux ou Command-clic sous macOS inverse la sélection d’une ligne. Shift-clic ne sélectionne aucune plage. Les fichiers en verrouillage complet sont exclus avant déverrouillage.

## Étapes

1. Triez les fichiers pour que ceux voulus soient adjacents. Notez le premier et le dernier nom.
2. Cochez la première ligne puis chacune des suivantes, jusqu’à la dernière limite, pour former la sélection contiguë.
3. Si la majorité de la page doit être sélectionnée, utilisez plutôt **Tout sélectionner** puis décochez chaque fichier ou dossier hors de l’ensemble voulu.
4. Comparez le nombre `Sélection : _N_` aux lignes prévues, dossiers sélectionnés compris.
5. Examinez les deux lignes aux limites et cherchez tout élément surligné au-delà de l’une ou l’autre.
6. Ne choisissez l’action groupée que si nombre et surlignages concordent. Sinon, utilisez **Effacer** pour recommencer.

**Tout sélectionner** couvre les éléments chargés dans la vue et exclut les fichiers verrouillés non déverrouillés. Des dossiers peuvent être inclus. Le partage groupé accepte un dossier ou un ensemble de fichiers, pas une sélection mixte, même visuellement contiguë.

## Résultat attendu

Chaque ligne voulue entre la première et la dernière limite est sélectionnée une fois. Aucune ligne extérieure n’est surlignée et le nombre d’éléments du lot correspond à l’ensemble vérifié, sans dépendre d’un geste Shift non pris en charge.

## Guides associés

- [Sélectionner plusieurs fichiers](/files/select-multiple-files)
- [Effacer une sélection de fichiers](/files/clear-file-selection)
