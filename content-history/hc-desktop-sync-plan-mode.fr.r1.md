---
{
  "articleId": "hc-desktop-sync-plan-mode",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir un mode de synchronisation de bureau pour un dossier",
  "summary": "Choisissez parmi les cinq modes de synchronisation de bureau de dosya selon les modifications autorisées, les suppressions propagées et la gestion des conflits en synchronisation complète.",
  "category": "desktop",
  "articleSlug": "desktop-sync-plan-mode",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15 : apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/types.ts et apps/desktop/src/main/sync/planner.ts. Les effets destructeurs des modes n’ont pas été testés en production.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "mode de planification de la synchronisation de bureau",
    "Planification de la synchronisation de bureau",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "45105cb6d19a11eb1a43f2e52d0e60faab537887e67fa03c33180385235f2c63"
}
---
Le mode de synchronisation détermine quelles modifications sont transmises et si une suppression d’un côté peut supprimer un fichier de l’autre. Choisissez-le selon la source qui doit faire référence avant de sélectionner **Commencer la synchronisation**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" alt="Parcours en quatre étapes : choisir la source des modifications, comparer les suppressions à l’importation puis au téléchargement, et régler les conflits du mode Synchronisation complète." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adaptez la source des modifications, les règles de suppression et le traitement des conflits du mode Synchronisation complète au côté qui doit faire référence pour le dossier. <a class="workflow-map-full" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Dans **Synchronisation**, sélectionnez **Ajouter un dossier à synchroniser**, puis les dossiers cloud et local. L’assistant de bureau de dosya propose les cinq modes. Aucun réglage distinct lié au forfait ne détermine cette liste.

- **Synchronisation complète** répercute les modifications et suppressions dans les deux sens.
- **Importer vers le cloud** transmet les modifications et suppressions locales. Celles du cloud sont ignorées localement.
- **Protéger et importer** importe les fichiers locaux sans rien supprimer du cloud.
- **Télécharger depuis le cloud** télécharge les modifications du cloud et applique ses suppressions en local. Les changements locaux sont ignorés.
- **Enregistrer sur l’appareil** télécharge les fichiers du cloud sans rien supprimer en local.

## Étapes

1. Déterminez si les modifications peuvent provenir du dossier local, du dossier cloud ou des deux.
2. Décidez séparément si une suppression locale peut supprimer des données du cloud et si une suppression dans le cloud peut supprimer des données locales.
3. Choisissez **Protéger et importer** pour une source locale qui ne doit pas supprimer de fichiers du cloud, ou **Importer vers le cloud** pour propager les suppressions locales.
4. Choisissez **Enregistrer sur l’appareil** pour une copie locale protégée, ou **Télécharger depuis le cloud** pour que les suppressions du cloud s’appliquent aussi à l’appareil.
5. Choisissez **Synchronisation complète** pour autoriser les modifications des deux côtés, puis **Conserver les deux copies** ou **Conserver la dernière modification** pour les conflits sur un même chemin.
6. Lancez la synchronisation avec un fichier de test sans importance et testez sa suppression. Vérifiez le sens des transferts et les suppressions autorisées par le mode.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Référence du guide sur le choix du mode de synchronisation : sélection dans dosya d’un mode pour un dossier local et une destination dans l’espace de travail." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Référence du guide sur le choix du mode de synchronisation : sélection dans dosya d’un mode pour un dossier local et une destination dans l’espace de travail. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les modes à sens unique filtrent les transferts et les suppressions, mais un conflit sur un même chemin peut nécessiter une intervention. **Protéger et importer**, mode par défaut de l’assistant, est le moins destructeur pour le cloud pour une nouvelle paire de synchronisation.

## Résultat attendu

La modification de test se propage uniquement dans le sens autorisé par le mode choisi. Une suppression ne touche l’autre côté que si ce mode prévoit explicitement la propagation des suppressions.

Si le test donne un autre résultat, suspendez ou retirez la paire de synchronisation avant d’ajouter des données. Retirer l’association arrête les synchronisations futures et conserve les fichiers locaux et cloud existants.

## Guides associés

- [Choix du mode de synchronisation](/desktop/sync-modes)
- [Configurer un dossier synchronisé](/desktop/sync-folder)
