---
{
  "articleId": "hc-mobile-backup-widget-ios",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter le widget de sauvegarde dosya sur iPhone",
  "summary": "Ajoutez le widget de sauvegarde iPhone, choisissez son format, lisez les données en direct et du dernier cycle, puis comprenez son actualisation, son thème et l’activité en direct.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-ios",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/targets/backup-widget/index.swift, apps/mobile/modules/dosya-backup-status/ios/DosyaBackupStatusModule.swift, apps/mobile/src/backup/statusBridge.ts, apps/mobile/app.config.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget sauvegarde mobile iOS",
    "État et widgets de sauvegarde mobile",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3fd9b4919f8994bf21ff14d6f7b583e1e2fe252950340727cfc2ae0ff9b6f8"
}
---
L’extension iOS de dosya propose **Backup status** dans les familles système petite et moyenne. La même cible fournit une activité en direct pour une sauvegarde active sur les versions iOS compatibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" alt="Processus du widget iPhone : ajout de Backup status, sauvegarde qui fixe le nom de l’espace de travail, puis vérification dans l’application si le nom conservé et le stockage de l’espace actif divergent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus du widget iPhone : ajoutez **Backup status**, lancez une sauvegarde pour fixer le nom de l’espace de travail, vérifiez l’espace actif dans dosya et consultez l’activité en direct pendant l’exécution. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le widget exige une version signée de production ou de développement contenant la cible **BackupWidget** et le groupe d’applications partagé. Il n’est pas disponible dans Expo Go.

## Étapes

1. Appuyez longuement sur l’écran d’accueil iPhone, choisissez **Edit**, puis **Add Widget**, et cherchez dosya.
2. Sélectionnez **Backup status**, en petit ou moyen format. Les familles très grand format et écran verrouillé ne sont pas déclarées.
3. Ouvrez dosya et connectez-vous. L’application peut initialiser l’état partagé immédiatement, mais le nom de l’espace de travail reste vide jusqu’au début d’une analyse de sauvegarde.
4. Lancez une petite sauvegarde et comparez l’état **Backing up** du widget à la progression dans dosya.
5. Sur iOS 16.2 ou ultérieur autorisant les activités en direct, consultez celle-ci sur l’écran verrouillé ou dans Dynamic Island.
6. Terminez l’exécution, rouvrez le widget et vérifiez les données de la dernière sauvegarde. Ouvrez ensuite dosya pour vérifier l’espace de travail actif : au repos, le nom reste celui de la dernière analyse.

### Données des formats petit et moyen

Le petit widget affiche **dosya.dev**, le stockage libre dans son anneau, **Backing up** ou **Protected**, et l’heure du dernier cycle. Le moyen affiche le nom de l’espace de travail, le pourcentage utilisé, **Free**, **Used**, puis soit **Progress** avec **Speed now**, soit **Last backup** avec **Last speed**.

À 90 % de stockage utilisé, l’anneau et la valeur d’espace libre prennent la couleur d’alerte. Un tiret remplace les données manquantes de stockage ou de dernière exécution. Le widget utilise les palettes claire et sombre du thème dosya actif, puis choisit celle correspondant à l’apparence de l’iPhone.

### Actualisation et activité en direct

dosya demande à WidgetKit un rechargement immédiat lors d’un changement de phase, de thème, d’espace de travail actif ou en fin d’exécution. Les autres mises à jour sont limitées à une toutes les 15 secondes. La chronologie prévoit une actualisation de secours après 30 minutes. Le stockage vient de la requête sur l’espace actif, mais `workspaceName` n’est fixé qu’au début d’une analyse et reste au repos. Le nom peut être vide avant toute exécution, ou périmé et incohérent avec le stockage après un changement d’espace au repos.

L’activité en direct ne démarre que si le total d’éléments est positif. Elle s’actualise au plus toutes les 3 secondes, sauf changement de phase, et se termine une fois la file traitée. iOS peut la désactiver. Son absence ne prouve donc pas l’arrêt de la sauvegarde : vérifiez dans l’application.

## Résultat attendu

Le widget d’accueil reflète le dernier état partagé au format et au thème choisis. dosya reste la référence pour l’espace de travail de destination actif. Pendant une exécution compatible, l’activité en direct affiche séparément la progression. Une fois l’exécution terminée, le widget affiche l’état protégé et les données de la dernière exécution.

## Guides associés

- [Surveiller la sauvegarde mobile](/files/mobile-backup-progress)
- [Débloquer la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
