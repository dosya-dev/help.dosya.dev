---
{
  "articleId": "hc-request-uploader-replace-rejected",
  "locale": "fr",
  "revision": 1,
  "title": "Remplacer un fichier refusé dans une demande",
  "summary": "Retirez un fichier refusé au contrôle préalable, ajoutez son remplacement conforme pour l’importer automatiquement, puis réessayez les échecs sans renvoyer les fichiers reçus.",
  "category": "sharing",
  "articleSlug": "request-uploader-replace-rejected",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement actuel des sources locales relu le 14/10/2026, sans vérification du déploiement en production. Sources : src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts. Correction ciblée de l’importation automatique vérifiée le 22/10/2026 dans src/pages/upload-request/[token].astro (addFiles, start, render, annulation et reçus), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts et tests ciblés des demandes publiques. Les ajouts acceptés démarrent automatiquement, les lignes actives affichent pourcentage et octets, l’annulation retire les lignes actives et Cancel all retire celles en attente. Anciennes captures de préparation et schémas du processus examinés visuellement. Références obsolètes retirées, images conservées limitées à l’état correspondant vérifié. Date de revue globale inchangée. Aucune demande ni importation en production.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "remplacer un fichier refusé dans une demande",
    "processus d’importation par demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "aead5931afa83ad169765d9aebe62b67878a021b8311a04d1f49e5852cf72876"
}
---
Une ligne refusée n’a jamais été importée. Lisez le motif, retirez-la et ajoutez le fichier corrigé. Réservez **Retry** aux fichiers ayant passé le contrôle préalable mais échoué pendant le transfert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" alt="Quatre étapes : lire le refus, retirer la ligne non envoyée, ajouter un remplacement corrigé et réessayer seulement un transfert en échec." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adaptez la reprise à l’état du registre : remplacez un fichier refusé localement, ou réessayez une ligne dont le transfert a commencé. <a class="workflow-map-full" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Étapes

1. Lisez le texte rouge sous l’élément. Les indications de refus préalable incluent **This file is empty**, **There is no slot left on this request**, une extension absente ou interdite et la comparaison exacte de la taille du fichier à sa limite.
2. Pour une ligne refusée avant importation, utilisez l’icône de retrait. Elle n’utilise aucune place et n’envoie aucun octet. La retirer ne supprime donc rien de dosya.
3. Préparez un remplacement corrigeant le motif : ajoutez une extension acceptée, exportez du contenu non vide, réduisez la taille individuelle ou faites relever la limite d’une demande pleine par l’expéditeur.
4. Vérifiez-le avant ajout par sélecteur de fichiers ou dossiers, glisser-déposer, collage ou commandes photo/appareil photo mobiles. S’il est accepté, l’importation démarre automatiquement. Il n’y a pas de bouton Upload distinct. Vérifiez l’absence de **cannot be sent** sur sa ligne, puis surveillez la progression.
5. Attendez sa coche de réussite et son reçu. Les fichiers dont l’importation est déjà terminée restent au-dessus de la séparation datée, sans réintégrer la file active.
6. Pour une ligne en échec après début de transfert, vérifiez le reçu et les anciens envois qui réapparaissent avant **Retry** si le résultat est incertain. Sur la même page chargée, une reprise de gros fichier réutilise la session, mais retente chaque partie de 10 Mio depuis la première. Le serveur confirme les numéros déjà enregistrés sans nouvel envoi au stockage objet. **Discard _filename_** tente d’abandonner la session et de libérer sa place. Ni le retrait local ni la réponse d’abandon ne garantit la récupération immédiate de la place. Consultez le guide d’importation pour une session terminée ou un accès expiré.

## Résultat attendu

L’élément local invalide ne quitte pas le navigateur. Son remplacement corrigé est importé une fois, et les fichiers importés précédemment restent dans le registre de réception.

Une réponse 403 suspend les lignes restantes et ouvre **Your access timed out**. Ressaisissez le mot de passe de la demande pour continuer.
Une coupure de connexion peut afficher **The connection dropped. Nothing was saved.** pour un petit fichier. Ce message client ne prouve pas que le serveur n’a rien stocké avant de perdre sa réponse. Vérifiez les anciens envois qui réapparaissent et faites contrôler la destination par l’expéditeur avant de réessayer en cas de doute.

## Guides associés

- [Importer par une demande de fichiers](/sharing/request-upload)
- [Dépanner une demande](/sharing/troubleshoot-file-request)