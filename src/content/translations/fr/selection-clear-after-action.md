---
{
  "articleId": "hc-selection-clear-after-action",
  "locale": "fr",
  "revision": 1,
  "title": "Effacer une sélection après une action groupée",
  "summary": "Videz les sélections de fichiers et dossiers sur le web. Sachez quelles actions les effacent automatiquement et évitez de reporter d’anciens identifiants dans une nouvelle vue.",
  "category": "files",
  "articleSlug": "selection-clear-after-action",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source vérifié localement le 2026-10-14 dans apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/lib/bulk-run.ts. Le fonctionnement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "effacer la sélection après une action",
    "opérations de sélection de plusieurs fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1844f133d4710147599fe69077290f8e7c8befc278670c54433b7b756d0b6f61"
}
---
La page web Fichiers garde séparément les fichiers et dossiers sélectionnés. La barre groupée indique leur nombre total. Utilisez **Effacer** pour quitter le mode de sélection sans lancer d’autre action.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" alt="Processus d’effacement : lire le nombre total, utiliser Effacer, quitter l’ancien contexte et vérifier que la prochaine sélection sans risque commence à un." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Pour effacer la sélection, lisez le nombre total, utilisez Effacer, quittez l’ancien contexte et vérifiez que la prochaine sélection sans risque commence à un. <a class="workflow-map-full" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Déplacement, mise à la corbeille, suppression définitive, restauration et autres actions groupées réussies effacent la sélection une fois terminés. Changer de dossier ou de vue, de bibliothèque, de recherche ou d’espace de travail l’efface aussi. Annuler une boîte peut laisser les lignes sélectionnées pour vous permettre de revoir votre choix.

## Étapes

1. Lisez le nombre `Sélection : _N_` et examinez chaque fichier et dossier surligné avant d’agir.
2. Validez ou annulez la boîte de confirmation tant que le mode de sélection reste visible. Ne présumez pas qu’Annuler a changé les identifiants sélectionnés.
3. Utilisez **Effacer** à droite de la barre groupée pour vider les sélections de fichiers et de dossiers.
4. Vérifiez que la barre se replie et que chaque case de ligne ou surlignage de carte revient à l’état non sélectionné.
5. Pour repartir sans ambiguïté d’une nouvelle sélection, effacez la sélection actuelle avant de naviguer ou de rechercher.
6. Sélectionnez une ligne sans risque et vérifiez que le nombre repart de 1 avant l’action groupée suivante.

Une action groupée en cours peut être impossible à annuler même si sa sélection s’efface ensuite. Effacer l’interface n’annule pas les requêtes déjà envoyées. La suppression exige une confirmation et peut avoir changé des éléments avant l’état final. Utilisez **Restaurer** depuis Supprimé pour une mise à la corbeille réversible. La suppression définitive reste irréversible.

## Résultat attendu

Aucun ancien fichier ou dossier n’est encore surligné. La barre groupée est repliée et la prochaine ligne sélectionnée lance un nouveau décompte, indépendant de l’action terminée ou annulée.

## Guides associés

- [Sélectionner plusieurs fichiers](/files/select-multiple-files)
- [Effacer une sélection de fichiers](/files/clear-file-selection)
