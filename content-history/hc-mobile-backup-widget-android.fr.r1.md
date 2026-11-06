---
{
  "articleId": "hc-mobile-backup-widget-android",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter le widget de sauvegarde dosya sur Android",
  "summary": "Ajoutez le widget de sauvegarde Android et comprenez ses formats petit et moyen, son actualisation, ses données périmées, l’alerte de stockage et l’action au toucher.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-android",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/modules/dosya-backup-status/android/src/main/AndroidManifest.xml, apps/mobile/modules/dosya-backup-status/android/src/main/res/xml/backup_widget_info.xml, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/BackupWidgetProvider.kt, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/WidgetRenderer.kt, apps/mobile/src/backup/statusBridge.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget sauvegarde mobile Android",
    "État et widgets de sauvegarde mobile",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "44764af822b2b9e05f5ea6dbf08a6ddc227db2724a17ed26d526a48af9f586c4"
}
---
Le widget d’accueil Android est enregistré sous **dosya backup**. Il se redimensionne horizontalement et verticalement. Le moteur de rendu choisit le format moyen à partir de 180 dp de largeur minimale déclarée. Les emplacements plus étroits utilisent le petit format.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" alt="Processus du widget Android : entrée dosya backup, format petit ou moyen, sauvegarde qui fixe le nom de l’espace de travail, puis vérification dans l’application si le nom et le stockage divergent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus du widget Android : placez **dosya backup**, lancez une sauvegarde pour fixer le nom de l’espace de travail, comparez les données des formats petit et moyen, puis vérifiez l’espace actif dans l’application. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Ce widget Android natif exige une version de production ou un client de développement incluant le module `dosya-backup-status`. Expo Go ne peut pas charger ce module natif.

## Étapes

1. Appuyez longuement sur une zone vide de l’écran d’accueil Android et ouvrez le sélecteur **Widgets** du lanceur.
2. Sous dosya, trouvez **dosya backup** et faites-le glisser sur l’accueil.
3. Choisissez une petite carte ou une largeur d’au moins 180 dp pour le format moyen.
4. Ouvrez dosya et connectez-vous. L’application peut publier un état immédiatement, mais le nom de l’espace de travail reste vide jusqu’au début d’une analyse de sauvegarde.
5. Lancez une petite sauvegarde. Comparez **Backing up**, la progression et le débit actuel à la page Sauvegarde.
6. Touchez le widget pour ouvrir dosya et y vérifier l’espace de travail actif et le transfert. Ne confirmez pas la destination sur le seul nom du widget.

### Données de chaque format

La petite carte affiche **dosya.dev**, un anneau de stockage, **Backing up** ou **Protected**, et l’heure de la dernière exécution si elle existe. La carte moyenne ajoute le nom de l’espace de travail, **Free**, **Used**, et soit **Progress** avec **Speed now** en activité, soit **Last backup** avec **Last speed** au repos.

À 90 % de stockage utilisé, l’anneau prend la couleur d’alerte. Sans données de stockage, un tiret remplace le pourcentage. Sans état publié, le widget indique **Open dosya to see your backup**.

### Actualisation et données périmées

Les changements de phase, d’espace de travail actif, de thème et la fin d’une exécution sont publiés immédiatement. Les états de progression ordinaires sont limités à un toutes les 15 secondes. Changer d’espace modifie la requête de stockage, pas `workspaceName` : ce nom n’est écrit qu’au début d’une analyse et reste après la fin. Il peut être vide avant la première exécution, puis périmé ou incohérent avec le stockage du nouvel espace actif après un changement au repos. Android considère aussi comme périmé un état actif de plus de 3 600 secondes et affiche **Protected**, sans prétendre qu’un transfert vieux d’une heure est toujours actif.

Le widget suit le mode clair ou sombre du téléphone avec les deux palettes du thème dosya actif. Touchez n’importe où sur la carte pour ouvrir l’application. Le widget n’a aucun bouton de pause ou de relance.

## Résultat attendu

Le widget affiche le dernier état de sauvegarde publié, le stockage de l’espace de travail actif et les données en direct ou de la dernière exécution. Vérifiez la destination dans dosya si le nom affiché est vide ou différent de l’espace actif. Il s’actualise après les événements significatifs, suit le thème système et ouvre dosya au toucher.

## Guides associés

- [Surveiller la sauvegarde mobile](/files/mobile-backup-progress)
- [Débloquer la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
