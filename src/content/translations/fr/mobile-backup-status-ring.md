---
{
  "articleId": "hc-mobile-backup-status-ring",
  "locale": "fr",
  "revision": 1,
  "title": "Lire l’anneau d’état de la sauvegarde mobile",
  "summary": "Interprétez les états protégés, en attente, en échec, exclus, en pause ou filtrés de la sauvegarde mobile, avec l’actualisation de l’anneau toutes les trois secondes.",
  "category": "files",
  "articleSlug": "mobile-backup-status-ring",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/coverage.ts, apps/mobile/src/backup/ui/CoverageRing.tsx, apps/mobile/src/backup/ui/CoverageFigures.tsx, apps/mobile/src/backup/ui/coverageScope.ts, apps/mobile/src/backup/ui/engineStatus.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "anneau d’état de sauvegarde mobile",
    "état et widgets de sauvegarde mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e65e5cb86aca471fde934751d522110aed4e80959a465dcf1ef0eb64833686fd"
}
---
L’anneau de sauvegarde mesure les photos et vidéos admissibles selon les filtres actuels. Ce n’est ni un compteur de stockage ni une mesure fondée seulement sur les lignes déjà analysées dans le registre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" alt="Processus d’état de sauvegarde mobile : part protégée, Sauvegardés et En attente, échecs et fichiers trop volumineux, périmètre et états des commandes de l’anneau." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’état de sauvegarde mobile : lisez la part protégée et le périmètre, comparez les trois colonnes, ouvrez les échecs ou éléments trop gros, puis interprétez l’action et la pause de l’anneau. <a class="workflow-map-full" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si l’accès à la photothèque permet de compter, le titre est **_uploaded_ sur _total_ protégés**. L’arc utilise cette fraction. Pendant un cycle, les comptes du registre s’actualisent toutes les 3 secondes, le temps écoulé chaque seconde.

## Étapes

1. Ouvrez **Sauvegarde** et lisez le titre dans l’anneau avant d’interpréter l’arc.
2. Lisez le périmètre, par exemple **Photos seules**, **3 dossiers** ou **Dès 17 sept. 2025**. Touchez-le pour changer le réglage limitant.
3. Comparez **Sauvegardés**, **En attente** et **Échec**. Une ligne **_N_ trop volumineux** peut apparaître sous Échec.
4. Touchez Échec s’il contient des erreurs ou des exclusions de taille pour ouvrir **Éléments en échec** et lire les noms et les messages.
5. Lisez le centre et la légende : **Démarrer la sauvegarde**, **Reprendre la sauvegarde**, **Touchez pour arrêter**, **Touchez pour réessayer** ou **Choisir un espace de travail à sauvegarder**.
6. Vérifiez l’achèvement dans **Fichiers** côté cloud quand l’anneau indique **Protégée**. Il mesure le périmètre de photothèque, pas l’ouverture d’un fichier cloud précis.

### Calcul des décomptes

**Sauvegardés** est le nombre importé du registre plafonné à la photothèque admissible actuelle. **En attente** soustrait du total admissible les lignes importées, trop grandes et en erreur. Les transferts en file restent en attente. Une grande photothèque ne paraît donc pas presque terminée parce que seule une petite fenêtre d’analyse est amorcée.

Sans total de photothèque lisible, dosya utilise le registre : le nombre d’éléments terminés reste celui des importations, et `pending` comme `queued` contribuent à En attente. Un accès photo restreint peut rendre le dénominateur indisponible ou inférieur au nombre total d’éléments de la photothèque.

### États de l’anneau

- **Analyse…** indique la découverte des médias admissibles.
- **Sauvegarde…** a un centre vert actif. La légende peut ajouter le débit, le temps restant estimé et le temps écoulé.
- Avec **En pause · en attente du Wi-Fi**, **En pause · en attente de recharge** ou **En pause · hors ligne**, la sauvegarde reprend automatiquement dès résolution.
- **Pause temporaire…** indique une régulation thermique, avec reprise automatique.
- **En pause** en couleur d’alerte avec **Touchez pour réessayer** est un échec bloquant, pas une attente de politique.
- **Protégée** apparaît si la sauvegarde automatique est active sans tâche bloquante. **Prêt** apparaît si elle est désactivée.

## Résultat attendu

La part protégée correspond aux médias, aux dossiers et à la date de départ choisis. En attente baisse à mesure du traitement. Les échecs et les éléments trop gros restent traitables séparément. La légende indique si un appui démarre, arrête, reprend ou relance la sauvegarde.

## Guides associés

- [Suivre la sauvegarde mobile](/files/mobile-backup-progress)
- [Corriger la sauvegarde en arrière-plan en pause](/troubleshooting/mobile-background-backup)
