---
{
  "articleId": "hc-mobile-backup-settings",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier les paramètres de sauvegarde mobile",
  "summary": "Choisissez les médias du téléphone à sauvegarder, les moments de transfert et les espaces de travail destinataires, sans déplacer ni remplacer les importations précédentes.",
  "category": "files",
  "articleSlug": "mobile-backup-settings",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, filters.ts, policy.ts, folders.ts, cleanup.ts et leurs tests. Production non interrogée ; révision en attente de publication. Vérification ciblée du libellé le 2026-10-23 : apps/mobile/src/backup/ui/CoverageRing.tsx utilise common.action.startBackup (Démarrer la sauvegarde) pour le lancement manuel. Comportement inchangé.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-upload-states",
    "hc-mobile-backup-network"
  ],
  "keywords": [
    "paramètres de sauvegarde mobile",
    "sauvegarde Wi-Fi",
    "sauvegarde vidéo",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "833378a181d1c13eae346ecc53aa7f1f0f77156400b31f2bbcfaef49c82c70e7"
}
---
Les **Paramètres de sauvegarde** mobiles contrôlent les analyses et transferts futurs. Ils ne déplacent pas les fichiers déjà en stockage cloud et ne restaurent pas les originaux retirés du téléphone.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" alt="Paramètres de sauvegarde : médias, dates, taille, réseau, alimentation, suppression et espaces de travail de destination." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Réglez d’abord l’admissibilité, puis vérifiez la prochaine copie dans le dossier fixe Mobile Backup. <a class="workflow-map-full" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans l’application mobile, ouvrez **Paramètres**, puis **Sauvegarde** pour atteindre **Paramètres de sauvegarde**.
2. Sous **Contenu à sauvegarder**, gardez **Photos**, **Vidéos** ou les deux activés. L’application empêche de désactiver le dernier type actif.
3. Ouvrez **Dossiers de l’appareil** pour **Tous les dossiers** ou une sélection. Une liste d’inclusion sans dossier ne sauvegarde rien.
4. Choisissez **À partir de** : **Toute ma photothèque**, **Depuis aujourd’hui**, **Les 30 derniers jours** ou **L’année écoulée**.
5. Réglez **Ignorer les fichiers volumineux** sur **Sans limite**, **Ignorer les fichiers de plus de 200 Mo**, **Ignorer les fichiers de plus de 1 Go** ou **Ignorer les fichiers de plus de 5 Go**. La règle s’applique une fois l’original disponible localement et sa taille en octets connue.
6. Sous **Quand sauvegarder**, réglez **Sauvegarde auto**, **Wi-Fi uniquement** et **En charge uniquement**. Sur iPhone, **Importer lorsque l’écran est verrouillé** laisse le transport natif continuer après suspension.
7. Avec plusieurs espaces de travail, utilisez **Sauvegarder dans** pour en choisir un ou plusieurs. Sans sélection explicite, l’espace de travail actif est utilisé. Le cycle traite les destinations l’une après l’autre.
8. Examinez **Supprimer les originaux après sauvegarde** avec soin. Après confirmation des importations, le système demande une fois de supprimer les originaux du cycle. Après un refus ou un échec, la demande n’est pas relancée automatiquement. dosya ne restaure pas les copies de l’appareil dans l’application.

Aucun bouton Enregistrer : chaque choix est écrit aussitôt. Modifier les filtres de média, date, dossier ou taille efface seulement les lignes d’analyse non démarrées et les repères d’analyse. Les transferts en attente, les éléments terminés, les échecs et les exclusions de taille précédentes restent enregistrés.

Les copies cloud vont toujours dans `Mobile Backup/<device name>/Camera Roll/YYYY/MM`, selon le mois de capture en heure locale du téléphone. Les paramètres de sauvegarde proposent des espaces de travail, pas un sélecteur libre de dossier de destination. Votre rôle doit permettre l’importation et la création des dossiers manquants du chemin.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Téléchargements dosya pour installer le client iPhone ou Android contenant les paramètres de sauvegarde." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installez le client mobile actuel de la plateforme pour laquelle vous réglez le fonctionnement en arrière-plan. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le prochain élément admissible suit les règles de média, date, taille, réseau, alimentation et espace de travail enregistrées. Changer de destination crée les futures copies dans le nouvel espace de travail. Les précédentes restent à leur emplacement.

Si une règle semble ignorée, attendez la fin des tâches déjà en file, puis lancez **Démarrer la sauvegarde** avec une nouvelle photo test admissible. Une erreur de limite de stockage, d’adhésion ou de droit d’importation suspend l’automatisation jusqu’à correction et reprise manuelle.

Les éléments déjà marqués **Exclus (limite de taille)** restent des lignes historiques `skipped_large` dans le client actuel, même après relèvement de la limite. Celle-ci concerne les éléments nouvellement évalués. Pour copier aussitôt un original déjà exclu, utilisez l’importation ordinaire de Fichiers.

## Guides associés

- [Préparer les copies automatiques du téléphone](/files/mobile-photo-backup)
- [Inspecter les transferts du téléphone](/files/mobile-backup-progress)
- [Choisir le réseau mobile ou le Wi-Fi](/files/mobile-backup-network)
