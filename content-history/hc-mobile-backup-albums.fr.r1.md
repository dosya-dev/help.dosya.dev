---
{
  "articleId": "hc-mobile-backup-albums",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir les albums de la sauvegarde mobile",
  "summary": "Choisissez les dossiers Android ou albums iPhone, comprenez l’accès partiel à la photothèque et vérifiez quels médias entrent dans les futures analyses de sauvegarde.",
  "category": "files",
  "articleSlug": "mobile-backup-albums",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources locales examinées : apps/mobile/app/backup-folders.tsx et apps/mobile/src/backup/albumDefaults.ts, scanner.ts, filters.ts, settings.ts et leurs tests unitaires associés. Cette révision n’est pas encore en production.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "albums de sauvegarde mobile",
    "sauvegarde des dossiers de l’appareil",
    "sélection d’albums photo",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "fb3c1a875098b498fad1ab80db8ae68814f4cdac6fc8d7a4680a8465f61f6c9f"
}
---
**Dossiers de l’appareil** limite la photothèque examinée aux prochaines analyses. Android expose des dossiers multimédias comme Camera, Screenshots, Downloads et ceux des messageries. L’iPhone expose des albums qui se recoupent.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" alt="Choix d’albums et dossiers : tous les dossiers, liste d’inclusion et avertissement de sélection vide." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez les sources accessibles dont les photos et vidéos pourront entrer dans les futures analyses de sauvegarde. <a class="workflow-map-full" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Paramètres → Sauvegarde → Dossiers de l’appareil**. L’écran lit la photothèque et affiche **Lecture de votre photothèque…** pendant le chargement des albums.
2. Vérifiez chaque nom de dossier ou d’album et le nombre indiqué par **N éléments**. Les sources vides sont omises, les plus grandes affichées en premier.
3. Dans **Dossiers de l’appareil**, activez seulement les sources voulues. Le bas indique combien d’éléments sont choisis parmi le total accessible.
4. Gardez tout activé pour **Tous les dossiers**. Ce mode inclut automatiquement les nouveaux dossiers Android et les albums futurs.
5. Tout désactiver enregistre une liste d’inclusion vide et affiche **Aucun dossier sélectionné : rien ne sera sauvegardé. Activez-en au moins un.** Activez au moins une source avant d’attendre une importation.
6. Revenez à Sauvegarde. Modifier les filtres retire les lignes d’analyse en attente et réinitialise le repère d’analyse. Le prochain cycle réévalue la photothèque accessible selon le choix. Les tâches déjà en file et les éléments déjà importés restent inchangés.

Sur une installation Android neuve, dosya choisit par défaut les dossiers Camera ou DCIM reconnaissables. Sans dossier photo identifiable, il inclut tous les dossiers et demande une fois de vérifier ce choix, sans exclure discrètement des médias. Les installations antérieures aux filtres gardent aussi leur périmètre large jusqu’à votre choix.

L’iPhone inclut par défaut toute la photothèque accessible. Les albums se recoupent : un élément peut appartenir à plusieurs ou à aucun. Lors d’une analyse d’albums choisis, un ensemble propre au cycle empêche d’émettre deux fois le même élément. Deux albums contenant la même photo ne créent donc pas deux copies cloud.

L’accès système fixe la limite externe. Avec l’accès limité aux photos d’iOS ou l’accès aux photos sélectionnées d’Android 14, dosya ne peut lister que les éléments autorisés, même avec **Tous les dossiers**. Sauvegarde affiche **Accès limité aux photos** et peut ouvrir les paramètres système pour l’élargir. Si aucun album n’est lisible, cet écran affiche **Aucun dossier trouvé. Autorisez l’accès aux photos pour choisir ce qui sera sauvegardé.**

Choisir les dossiers ne choisit pas le chemin cloud. Les éléments admissibles vont toujours sous `Mobile Backup/<device name>/Camera Roll/YYYY/MM` dans chaque espace de travail configuré. Exclure un dossier de l’appareil ne supprime ni ses copies cloud existantes ni ses originaux du téléphone.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Installation de l’application mobile pour tester les dossiers avec Photos sur iPhone ou MediaStore sur Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Les albums suivent le modèle de photothèque du client iOS ou Android installé. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le périmètre de Sauvegarde reflète les sources choisies accessibles au système. Un nouvel élément admissible d’une source active entre en file au prochain cycle autorisé. S’il existe seulement dans une source inactive, il reste hors sauvegarde.

Testez avec deux nouveaux éléments sans risque plutôt qu’avec d’anciens fichiers cloud : un dans une source incluse, l’autre uniquement dans une source exclue. Les importations existantes restent visibles quel que soit le choix actuel.

## Guides associés

- [Commencer à copier une photothèque mobile](/files/mobile-photo-backup)
- [Configurer les règles de média et de destination](/files/mobile-backup-settings)
