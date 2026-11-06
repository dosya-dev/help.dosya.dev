---
{
  "articleId": "hc-mobile-backup-live-media",
  "locale": "fr",
  "revision": 1,
  "title": "Sauvegarder les Live Photos et les photos animées",
  "summary": "Sauvegardez les Live Photos et photos animées. Distinguez la détection de la paire de l’échec d’importation vidéo et comprenez la limite de 25 anciennes photos examinées par exécution.",
  "category": "files",
  "articleSlug": "mobile-backup-live-media",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/src/backup/livePhoto.ts, apps/mobile/src/backup/motionPhoto.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts et apps/mobile/src/backup/transport/backgroundTransport.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "sauvegarde mobile médias animés",
    "commandes sauvegarde mobile",
    "Aide dosya",
    "transfert de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "39c70667f3816e475c61d31507e9e83800b1d6a52fa72a1aebdcb943fdf60789"
}
---
dosya détecte automatiquement les médias appariés pris en charge pendant la sauvegarde mobile. Il n’y a pas d’option Live Photo ou photo animée : gardez la sauvegarde Photos activée. Distinguez une paire jamais détectée d’une vidéo associée détectée dont l’importation a échoué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" alt="Processus de sauvegarde des médias animés : garder l’option Photos activée, sans option de paire, laisser dosya détecter la vidéo associée, vérifier l’image et la vidéo, puis choisir la reprise selon l’état de la ligne vidéo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de sauvegarde des médias animés : gardez l’option Photos activée, sans option de paire, laissez dosya détecter la vidéo associée, vérifiez l’image et la vidéo, puis choisissez la reprise selon l’état de la ligne vidéo. <a class="workflow-map-full" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Fonctionnement des paires**

Sur iOS, le module natif utilise l’identifiant Photos du média pour récupérer la vidéo associée. Sur Android, dosya lit les 256 Kio initiaux de la photo animée pour trouver les métadonnées XMP de position ou d’élément de conteneur prises en charge, puis copie la vidéo située à la fin de ce fichier. Sans paire détectée, si le format est incompatible ou si l’extraction échoue, l’image poursuit son traitement. Elle est marquée comme vérifiée et aucune ligne `#video` à relancer n’est créée. Un arrêt temporaire de préparation en arrière-plan lié au budget ou au manque d’espace reste indéterminé : l’image reste admissible à une vérification ultérieure.

## Étapes

1. Dans **Paramètres de sauvegarde**, activez Photos et choisissez les dossiers de l’appareil et la destination voulus. Autorisez l’accès système aux originaux et conservez les droits d’importation et d’accès au dossier de destination.
2. Lancez une sauvegarde avec une Live Photo ou photo animée compatible. Aucune option distincte de médias appariés ne doit apparaître.
3. Dans les **Fichiers** du cloud, cherchez l’image et, si la détection et la préparation ont réussi, sa vidéo associée dans le même dossier. Leur nom de base est commun. Le traitement iOS dans l’application crée un nom en `.MOV`, la préparation native iOS en arrière-plan garde le nom exporté et Android crée un fichier `.MP4`.
4. Ouvrez les deux fichiers si la vidéo existe. Une vidéo détectée et préparée reçoit sa propre ligne de registre : l’identifiant de l’image suivi de `#video`. Seule cette ligne permet une déduplication, un échec d’importation ou une relance indépendants.
5. Si d’anciennes images ont été importées avant la recherche de paires, relancez la sauvegarde. Chaque exécution examine au plus 25 images déjà importées sans paire. Les autres attendent les exécutions suivantes.


**Comptages et reprise**

La couverture de la photothèque sur le tableau de bord compte le média source, pas la vidéo associée comme second élément. Après préparation, la vidéo a sa ligne `#video`, mais les échecs ultérieurs ne lui donnent pas tous le même état :

- Un échec de tâche native en arrière-plan ou de son enregistrement repasse normalement la ligne à `pending` et ajoute une tentative. Le planificateur peut la relancer tant que le compteur reste sous cinq. Tant qu’elle est en attente, elle n’apparaît pas dans **Éléments en échec**.
- Un échec d’importation dans l’application passe la ligne à `error` avec une tentative de plus. Une analyse ultérieure dans l’application peut la relancer si le compteur reste inférieur à cinq tentatives. Elle peut aussi apparaître dans **Éléments en échec**.
- Un refus d’initialisation d’importation directe fait aussitôt passer la ligne à `error`. Corrigez sa cause, puis utilisez l’action groupée **Tout réessayer**. Il n’y a pas de relance par ligne.

Une ligne `#video` existante est planifiée indépendamment de son image. Si sa nouvelle préparation native est illisible, elle reste en attente avec une tentative de plus. Un arrêt lié au budget ou à l’espace disponible sur l’appareil laisse la vérification indéterminée sans compter cette tentative.

Si la détection ou l’extraction ne trouve aucune vidéo avant la création d’une ligne, dosya marque l’image comme vérifiée sans créer d’échec à réinitialiser. La destination ne contient que l’image. Ne supprimez pas l’original de l’appareil avant de pouvoir ouvrir correctement les deux fichiers attendus. L’image et la vidéo sont deux fichiers cloud distincts : déplacer ou supprimer l’un ne modifie pas automatiquement l’autre.

## Résultat attendu

Une paire détectée et importée avec succès donne une image lisible et une vidéo MOV ou MP4 associée. Une paire rejetée avant création de la ligne vidéo ne laisse que l’image, sans ligne à relancer. Une fois la ligne `#video` créée, un échec natif en arrière-plan peut la laisser relançable à l’état `pending`. Un échec dans l’application ou un refus d’initialisation directe peut la laisser à `error`.

## Guides associés

- [Configurer la sauvegarde mobile](/files/mobile-photo-backup)
- [Modifier les paramètres de sauvegarde](/files/mobile-backup-settings)
