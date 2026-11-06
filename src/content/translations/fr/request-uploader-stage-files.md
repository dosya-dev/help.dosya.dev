---
{
  "articleId": "hc-request-uploader-stage-files",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter plusieurs fichiers à une demande",
  "summary": "Vérifiez les fichiers avant ajout par sélection, dossier, dépôt, collage, photothèque ou appareil photo. Surveillez l’importation automatique, jusqu’à trois fichiers à la fois.",
  "category": "sharing",
  "articleSlug": "request-uploader-stage-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement actuel des sources locales relu le 14/10/2026, sans vérification du déploiement en production. Sources : src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/relative-path.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Correction ciblée de l’importation automatique vérifiée le 22/10/2026 dans src/pages/upload-request/[token].astro (addFiles, start, render, annulation et reçus), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts et tests ciblés des demandes publiques. Les ajouts acceptés démarrent automatiquement, les lignes actives affichent pourcentage et octets, l’annulation retire les lignes actives et Cancel all retire celles en attente. Anciennes captures de préparation et schémas du processus examinés visuellement. Références obsolètes retirées, images conservées limitées à l’état correspondant vérifié. Date de revue globale inchangée. Aucune demande ni importation en production.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "ajouter des fichiers à une demande",
    "processus d’importation par demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "55b50f1fe41f98bcbcee6115223a8a2840517ecfebf5b5dfdba037a196e31d29"
}
---
Les fichiers acceptés commencent à être importés dès l’ajout. Il n’y a ni bouton d’importation distinct ni pause garantie pour les vérifier. Contrôlez les fichiers sources, la destination et les règles avant de valider une sélection, de déposer un dossier ou de coller des fichiers.

## Étapes

1. Ouvrez la demande active et lisez sa destination, son expéditeur, son message et ses conditions. Renseignez **Your name (optional)** et **Your email (optional)** seulement pour les utiliser dans le nom du dossier d’importation.
2. Vérifiez les fichiers et l’arborescence sur votre appareil avant ajout. Sur ordinateur, choisissez **Browse files** ou **Choose a folder**, cliquez sur la zone de dépôt, glissez-y une arborescence ou collez des fichiers copiés. Sur écran tactile, **Photo library**, **Take a photo** et **Browse files** remplacent le glisser-déposer. Chacun de ces ajouts peut lancer aussitôt l’envoi des fichiers acceptés.
3. Surveillez le registre après chaque ajout. Les lignes actives montrent le pourcentage et les octets transférés. Sélectionner ou déposer un dossier conserve les chemins relatifs. Un fichier est ignoré si son nom, sa taille, sa date de modification et son chemin correspondent à une ligne de la file locale. C’est un contrôle des doublons de sélection, pas des octets du contenu.
4. Retirez une ligne indésirable en attente ou refusée avec ×. Une ligne active propose **Cancel _filename_** et disparaît après annulation. L’envoi étant automatique, annuler ne garantit ni qu’aucun octet n’a atteint dosya ni que la finalisation serveur a été annulée.
5. Lisez chaque ligne **cannot be sent**. Corrigez le problème du fichier source avant d’ajouter son remplacement, dont l’importation démarre aussi automatiquement. Les lignes acceptées en file comptent dans les places provisoires. Les lignes refusées ou en échec ne réduisent pas le nombre de places restantes calculé localement.
6. Gardez la page ouverte pendant l’exécution automatique. dosya envoie au plus trois fichiers à la fois. Au-delà de 50 Mio, un fichier est découpé en parties de 10 Mio, dont trois au plus sont en transit simultané pour ce fichier. Attendez les coches de réussite et le reçu avant de conclure à la livraison.

## Résultat attendu

Les lignes acceptées entrent automatiquement dans la file et gardent la structure des dossiers. Les refus préalables n’envoient aucun contenu. Retirer une ligne en attente empêche son démarrage local. Annuler une ligne active ne prouve pas l’absence de copie serveur. Vérifiez les lignes reçues et le reçu avant de renvoyer ou de retirer un envoi.

**Cancel all** annule les requêtes actives du navigateur et retire les lignes en attente. N’ajoutez à nouveau un fichier annulé qu’après avoir vérifié sa non-réception par le serveur. L’abandon multipart et la libération de place sont tentés sans garantie. Consultez le guide d’importation en cas de résultat incertain.
**Avec les dossiers par personne, dosya choisit le nom à partir du nom saisi, l’adresse invitée résolue par le jeton au porteur `?r=`, l’adresse e-mail saisie, le dossier racine déposé, puis le code invité, dans cet ordre.**

## Guides associés

- [Importer par une demande de fichiers](/sharing/request-upload)
- [Dépanner une demande](/sharing/troubleshoot-file-request)