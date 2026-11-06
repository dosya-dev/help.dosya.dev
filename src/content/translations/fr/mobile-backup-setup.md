---
{
  "articleId": "hc-mobile-backup-setup",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer la sauvegarde automatique des photos mobiles",
  "summary": "Autorisez l’accès aux photos, choisissez la période initiale, lancez la sauvegarde automatique et vérifiez que les copies en pleine résolution arrivent dans le bon espace de travail.",
  "category": "files",
  "articleSlug": "mobile-photo-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement avec apps/mobile/src/onboarding/OnboardingFlow.tsx et steps/PhotoAccessStep.tsx, ChooseStep.tsx, FirstBackupStep.tsx, ainsi que backup/orchestrator.ts et folders.ts. Production non utilisée comme preuve ; déploiement en attente. Vérification ciblée du libellé le 2026-10-23 : apps/mobile/src/backup/ui/CoverageRing.tsx utilise common.action.startBackup (Démarrer la sauvegarde) pour le lancement manuel. Comportement inchangé.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings",
    "hc-storage-usage",
    "hc-mobile-backup-albums",
    "hc-mobile-backup-attention"
  ],
  "keywords": [
    "sauvegarde automatique de photos",
    "sauvegarde du téléphone",
    "sauvegarde de pellicule",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "f75c4750042baa00b46ef7abc035aed6b9c3cc9b05529777463d325d5e379556"
}
---
La première configuration active la sauvegarde automatique et tente aussitôt un transfert en pleine résolution. Il faut l’accès à la photothèque, du stockage dans l’espace de travail et un rôle pouvant importer et créer des dossiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" alt="Première sauvegarde mobile : choix d’espace de travail, autorisation des photos et première importation cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Créez ou choisissez l’espace de travail, autorisez la photothèque, choisissez le périmètre et suivez la première sauvegarde. <a class="workflow-map-full" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous à l’application mobile. Si le compte n’a pas d’espace de travail, nommez-en un sur **Nommer votre premier espace de travail**, choisissez son **Emplacement** de stockage, puis touchez **Continuer**. Ce lieu se choisit une seule fois.
2. Sur **Activer la sauvegarde des photos**, touchez **Continuer**. Le dialogue système suivant est la vraie demande d’autorisation iOS ou Android. dosya copie les originaux en pleine résolution sans redimensionnement.
3. Accordez **Accès complet** pour tout couvrir. Les accès limités iOS et aux photos sélectionnées Android sont gérés, mais seuls les éléments exposés par le système peuvent être analysés.
4. Sur **Choisir les éléments à sauvegarder**, activez **Photos**, **Vidéos** ou les deux. Choisissez **Depuis toujours**, **12 mois** ou **Dès aujourd’hui**. L’écran estime le nombre d’éléments et d’octets sélectionnés et affiche **Cela dépasse la capacité de votre forfait** si l’estimation dépasse le total de l’espace de travail.
5. Touchez **Démarrer la sauvegarde**. La configuration active Wi-Fi uniquement, désactive En charge uniquement, applique les dossiers par défaut de la plateforme, active la sauvegarde automatique et lance le premier cycle.
6. Gardez l’écran visible jusqu’à la progression de **Sauvegarde en cours** ou la fin du cycle. Touchez **Terminer** pour utiliser le reste de l’application. L’onglet Sauvegarde reste disponible pour le suivi et les nouvelles tentatives.
7. Ouvrez **Fichiers** dans le même espace de travail et suivez `Mobile Backup/<device name>/Camera Roll/YYYY/MM`. L’année et le mois suivent la date de capture dans le fuseau local du téléphone.

Sur un nouvel Android, dosya essaie de sélectionner les dossiers Camera ou DCIM reconnaissables. Sans identification sûre, tous les dossiers sont couverts, puis leur choix est à vérifier. L’iPhone commence avec toute la photothèque accessible : les albums se recoupent et certains éléments n’ont pas d’album.

Si l’accès est refusé, l’application affiche **Accès aux photos désactivé**. Utilisez **Ouvrir les paramètres** ou suivez `Réglages → dosya.dev → Photos → Accès complet` sur iPhone et `Paramètres → Applications → dosya.dev → Autorisations → Photos et vidéos` sur Android. **Continuer sans sauvegarde** laisse l’importation, la navigation, le partage et Vault disponibles, mais la sauvegarde automatique des photos ne peut fonctionner.

L’automatisation dépend du planificateur système. dosya demande un intervalle minimal de 15 minutes, mais Android WorkManager et iOS BGTaskScheduler fixent le début réel. Application active, les nouveaux médias sont regroupés sur environ 2 secondes. Les fenêtres de tâche iOS prévoient environ 120 secondes de préparation : les grandes photothèques continuent lors d’occasions ultérieures.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes d’installation de dosya pour iPhone et Android : l’application est requise pour la sauvegarde automatique des photos." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Utilisez la version mobile propre à la plateforme : les autorisations et le fonctionnement en arrière-plan diffèrent entre iOS et Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

**Sauvegarde automatique activée** apparaît après enregistrement des paramètres. Les originaux admissibles commencent à être copiés dans l’espace de travail choisi. Les fichiers du téléphone restent intacts, sauf si **Supprimer les originaux après sauvegarde** est activé ensuite et si la demande de suppression système est acceptée.

Si le premier cycle affiche **Impossible de démarrer la sauvegarde.**, terminez l’accueil avec **Terminer**, corrigez les problèmes d’accès, de stockage, d’adhésion ou de droits du rôle, puis utilisez **Démarrer la sauvegarde** dans Sauvegarde. Le moteur mémorise les empreintes par espace de travail : un cycle ultérieur peut associer un élément déjà importé sans renvoyer ses octets.

## Guides associés

- [Autoriser la photothèque du téléphone](/account/mobile-permissions)
- [Régler les sauvegardes futures](/files/mobile-backup-settings)
- [Vérifier le stockage consommé dans l’espace de travail](/uploading/storage-usage)
- [Choisir les albums admissibles](/files/mobile-backup-albums)
- [Résoudre les alertes du tableau de bord](/files/mobile-backup-attention)
