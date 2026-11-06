---
{
  "articleId": "hc-cloud-import-compare-counts",
  "locale": "fr",
  "revision": 1,
  "title": "Comparer les nombres d’éléments d’une importation cloud",
  "summary": "Vérifiez le bilan d’une importation cloud : total découvert, fichiers terminés, en échec et ignorés. Contrôlez ensuite les fichiers livrés à la racine de l’espace de travail.",
  "category": "integrations",
  "articleSlug": "cloud-import-compare-counts",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts et apps/api/src/lib/cloud-import/discover.ts. Aucune importation lancée en production.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "comparer les nombres d’éléments d’une importation cloud",
    "totaux de migration du stockage cloud",
    "fichiers en échec d’importation",
    "éléments cloud ignorés"
  ],
  "sourceRevision": 5,
  "sourceHash": "0cadde83dad13cb24ba73bd2482a08cafbabcd7ed08357ea7bbc2327bc6a3cd8"
}
---
Le nombre à côté de **Sélection** compte les racines cochées dans le sélecteur du fournisseur, pas les fichiers qui arriveront. Un dossier coché peut contenir de nombreux descendants. dosya découvre d’abord cette sous-arborescence, puis établit le total de fichiers utilisé pour le transfert.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp" alt="Processus de rapprochement d’importation cloud distinguant les racines sélectionnées, les fichiers découverts, terminés et en échec, et les éléments non pris en charge ignorés." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Rapprochez les totaux après la découverte. Gardez les éléments non pris en charge ignorés séparés du total de fichiers pris en charge. <a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Comprendre chaque nombre

- **Sélection : N** compte les fichiers et dossiers cochés soumis depuis Google Drive, OneDrive ou Dropbox. Un dossier sélectionné est une seule racine, même avec des milliers de fichiers. La requête accepte au plus **500** racines sélectionnées.
- **Préparation de l’importation · Fichiers trouvés : N** est un compteur de découverte croissant. La barre reste volontairement indéterminée, car le dénominateur final est inconnu.
- **Fichiers en cours d’importation : C sur T** indique la fin de la découverte. `T` inclut les fichiers pris en charge sélectionnés directement ou découverts dans les dossiers sélectionnés.
- **Terminés** compte les fichiers livrés. **En erreur** compte les fichiers pris en charge non livrés. Un échec de transfert ordinaire devient définitif à la troisième tentative échouée ; un refus de politique ou une destination de sauvegarde verrouillée peut provoquer un échec immédiat.
- **Éléments ignorés** est un décompte séparé des objets du fournisseur non pris en charge découverts pendant le parcours. Ils ne sont pas inclus dans `T`.

Pour les fichiers pris en charge, **terminés + échoués = total**. N’ajoutez pas les éléments ignorés à `total`. Le nombre de racines sélectionnées dans le sélecteur n’a pas à correspondre à l’une de ces valeurs.

## Étapes

1. Avant de choisir **Importer**, relevez **Sélection : N · Importation dans racine de l’espace** en bas et notez quelles entrées cochées sont des dossiers.
2. Après **Importation lancée**, observez la carte active. Pendant **Préparation de l’importation**, attendez la découverte au lieu de comparer la valeur changeante au nombre de dossiers du fournisseur.
3. Quand la carte affiche **Fichiers en cours d’importation : C sur T**, relevez `T`. La page actualise les tâches actives toutes les **5 secondes**.
4. Gardez l’application ouverte jusqu’à la notification finale. **Importation terminée** donne le nombre d’éléments terminés et ajoute ceux des éléments ignorés et en échec s’ils sont non nuls.
5. Avec `T` relevé, vérifiez que `completed + failed` est égal à `T`. Notez `skipped` sur une ligne distincte.
6. Ouvrez **Fichiers** à la racine de l’espace de travail actif. Comptez des fichiers livrés représentatifs dans chaque dossier racine importé et comparez les noms et les chemins à ceux du compte du fournisseur.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Vue Files de dosya après une importation Google Drive, pour comparer les éléments livrés aux totaux d’importation cloud relevés." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez dans l’arborescence de destination que la notification de fin correspond aux fichiers réellement livrés, surtout si des échecs ou éléments ignorés ont été signalés. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Si les nombres semblent incohérents

Les tâches terminées disparaissent de la carte active. L’interface web n’a pas de panneau persistant pour consulter les totaux passés : relevez le total en cours et la notification finale pendant l’opération. Si vous manquez la notification, inspectez la destination sans inventer un total à partir de **Sélection : N**.

Les documents natifs peuvent afficher **sera importé au format .pdf**, `.xlsx`, `.docx` ou `.pptx`. Comptez le fichier dosya exporté, sans compter aussi le document source. Un conflit de nom à destination n’écrase pas le fichier en silence : cet élément finit dans le compteur **En erreur**. Les entrées marquées **Importation impossible** ne sont pas cochables directement ; les descendants non pris en charge découverts dans un dossier sélectionné sont comptés comme **éléments ignorés**.

Annuler arrête le travail restant sans retirer les fichiers déjà terminés. Une tâche en échec peut aussi laisser les éléments précédemment livrés à destination. Vérifiez l’arborescence cloud avant de réessayer : une nouvelle importation crée une nouvelle tâche, pas une reprise atomique de l’ancien résultat.

## Résultat attendu

Le total relevé pour les fichiers pris en charge égale le nombre de fichiers terminés plus celui des fichiers en échec. Les éléments ignorés sont documentés séparément et l’arborescence livrée contient les fichiers comptés comme terminés. Chaque écart est relié à un élément identifié, échoué, ignoré, exporté ou déjà livré, et non au nombre initial de racines sélectionnées.

## Guides associés

- [Suivre la progression d’une importation](/integrations/import-progress)
- [Vérifier la structure des dossiers](/integrations/cloud-import-verify-folders)
