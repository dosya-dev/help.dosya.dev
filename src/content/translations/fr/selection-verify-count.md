---
{
  "articleId": "hc-selection-verify-count",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le nombre de fichiers sélectionnés",
  "summary": "Comparez le badge de sélection de Fichiers aux lignes surlignées, aux limites de page, aux verrous et aux vidéos des Live Photos avant une action groupée.",
  "category": "files",
  "articleSlug": "selection-verify-count",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/web/src/pages/files.tsx, apps/web/src/lib/live-photos.ts et apps/web/src/lib/files-request.ts le 2026-10-14. Le fonctionnement en production n’a pas été interrogé. Cette révision attend publication. Correction ciblée des clics vérifiée le 2026-10-22 dans apps/web/src/pages/files.tsx et apps/web/src/components/library/library-view.tsx : un clic simple ouvre les lignes de dossier ordinaires, mais inverse la sélection d’une ligne de bibliothèque déverrouillée si le mode de sélection est déjà actif. Le chargement de pages supplémentaires est décrit sans remplacer le bouton de nombre dynamique par un libellé générique. La date de vérification de l’article entier et les captures gardent leur périmètre d’origine. Aucune action groupée en production effectuée.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "vérifier le nombre sélectionné",
    "opérations de sélection de plusieurs fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ca2a8e2eeff682a622349eb7bc4e972e89c66c8fa99d6d942ce31ef264bc920"
}
---
Le badge **Sélection : N** compte les lignes de fichiers et de dossiers sélectionnées dans la vue actuelle. Il ne signifie pas que tous les résultats de toutes les pages sont sélectionnés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" alt="Schéma adapté au thème en quatre étapes : sélectionner les lignes, comparer les surlignages au badge, vérifier la page actuelle et effacer les erreurs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus de vérification du nombre porte sur ce que la page Fichiers actuelle enverra à l’action groupée. <a class="workflow-map-full" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Périmètre de sélection.** Les listes ordinaires de dossiers et de recherche sont paginées. Passer à **Précédent** ou **Suivant**, changer de dossier, recherche, filtre, espace de travail ou vue efface la sélection. Dans une bibliothèque, **Tout sélectionner** ne couvre que les éléments déjà chargés, pas ceux d’une page à charger ensuite.

## Étapes

1. Ouvrez le dossier, filtre ou volet de bibliothèque exact de l’action groupée. Notez **Page X sur Y** si la pagination apparaît.
2. Cochez les lignes ou utilisez Ctrl/Command-clic. Dans un dossier ordinaire, un clic simple ouvre ou navigue au lieu d’étendre la sélection. Dans une bibliothèque déjà en mode de sélection, il inverse celle d’une ligne déverrouillée.
3. Comparez chaque ligne surlignée au badge **Sélection : N**. Le total réunit fichiers et dossiers, sans compter le contenu d’un dossier sélectionné.
4. Après **Tout sélectionner**, examinez la page actuelle avant d’agir. Les fichiers en verrouillage complet sont omis sauf s’ils sont déjà déverrouillés. Les dossiers de la page sont inclus.
5. Pour une Live Photo, le badge compte la ligne choisie. Supprimer ou déplacer peut aussi inclure sa vidéo associée, indiquée séparément dans la confirmation.
6. Choisissez **Effacer** et refaites la sélection si le badge ou les surlignages ne correspondent pas aux cibles prévues. Faites-le avant **Déplacer**, **Supprimer**, **Restaurer** ou **Supprimer définitivement**.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Liste de fichiers : release-notes.txt et annual-report.pdf sélectionnés, avec un badge indiquant 2 éléments sélectionnés." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Deux lignes de fichiers surlignées correspondent au badge de 2 éléments sélectionnés dans cet exemple de Fichiers. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Clavier.** Ctrl+A ou Command+A sélectionne les fichiers et dossiers chargés dans la vue si le focus est hors d’un champ ou éditeur. L’éditeur de texte empêche ses frappes d’atteindre ce raccourci de page. Y sélectionner du texte ne sélectionne donc pas de lignes de fichiers.

## Résultat attendu

Le badge affiche le nombre de lignes prévues sélectionnées sur la page active. Vous comprenez les effets sur les médias associés avant confirmation et pouvez nommer chaque ligne visée par l’action groupée suivante.

## Guides associés

- [Construire une sélection de plusieurs fichiers](/files/select-multiple-files)
- [Effacer tout état de sélection des lignes](/files/clear-file-selection)
