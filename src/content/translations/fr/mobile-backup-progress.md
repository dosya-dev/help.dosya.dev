---
{
  "articleId": "hc-mobile-backup-progress",
  "locale": "fr",
  "revision": 1,
  "title": "Suivre la progression de la sauvegarde mobile cloud",
  "summary": "Lisez les états protégés, en attente, en échec, en file, en analyse, en importation ou en pause de dosya. Ouvrez une copie cloud récente avant de supprimer l’original du téléphone.",
  "category": "files",
  "articleSlug": "mobile-backup-progress",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources produit locales le 2026-10-14 : calcul du périmètre mobile, anneau de progression, états du moteur, lignes Activité, tâches en arrière-plan, échecs, historique et vérification d’espace de travail. Visuel et texte répété revus selon les instructions existantes du guide et le sujet de la capture ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni fichier image modifié.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-background"
  ],
  "keywords": [
    "progression de sauvegarde mobile",
    "état de sauvegarde photo cloud",
    "progression d’importation photo",
    "sauvegarde en attente",
    "sauvegarde en pause",
    "sauvegarde mobile dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "f24fdbe054b225ec83c52670ada8918b23ecaad407e7aa4f0c65f4960d64b6a6"
}
---
Une photo n’est protégée qu’après la fin de l’importation et l’ouverture possible de sa copie cloud. L’onglet **Sauvegarde** dosya sépare couverture et transfert actuel : l’anneau mesure la part protégée du périmètre choisi, le détail compte les éléments non résolus et **Activité** décrit le cycle actuel ou précédent.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-progress-map-2026-10-14.webp" alt="Processus de suivi de sauvegarde mobile : lisez X sur Y protégés. Le total est la photothèque accessible après application des filtres dosya, pas forcément toutes les photos du téléphone. Une fois le moteur au repos, ouvrez Fichiers dans le même espace de travail, puis ouvrez la photo test récente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Plan de l’interface : lisez l’anneau, examinez les compteurs et Activité, puis ouvrez une copie cloud récente. <a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez l’espace de travail en haut de Sauvegarde.
- Consultez **Contenu de la sauvegarde** pour connaître les dossiers, types de média, dates et tailles inclus dans le total.
- Gardez une photo récente non confidentielle pour la vérification.
- Utilisez un réseau et une alimentation autorisés par **Paramètres de sauvegarde**.

## Étapes : lisez la progression de sauvegarde

1. Ouvrez **Sauvegarde**.
2. Lisez le centre de l’anneau :
   - **Analyse…** indique la découverte des éléments admissibles.
   - **Sauvegarde…** indique une ou plusieurs importations actives.
   - **En pause · en attente du Wi-Fi**, **en attente de recharge** ou **Hors ligne** nomme une attente temporaire.
   - Avec **Pause temporaire…**, la sauvegarde reprend automatiquement après refroidissement.
   - **En pause** sans attente temporaire signale un échec enregistré : corrigez-le, puis réessayez.
   - **Protégée** signifie que la sauvegarde automatique est active et le moteur au repos.
3. Lisez **X sur Y protégés**. Le total est la photothèque accessible après application des filtres dosya, pas forcément toutes les photos du téléphone.
4. Comparez **Sauvegardés**, **En attente** et **Échec**. Touchez Échec s’il contient des échecs ou des éléments trop volumineux exclus.
5. Descendez à **Activité**. Pendant un cycle : analyse, nombre en file, pourcentages par fichier et au plus cinq erreurs actuelles.
6. Consultez l’historique : heure, espace de travail, nombre importé, éléments déjà sauvegardés et échecs précédents.
7. Une fois le moteur au repos, ouvrez **Fichiers** dans le même espace de travail, puis ouvrez la photo test récente.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Page mobile dosya décrivant la sauvegarde photo automatique en pleine résolution et sa progression." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Utilisez Sauvegarde pour les transferts en direct et Fichiers pour vérifier la copie cloud finale. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le nombre d’éléments protégés augmente à la fin des importations, celui des éléments en attente baisse et Activité enregistre le cycle terminé dans le bon espace de travail. La photo test s’ouvre depuis dosya après actualisation.

## Limites et précisions

- Les exclusions par date, dossier, type de média ou taille sont hors du total protégé.
- Les échecs et les exclusions de taille sont comptés séparément : **En attente** peut atteindre zéro malgré **Échec** ou **trop volumineux** à examiner.
- Une tâche iPhone en arrière-plan peut continuer après vidage de la liste d’importation JavaScript. L’écran indique **Importation en arrière-plan**.
- Ne supprimez pas l’original uniquement parce qu’une analyse s’est terminée. Ouvrez d’abord la copie cloud.

## Dépannage

**Le total est inférieur à la photothèque.** Vérifiez l’accès limité aux photos et tous les filtres de sauvegarde. L’anneau décrit le périmètre choisi.

**La progression est en pause.** Lisez le message précis. Rétablissez le Wi-Fi ou l’alimentation pour une attente temporaire. Corrigez le problème de stockage, d’adhésion ou de droit d’importation pour une pause bloquante, puis touchez une fois pour réessayer.

**Un fichier reste en échec.** Ouvrez les éléments en échec, lisez l’erreur et réessayez après correction. Les tentatives automatiques s’arrêtent au plafond prévu.

**Le décompte a changé après suppression de médias du téléphone.** Le périmètre est recalculé depuis la photothèque accessible actuelle. L’historique importé peut garder des éléments déjà retirés de l’appareil.

## Guides associés

- [Configurer la sauvegarde mobile](/files/mobile-photo-backup)
- [Corriger la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
