---
{
  "articleId": "hc-google-takeout-import",
  "locale": "fr",
  "revision": 1,
  "title": "Importer une exportation Google Takeout",
  "summary": "Préparez les archives ZIP, choisissez la destination et vérifiez les albums, dates, lieux et reprises de l’importation.",
  "category": "integrations",
  "articleSlug": "google-takeout-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-storage-usage",
    "hc-media-preview"
  ],
  "keywords": [
    "Google Takeout",
    "archives ZIP",
    "albums Google Photos"
  ],
  "sourceRevision": 1,
  "sourceHash": "700d90827e27a7658d5fec1c24aaf1d63e7ee0cb9309f8e85d0b95615593842d"
}
---
L’importateur Google Takeout lit les archives ZIP sur votre ordinateur et envoie leur contenu vers dosya. Les albums Google Photos deviennent des dossiers. Les photos peuvent conserver les dates et lieux fournis par Google.

## Préparer l’exportation

1. Ouvrez Google Takeout et choisissez Google Photos, Google Drive ou les deux.
2. Choisissez le format **.zip**. La page d’importation dosya recommande des parties de **50 GB** pour réduire le nombre de fichiers.
3. Téléchargez toutes les parties sur votre ordinateur. Gardez les archives intactes, y compris les fichiers de notes placés par Google à côté des photos.
4. Vérifiez que l’espace de travail de destination dispose de suffisamment de [stockage disponible](/uploading/storage-usage) et que vous avez le droit d’y importer des fichiers.

Sélectionnez toutes les parties ensemble. Une photo et ses notes de date ou de lieu peuvent se trouver dans des parties différentes. L’avertissement de partie manquante repère les trous dans une suite numérotée, mais ne peut pas détecter l’absence de la dernière partie. Comparez votre sélection avec l’exportation complète téléchargée.

## Étapes : choisir les fichiers et démarrer

1. Sélectionnez l’espace de travail de destination, puis ouvrez **Intégrations → Google Takeout**.
2. Sélectionnez **Choisir des fichiers**, ou déposez toutes les archives ZIP sur **Déposez vos fichiers Takeout ici**.
3. Attendez la lecture des archives. Vérifiez **Contenu** et l’estimation de stockage. Utilisez **Ajouter** pour une archive manquante ou **Retirer** à côté d’un fichier incorrect.
4. Laissez **Utiliser la date de prise de vue des photos** activé pour importer les dates et les lieux disponibles dans les notes Google.
5. Laissez **Photos d’album stockées une fois** activé pour omettre une copie identique du dossier annuel lorsqu’une photo figure aussi dans un album. Désactivez-la si vous voulez les deux copies.
6. Choisissez au besoin un dossier parent pour la destination. L’importateur crée un dossier **Google Takeout** à cet emplacement.
7. Sélectionnez **Importer** et gardez l’onglet ouvert pendant l’opération.

Les dossiers des archives sont conservés sous **Google Takeout**, y compris ceux de Drive et les noms d’albums. La déduplication des albums concerne les copies identiques présentes dans les albums et dans les dossiers annuels **Photos from**. Elle ne garantit pas la suppression de tous les doublons de la bibliothèque ou entre albums.

## Dates et lieux

L’option de date commande aussi l’importation des lieux indiqués dans les notes Google. Une photo sans note utilisable peut être importée, mais sa date ou son lieu d’origine peut manquer. Les fichiers de notes de Google Photos ne sont pas importés comme fichiers distincts.

Après l’importation, [ouvrez l’aperçu de quelques médias](/files/media-preview-controls) dont vous connaissez la date et le lieu. L’importation réussie d’un fichier ne garantit pas que toutes ses métadonnées ont été appliquées.

## Mettre en pause ou reprendre

Sélectionnez **Pause** pour arrêter l’opération après les transferts déjà en cours. Sélectionnez **Reprendre** pour continuer.

Si l’onglet se ferme ou que l’importation s’interrompt, revenez dans le même navigateur, sélectionnez les mêmes archives ZIP, puis choisissez le même espace de travail et le même dossier parent. Relancez l’importation pour ignorer les fichiers enregistrés comme terminés pendant l’opération interrompue. La suppression des données du navigateur, l’utilisation d’un autre navigateur ou le changement de destination peut empêcher la réutilisation de cette progression.

L’enregistrement de reprise est effacé lorsque l’importation se termine. Sélectionner de nouveau une exportation terminée lance une nouvelle importation. Vérifiez donc la destination avant de recommencer.

## Vérifier le résultat

Sur l’écran **Importation terminée**, vérifiez le nombre de fichiers importés, les dates appliquées et les doublons ignorés. Si des fichiers ont échoué, sélectionnez **Afficher** pour lire leurs noms et les causes. Sélectionnez **Ouvrir le dossier** pour examiner les fichiers, ou **Importer encore** pour une autre exportation.

Si une archive est signalée comme endommagée ou incomplète, téléchargez de nouveau cette partie. Si l’importation s’arrête à cause du stockage, des droits ou d’une session interrompue, résolvez le problème indiqué avant de reprendre.

## Résultat attendu

Le dossier Google Takeout de destination contient le contenu des archives sélectionnées. L’écran de fin indique les fichiers importés, les dates appliquées, les doublons ignorés et les échecs à examiner.

## Guides associés

- [Utilisation et quota de stockage](/uploading/storage-usage)
- [Commandes de l’aperçu des images, sons et vidéos](/files/media-preview-controls)
