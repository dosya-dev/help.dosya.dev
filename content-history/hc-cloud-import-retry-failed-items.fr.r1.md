---
{
  "articleId": "hc-cloud-import-retry-failed-items",
  "locale": "fr",
  "revision": 1,
  "title": "Relancer uniquement les éléments d’importation cloud en échec",
  "summary": "Récupérez les fichiers en échec par une seconde importation limitée aux absents : l’application web n’a ni bouton de reprise par élément ni liste de problèmes.",
  "category": "integrations",
  "articleSlug": "cloud-import-retry-failed-items",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/web/src/lib/cloud-import-toasts.ts et apps/web/src/components/cloud-import/provider-picker-dialog.tsx. Le comportement en production de « Relancer uniquement les éléments d’importation cloud en échec » n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "relancer les éléments d’importation cloud en échec",
    "vérifier les résultats d’une importation cloud",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f248d0162706ac947e037ef6e1579867fbb743651d482d564855be0b755a5a"
}
---
Aucune action **Retry failed items** n’est disponible. Le serveur effectue jusqu’à trois tentatives par élément en cas d’erreur ordinaire, s’arrête immédiatement en cas de refus déterministe de politique et fournit les totaux finaux dans la notification de fin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" alt="Processus de reprise d’importation en quatre étapes : relever les nombres d’éléments en échec et ignorés avant que la notification disparaisse ; corriger les causes liées au stockage, à la politique, au conflit de nom ou à l’accès au fournisseur ; sélectionner seulement les sources en échec ou absentes, jamais le dossier initial ; vérifier les fichiers récupérés et l’absence de resélection des originaux terminés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Relever les nombres précédents d’éléments en échec et ignorés avant que la notification disparaisse » et se termine par « Vérifier les fichiers récupérés et confirmer que les originaux terminés n’ont pas été resélectionnés ». <a class="workflow-map-full" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Relevez les nombres d’éléments en échec et ignorés de la notification **Importation terminée** avant qu’elle disparaisse. Un échec global de tâche affiche plutôt **Importation impossible** et son message d’erreur.
2. Corrigez d’abord la cause probable : libérez du stockage, autorisez l’extension finale, relevez la limite de taille par fichier de l’espace de travail, résolvez un conflit de nom ou reconnectez l’accès au fournisseur.
3. Comparez la sélection du fournisseur à la racine de l’espace de travail dosya. Listez uniquement les fichiers absents ou dont l’échec est connu.
4. Ouvrez le même compte fournisseur et sélectionnez directement chaque source en échec ou manquante, sans resélectionner le dossier initial.
5. Lancez cette nouvelle importation et suivez sa propre carte : c’est une tâche distincte, pas la suite du reçu précédent.
6. Après sa notification finale, ouvrez chaque fichier récupéré et vérifiez que les originaux terminés n’ont pas été resélectionnés, ce qui créerait des conflits de nom.

L’API peut renvoyer jusqu’à 50 lignes signalant des éléments en échec ou ignorés par tâche, mais le client web n’affiche pas ce point de terminaison. Les réponses 429 du fournisseur et les migrations d’espace de travail imposent une attente au niveau de la tâche, sans consommer de tentative d’élément. Les autres échecs transitoires consomment une tentative et deviennent définitifs au troisième échec.

## Résultat attendu

Une nouvelle tâche à sélection ciblée importe les fichiers auparavant manquants après correction de la cause. Les éléments déjà terminés restent en un seul exemplaire, car la sélection de reprise les excluait.

## Guides associés

- [Suivre la progression d’une importation](/integrations/import-progress)
- [Vérifier la structure des dossiers](/integrations/cloud-import-verify-folders)
