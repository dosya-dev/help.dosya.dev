---
{
  "articleId": "hc-cloud-import-progress",
  "locale": "fr",
  "revision": 1,
  "title": "Suivez et vérifiez une importation cloud",
  "summary": "Interprétez la découverte, les octets, la vitesse, le temps restant et les notifications finales. Vérifiez la destination : les cartes actives ne deviennent pas un historique.",
  "category": "integrations",
  "articleSlug": "import-progress",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/components/layout/cloud-import-indicator.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/lib/import-rate.ts. Le comportement en production du guide « Suivez et vérifiez une importation cloud » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-destination",
    "hc-cloud-import-troubleshoot",
    "hc-review-duplicates",
    "hc-storage-usage"
  ],
  "keywords": [
    "progression d’importation",
    "tâche d’importation cloud",
    "vérification d’importation",
    "élément d’importation en échec",
    "importation terminée",
    "doublon d’importation",
    "transfert de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "9901adc85651c515f0435588a2c25fd6707fd135788b9402958f188abd04b85d"
}
---
dosya interroge les tâches d’importation cloud toutes les 5 secondes tant qu’au moins une est active. La page Fichiers affiche tous les fournisseurs actifs. Chaque page fournisseur filtre sa carte sur ce fournisseur, tandis que l’anneau latéral suit les importations d’une page à l’autre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-progress-workflow-map-2026-10-14.webp" alt="Processus en quatre étapes : repérer la carte par fournisseur et adresse e-mail source, lire la préparation de l’importation et les fichiers trouvés pendant la découverte, suivre les nombres de fichiers, les octets, la vitesse et le temps restant pendant le transfert, puis noter tous les nombres d’échecs et d’éléments ignorés dans la notification finale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Repérer la carte par fournisseur et adresse e-mail du compte source » et se termine par « Lire la notification finale et conserver tous les nombres d’échecs et d’éléments ignorés ». <a class="workflow-map-full" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Repérez la carte par son fournisseur et la source **· depuis account@example.com** avant d’interpréter ses nombres.
2. Pendant la découverte, lisez **Préparation de l’importation · Fichiers trouvés : N** et la barre indéterminée. Les totaux et les pourcentages ne sont pas définitifs.
3. Pendant le transfert, suivez **Fichiers en cours d’importation : X sur Y** et les octets. La vitesse et le temps restant estimé exigent deux mesures valides et disparaissent en cas de blocage.
4. Gardez dosya ouvert pour les relevés toutes les 5 secondes. La barre latérale Intégrations combine les pourcentages des tâches actives dont la taille est connue.
5. Lisez la notification finale : **Importation terminée** donne les nombres d’éléments terminés, ignorés et en échec. **Importation impossible** indique l’erreur de tâche. La notification d’annulation nomme le compte concerné.
6. Ouvrez aussitôt la racine de l’espace de travail et vérifiez des dossiers et fichiers représentatifs : la carte active disparaît à l’état final.

L’interface web publiée n’a ni écran d’historique persistant des importations ni liste des problèmes par élément exposée par l’API. Les octets de découverte sont ceux trouvés jusque-là, pas un dénominateur final. La fin invalide les caches Fichiers et Photos, mais comparez encore source et destination avant de supprimer les données du fournisseur.

## Résultat attendu

Vous distinguez découverte et transfert, ne prenez pas un nombre relevé au début pour définitif et gardez assez longtemps les nombres de la notification finale pour les noter. Les échantillons à destination s’ouvrent et correspondent à l’arborescence source.

## Guides associés

- [Choisissez une destination d’importation](/integrations/import-destination)
- [Dépannez les importations cloud](/troubleshooting/cloud-imports)
- [Vérifiez les doublons exacts](/files/review-duplicates)
- [Comprenez l’utilisation du stockage](/uploading/storage-usage)