---
{
  "articleId": "hc-mobile-backup-retry-failed",
  "locale": "fr",
  "revision": 1,
  "title": "Relancer les éléments en échec de la sauvegarde mobile",
  "summary": "Réinitialisez toutes les erreurs de sauvegarde mobile en un lot. Distinguez les cinq essais au premier plan et en arrière-plan, les exclusions de taille et les pauses bloquantes.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-failed",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/backup-failed.tsx, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/transport/backgroundTransport.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx et apps/mobile/src/backup/ui/CoverageRing.tsx. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "sauvegarde mobile relancer échecs",
    "État et widgets de sauvegarde mobile",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cdd73d03f230debc29185cca3a011fc70fc0e5c5d2040da2707571db274dd5f5"
}
---
L’écran **Éléments en échec** de dosya liste toutes les lignes du registre à l’état `error`, sans attendre cinq tentatives. Les nouvelles tentatives diffèrent selon le traitement au premier plan, la préparation en arrière-plan et le transfert natif en arrière-plan.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" alt="Processus des échecs de sauvegarde mobile : ouvrir Failed items, examiner toutes les erreurs, corriger leur cause commune, lancer le lot avec Retry all, lever la pause distincte et vérifier les résultats actuels." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus des échecs de sauvegarde mobile : ouvrez **Éléments en échec**, examinez toutes les erreurs, corrigez leur cause commune, lancez le lot avec l’unique action **Tout réessayer**, levez l’état **En pause** distinct et vérifiez les résultats actuels. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Contenu de l’écran**

Touchez le nombre d’échecs de sauvegarde pour ouvrir **Éléments en échec**. L’écran charge toutes les lignes `error` de l’espace de travail actif, après un seul échec comme après cinq tentatives. La liste affiche au plus 200 erreurs récentes, avec **Affichage des 200 éléments les plus récents sur _N_.** au-delà. Le nombre du bouton et la réinitialisation portent toujours sur le total réel du registre.

## Étapes

1. Lisez les noms de fichiers et les erreurs exactes affichés. Corrigez leur cause commune : rétablissez l’accès aux photos, rendez l’original lisible, déverrouillez ou autorisez la destination, reconnectez-vous ou résolvez le problème de stockage ou d’adhésion à l’espace de travail.
2. Choisissez **Signaler ces échecs** si les erreurs visibles restent inexpliquées. Le rapport inclut le nombre total de lignes `error`, y compris celles au-delà des 200 affichées.
3. Choisissez **Réessayer 1 élément** ou **Tout réessayer : _N_**. Il n’y a ni écran de détails ni commande de relance par élément. L’action groupée passe toutes les lignes `error` de l’espace de travail actif à `pending`, remet leurs tentatives à zéro, efface leur erreur enregistrée et lance une sauvegarde.
4. Repérez **Nouvelle tentative pour 1 élément** ou **Nouvelle tentative pour _N_ éléments**. Si l’appel de réinitialisation ou de lancement lève une exception, dosya affiche **Échec de la nouvelle tentative : _reason_**.
5. Vérifiez les **Fichiers** du cloud et rouvrez **Éléments en échec**. Une ligne réussie disparaît de la liste. Un nouvel échec peut réapparaître avec une nouvelle erreur et un nouveau nombre de tentatives.

### La limite de cinq tentatives selon le traitement

Au premier plan, une ligne `error` à moins de cinq tentatives peut être reprise lors d’une exécution ultérieure. L’analyse l’exclut après la cinquième. Un échec du transfert natif en arrière-plan repasse la ligne à `pending` et ajoute une tentative. Le planificateur peut la reprendre tant que `attempts < 5`.

Un résultat illisible de préparation native en arrière-plan reste aussi `pending`, avec une tentative de plus. À cinq, le planificateur l’exclut, mais il ne passe pas à `error`. Il n’apparaît donc pas dans **Éléments en échec** et **Tout réessayer** ne le relance pas. Si l’original est désormais lisible mais reste bloqué dans cet état, signalez le cas : l’écran des échecs ne le réinitialisera pas.

En cas de fichier préparé en arrière-plan mais vide ou de refus d’initialiser l’importation directe, la ligne passe immédiatement à `error`. Elle apparaît dans **Éléments en échec** et attend la relance groupée, même avant cinq tentatives. Un arrêt dû au budget de préparation native ou à l’espace disponible sur l’appareil ne compte pas comme une tentative.

### Fichiers exclus et pauses bloquantes

Les lignes sous **Exclus (limite de taille)** ne sont pas relancées. Utilisez **Modifier la limite de taille** : les mêmes paramètres les excluraient à nouveau. Cette liste charge aussi au plus 200 lignes récentes tout en conservant le total réel.

Une erreur bloquante de l’espace de travail peut enregistrer l’élément concerné et établir un état **En pause** distinct avant de traiter les suivants. Résolvez le problème de l’espace de travail, ouvrez l’écran principal **Sauvegarde**, puis touchez la commande de sauvegarde **En pause** sous-titrée **Touchez pour réessayer**. **Tout réessayer** réinitialise les erreurs mais ne lève pas à lui seul cette pause de l’espace de travail.

Sans ligne en erreur ni exclusion de taille, l’écran indique **Aucun échec. Tous les éléments de cet espace de travail sont terminés ou encore en attente.** Ce message peut aussi s’afficher avec une ligne de préparation en arrière-plan encore en attente mais au plafond de tentatives : l’écran ne vérifie que les lignes `error` et `skipped_large`.

## Résultat attendu

Le bouton groupé réinitialise toutes les lignes `error`, affichées ou non, de l’espace de travail actif et lance une exécution après correction de la cause. Les exclusions de taille, la pause distincte de l’espace et les préparations en arrière-plan bloquées à `pending` au plafond de tentatives ont chacune leur solution.

## Guides associés

- [Surveiller la sauvegarde mobile](/files/mobile-backup-progress)
- [Débloquer la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
