---
{
  "articleId": "hc-request-destination-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir la destination des fichiers demandés",
  "summary": "Choisissez où arrivent les fichiers demandés, comprenez le rôle de la racine et des dossiers par personne, puis vérifiez la destination avant d’inviter des personnes extérieures.",
  "category": "sharing",
  "articleSlug": "request-destination-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts et apps/api/src/lib/upload-request/guard.ts. Le comportement en production n’a pas été testé.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "dossier de destination de demande",
    "gestion des demandes de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e48bb384b61edb7dd249eb84de53c966da53df8972fac4aca0c9eab64714ff"
}
---
La **Destination de l’importation** détermine où dosya stocke chaque envoi accepté. Choisissez-la avant de diffuser le lien : sélectionner un autre dossier ensuite ne concerne que les importations futures.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre : choisir la destination d’importation, décider de créer des dossiers par personne et vérifier un fichier test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Définissez l’emplacement de stockage dans l’espace et l’organisation des dossiers avant l’envoi des invitations. Vérifiez ensuite le chemin avec un envoi contrôlé. <a class="workflow-map-full" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Avant de choisir

La fenêtre de création web propose un sélecteur de dossier, absent des formulaires de bureau et mobiles. Leurs demandes utilisent la racine effective de l’espace de travail. Pour un dossier de réception précis, utilisez l’application web.

Créer une demande exige **Importer** dans l’espace de travail actuel. Pour un membre limité à un dossier, la racine effective est son ancrage assigné. Tout dossier choisi doit rester dans cette sous-arborescence. La destination doit être active, visible et accessible en écriture. Un dossier en verrouillage complet refuse les demandes. Le point de terminaison de création n’ajoute pas de condition distincte de forfait payant.

Le formulaire web active **Regrouper les fichiers par personne dans des dossiers distincts** par défaut. dosya sépare alors les envois de chaque personne sous la destination. Désactivez l’option seulement si tous les fichiers reçus doivent partager un dossier.

## Étapes

1. Dans l’application web, ouvrez **Demandes de fichiers** et choisissez **Créer une demande**.
2. Choisissez **Par e-mail** pour envoyer des invitations ou **Par lien** pour copier une URL publique.
3. Renseignez **Titre (facultatif)** et **Message (facultatif)**. Un titre clair facilite le repérage du dossier créé.
4. Ouvrez **Destination de l’importation** et choisissez le dossier actif voulu. Un champ vide affiche **Racine de l’espace de travail**. Les membres limités à un dossier restent dans leur ancrage.
5. Décidez de conserver ou non **Regrouper les fichiers par personne dans des dossiers distincts**. Cette option regroupe les fichiers de chaque personne sous l’emplacement de la demande.
6. Configurez **Expire**, **Mot de passe (facultatif)** et les **Options avancées** utiles, comme **Extensions autorisées**, **Taille maximale du fichier (Mo)** ou **Fichiers max.**.
7. Finalisez la demande. Le mode e-mail exige au moins une adresse valide et accepte au plus les 100 premières adresses soumises. Le mode lien fournit l’URL de la demande à partager.
8. Avant de la diffuser largement, importez un fichier sans risque par la page publique et vérifiez son dossier exact dans le stockage de l’espace.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Panneau des destinataires après réglage de la destination : adresses invitées et importations en attente de la demande de fichiers." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Après vérification du chemin de stockage, le panneau des destinataires indique les invitations par e-mail associées à cette demande configurée. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Comment dosya crée les dossiers

Si les dossiers par personne sont activés et que la demande porte un titre, dosya crée d’abord un dossier portant ce titre sous la destination choisie. Ce dossier devient l’emplacement de réception de la demande. Les dossiers individuels sont créés dedans. Sans titre, ils se trouvent directement sous la destination choisie.

La page publique peut utiliser une identité de destinataire vérifiée, un nom ou une adresse e-mail saisis, le nom d’un dossier déposé ou un nom d’invité généré pour construire le chemin. Les noms de dossiers sont normalisés avant stockage. La personne voit l’espace et la demande, sans pouvoir parcourir l’arborescence interne du propriétaire.

Le destinataire n’a pas besoin de compte dosya. Ses fichiers acceptés deviennent des données de l’espace, visibles aux membres autorisés selon leurs dossiers accessibles et les règles de masquage. Ils consomment le quota de stockage de l’espace de travail.

## Résultat attendu

L’importation test est acceptée une seule fois sous la destination active choisie, dans le dossier commun ou l’organisation par personne prévue. Les invitations continuent d’utiliser les mêmes règles de demande que celles vérifiées lors de la configuration.

## Dépannage

**La création affiche « You don't have upload permission in this workspace. »** Utilisez un rôle avec **Importer** ou demandez à un administrateur de l’espace de créer la demande.

**Vous recevez « Destination folder not found. »** Rouvrez le sélecteur. Le dossier peut être supprimé, masqué, appartenir à un autre espace ou dépasser le périmètre du membre actuel.

**La réponse contient « folder_locked ».** Le verrouillage complet interdit tout nouveau fichier ou dossier sous cette destination. Choisissez un autre emplacement ou faites-le déverrouiller par un membre autorisé.

**dosya ne peut pas créer le dossier portant le titre.** L’API renvoie **Could not create the “Title” folder for this request** si l’organisation par personne ne peut créer ce dossier. Vérifiez le nom, les droits d’écriture, l’état du dossier et le quota de l’espace avant de réessayer.

**La demande s’ouvre mais les importations échouent ensuite.** La destination peut être verrouillée ou le stockage de l’espace rempli après sa création. Un verrouillage ultérieur peut afficher **This upload request can no longer accept files.** Choisissez une destination disponible ou libérez du stockage avant de réessayer.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande de fichiers](/sharing/manage-file-request)