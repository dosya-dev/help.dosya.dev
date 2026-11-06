---
{
  "articleId": "hc-file-request",
  "locale": "fr",
  "revision": 1,
  "title": "Créer une demande de fichiers pour un client",
  "summary": "Créez une demande de fichiers à importer, choisissez la destination et les limites, testez la page publique, puis vérifiez chaque fichier reçu dans votre espace de travail.",
  "category": "sharing",
  "articleSlug": "file-request",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales le 14/10/2026 : apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/lib/upload-request/title-folder.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/files.purge.unit.test.ts, routes multipart des demandes, src/pages/upload-request/[token].astro et tests ciblés. Vérification des libellés du propriétaire et de l’invité, rôles, modes lien/e-mail, invitations à 100 adresses, dossiers par personne par défaut, dossier de titre, contrôles de destination, mots de passe, expiration, limites de demande et d’espace, erreurs publiques, reçus de livraison, purge irréversible après retrait public et révocation irréversible de demande. Les captures de bout en bout existantes ont été examinées et restent exactes. Correction ciblée du parcours invité vérifiée le 26/10/2026 dans src/pages/upload-request/[token].astro (champs d’identité, addFiles, preflight, showClosed et affichage du reçu), apps/api/src/pages/api/upload-request/[token]/files.ts et le guide actuel d’importation par demande. Les fichiers acceptés démarrent dès l’ajout. Les champs d’identité facultatifs précèdent cet ajout, la livraison est confirmée par le reçu horodaté, et les envois ultérieurs sont reconnus par le navigateur ou le jeton du destinataire. Captures obsolètes de préparation et de lignes Received retirées. Illustration du reçu du 12/10/2026 examinée et réutilisée uniquement pour cet état. Correction des refus navigateur/serveur et du conseil sur la place utilisée par le test. Date de revue globale inchangée. Aucune demande ni importation réelle effectuée.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-recipients",
    "hc-request-manage",
    "hc-create-link"
  ],
  "keywords": [
    "créer une demande de fichiers client",
    "recevoir des fichiers sans compte",
    "lien d’importation client",
    "demande de fichiers cloud",
    "collecter des documents clients",
    "dossier de destination des demandes de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "d457e1879b513448645663fb48f1a2b81d60191c044fd89389e0340968fbefc3"
}
---
Une demande de fichiers permet à un client d’importer dans une destination choisie, sans rejoindre votre espace de travail dosya. Dans **Demandes de fichiers**, sélectionnez **Créer une demande**, choisissez **Par lien** ou **Par e-mail**, définissez les règles d’acceptation, puis testez la page destinataire avant un envoi important.

Un lien de partage donne accès à des fichiers déjà présents. Consultez [Créer un lien de partage](/sharing/create-link) si les fichiers sont dans votre espace de travail et doivent être ouverts par les destinataires.

## Avant de commencer

- Sélectionnez l’espace de travail qui recevra les fichiers. Créer une demande exige le droit **Importer**, car son URL délègue ce droit à une personne extérieure à l’espace.
- Choisissez une destination active et visible dans votre sous-arborescence autorisée. Un **verrouillage complet** configuré sur ce dossier ou un parent bloque les importations publiques, même après un déverrouillage personnel d’une heure.
- Vérifiez le stockage restant du forfait du propriétaire et le plafond de stockage total de l’espace. Les demandes de fichiers n’ont pas de réserve de stockage distincte : les octets acceptés occupent la capacité ordinaire de cet espace.
- Choisissez une URL publique accessible à son détenteur ou des invitations par e-mail. **Par lien** n’exige pas de compte. **Par e-mail** enregistre et envoie jusqu’à 100 invitations à des adresses valides par demande.
- Préparez un échantillon sans risque. Un test réussi utilise du stockage et une place dans **Fichiers max.**. Prévoyez le test et l’envoi du client : une suppression ordinaire du fichier par le propriétaire ne rend pas cette place à la demande.

## Étapes

### Construisez la demande

1. Ouvrez **Demandes de fichiers** et sélectionnez **Créer une demande**. Sur une page vide, **Créer une demande** ouvre la même fenêtre **Demander des fichiers**.
2. Dans **Demander des fichiers**, choisissez l’onglet adapté à cet envoi client :
   - **Par lien** crée une URL à copier et à diffuser.
   - **Par e-mail** exige au moins une entrée dans **Adresses e-mail** et envoie une invitation. Au-delà de 100 adresses, répartissez-les entre plusieurs demandes.
3. Renseignez **Titre (facultatif)** et **Message (facultatif)** avec les documents précis, les règles de nommage et l’échéance. N’indiquez aucun identifiant de compte.
4. Ajoutez un **Mot de passe (facultatif)** si l’URL exige un secret partagé. Après retrait des espaces de début et de fin, ce mot de passe doit compter au moins huit caractères.
5. Réglez **Expire** sur **Jamais**, **1 jour**, **7 jours**, **30 jours** ou **90 jours**. Le formulaire commence à **7 jours**. L’expiration bloque les nouvelles importations, sans supprimer les fichiers reçus.
6. Sélectionnez **Destination de l’importation**. **Racine de l’espace de travail** désigne la racine pour un membre sans restriction, ou l’ancrage assigné pour un rôle limité à un dossier.
7. Vérifiez **Regrouper les fichiers par personne dans des dossiers distincts**, activé par défaut :
   - Avec un titre, dosya crée d’abord un dossier portant ce titre dans la destination, avec un suffixe comme « (2) » si nécessaire.
   - Chaque navigateur reçoit ensuite un sous-dossier propre, nommé selon cet ordre de priorité : nom saisi, adresse de la personne invitée liée à l’URL du destinataire, adresse e-mail saisie, nom du dossier déposé ou référence d’invité de six caractères.
   - Désactivez l’option pour placer les chemins soumis directement dans la destination. L’éditeur web actuel fixe ce choix à la création. Créez une autre demande pour changer d’organisation.
8. Dépliez **Options avancées** pour préciser les règles :
   - **Extensions autorisées** accepte une liste séparée par des virgules, comme `.pdf, .docx, .jpg`. Le navigateur refuse les extensions absentes ou interdites. Ce contrôle porte sur le nom, pas sur le contenu.
   - **Taille maximale du fichier (Mo)** plafonne chaque fichier, pas l’envoi entier.
   - **Fichiers max.** compte les fichiers acceptés de toutes les personnes. Les tentatives simultanées réservent les places de façon atomique : deux clients ne peuvent pas dépasser le plafond en prenant la dernière place.
9. Pour **Par lien**, sélectionnez **Générer le lien**, conservez l’URL sous **Lien de demande de fichiers**, puis sélectionnez **Terminer**. Pour **Par e-mail**, choisissez **Envoyer la demande** et attendez **Demande envoyée**.

<figure class="help-screenshot">
  <a href="/screenshots/request-settings-2026-10-10.webp">
    <img src="/screenshots/request-settings-2026-10-10.webp" alt="Fenêtre Demander des fichiers avec Par lien, destination à la racine de l’espace et Générer le lien pour créer une URL d’importation client." width="454" height="604" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choisissez <strong>Par lien</strong>, vérifiez la destination des fichiers clients et les règles de la demande, puis sélectionnez <strong>Générer le lien</strong>. <a href="/screenshots/request-settings-2026-10-10.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-created-2026-10-10.webp">
    <img src="/screenshots/request-created-2026-10-10.webp" alt="Demande client créée : lien de demande de fichiers, commande Copier et bouton Terminer." width="454" height="298" loading="lazy" decoding="async" />
  </a>
  <figcaption>Conservez l’URL complète avec <strong>Copier</strong>. Une fois l’adresse enregistrée, <strong>Terminer</strong> ferme la fenêtre de résultat. <a href="/screenshots/request-created-2026-10-10.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

### Testez la page publique d’importation

1. Collez l’adresse d’importation client dans une fenêtre privée. Comparez l’identité de l’espace, le titre, le message, l’échéance et les places restantes au formulaire du propriétaire.
2. Si un mot de passe est demandé, saisissez celui de la demande et sélectionnez **Unlock**. Cette autorisation d’accès propre à la demande dure 30 minutes. Elle est indépendante du mot de passe du compte dosya.
3. Avant d’ajouter des fichiers, vous pouvez renseigner **Your name (optional)** et, s’il apparaît, **Your email (optional)**. Ces indications servent à organiser les envois, sans vérifier l’identité de la personne.
4. Vérifiez sur votre appareil le nom, le contenu et la taille de l’échantillon. Utilisez **Browse files**, **Choose a folder** ou **Drop files here**. Sur écran tactile, **Photo library**, **Take a photo** et **Browse files** peuvent apparaître. L’ajout, le dépôt ou le collage de fichiers acceptés lance automatiquement l’importation. Il n’y a pas de bouton Upload distinct.
5. Surveillez **This transfer**. Les lignes actives indiquent les octets transférés et le pourcentage, les lignes refusées le motif. Une ligne en attente ou refusée propose **Remove**, un transfert actif **Cancel**. L’envoi peut avoir commencé : l’annuler ne prouve pas qu’aucun fichier n’est arrivé au serveur.
6. Gardez la page ouverte jusqu’au reçu vert indiquant que le demandeur **has this file** ou **has these _N_ files**. Il précise la taille reçue, la date et l’heure locales et la référence de la demande. Un nom dans la file ou un pourcentage ne confirme pas la livraison.
7. Si l’autorisation par mot de passe expire pendant un long transfert, ressaisissez-le sous **Your access timed out** et choisissez **Unlock and continue**. Pour un autre échec, lisez le message de la ligne et le [guide d’importation](/sharing/request-upload) avant de réessayer. En cas de doute, vérifiez les envois précédents et la destination du propriétaire avant d’ajouter à nouveau le fichier.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp">
    <img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Reçu de demande de fichiers indiquant le demandeur, la taille reçue, l’heure et la référence. Un fichier refusé figure au-dessus." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le reçu vert confirme la livraison acceptée. Une ligne refusée peut rester au-dessus. Vérifiez les fichiers reçus avant de confirmer au client la livraison du lot entier. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

### Vérifiez les fichiers reçus

1. Revenez dans **Demandes de fichiers** et ouvrez le détail de la demande. Rechargez l’onglet s’il était déjà ouvert.
2. Comparez les noms et tailles attendus par le client aux lignes reçues. Repérez l’envoi avec la taille totale, l’heure et la référence du reçu. Celui-ci n’énumère pas les noms de fichiers.
3. Ouvrez **Fichiers** et examinez la destination configurée. Si les dossiers par personne sont activés, suivez le dossier du titre puis celui de la personne, au lieu de chercher au niveau sélectionné.
4. Confirmez au client l’acceptation seulement quand les deux parties s’accordent sur le fichier reçu. Les envois ultérieurs sont associés au cookie du navigateur ou au lien d’invitation propre au destinataire. Aucun de ces mécanismes ne fait d’un nom saisi une preuve d’identité.

<figure class="help-screenshot">
  <a href="/screenshots/request-owner-receipt-2026-10-10.webp">
    <img src="/screenshots/request-owner-receipt-2026-10-10.webp" alt="Détail de la demande côté propriétaire : client-example.txt importé, avec sa taille et les informations d’envoi." width="1160" height="720" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le propriétaire vérifie l’envoi client terminé dans le tableau des fichiers importés, puis retrouve le même fichier dans son dossier de destination. <a href="/screenshots/request-owner-receipt-2026-10-10.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

## Résultat attendu

Le client voit le reçu horodaté, le propriétaire retrouve le même nom et la même taille en octets dans le détail de la demande, et le fichier existe dans l’arborescence de destination choisie. L’importation occupe le stockage ordinaire de l’espace de travail, sans y ajouter le client comme membre.

## Limites et refus exacts

Les règles de la demande et les plafonds de stockage du forfait du propriétaire et de l’espace s’appliquent. La limite la plus stricte prévaut.

<div class="help-table" role="region" aria-label="File request limits and responses; scroll horizontally on narrow screens" tabindex="0">

| Situation | Réponse du navigateur ou de l’importation |
| --- | --- |
| Demande fermée | **This request was closed** |
| Échéance dépassée | **This request has expired** |
| Nombre de fichiers atteint | **This request has reached its file limit.** |
| Limite par fichier de la demande dépassée | **File is too large. Maximum size is N.N MB** |
| Extension refusée | Le navigateur affiche **.ext is not accepted here - send …**. Lors de l’importation, le refus peut être **File type .ext is not allowed. Accepted: …** |
| Extension absente avec un filtre actif | **This file has no extension, so its type cannot be checked** |
| Verrouillage complet ajouté à la destination | **This upload request can no longer accept files.** |
| Stockage de l’espace épuisé | Refus de quota de stockage. Le propriétaire doit libérer de la capacité ou changer de forfait |

</div>

Le navigateur contrôle les fichiers avant le début, puis le serveur revérifie les règles actives pendant l’importation. Un autre client peut avoir utilisé une place ou du stockage depuis le chargement de la page.

Des champs vides n’imposent aucune limite propre à la demande sur les extensions, la taille par fichier ou leur nombre. Les limites de stockage du forfait du propriétaire et le plafond total de l’espace peuvent encore entraîner le refus de nouveaux octets. **Jamais** supprime seulement l’échéance de la demande, sans ajouter de stockage.

## Gérez ou terminez la collecte

Tant que la demande est active, son détail propose **Copier l’URL**, **Modifier**, **Destinataires**, le tableau des fichiers reçus et **Révoquer**. Modifier les règles futures ne revérifie pas les importations terminées. Changer la destination ne déplace pas les fichiers déjà reçus.

La révocation est irréversible et bloque les futurs appels simples et multipart. Elle avertit les destinataires enregistrés, mais conserve leurs fichiers dont l’importation est terminée dans l’espace et le registre du propriétaire. Consultez [Modifier ou fermer une demande de fichiers](/sharing/manage-file-request) avant de supprimer les éléments conservés.

## Dépannage

**Impossible de créer la demande dans un dossier.** Vérifiez qu’il existe, se trouve dans votre sous-arborescence et est visible pour votre rôle. Une destination masquée paraît absente. Un verrouillage complet configuré renvoie `folder_locked`. Le déverrouillage personnel est ignoré, car l’URL publique dure plus longtemps que cette autorisation.

**Une invitation n’est pas arrivée.** La demande peut exister même si l’envoi échoue après sa création. Copiez son URL dans **Demandes de fichiers**, vérifiez l’adresse et utilisez les commandes des destinataires pour renvoyer l’invitation sans créer de demande en double.

**L’expéditeur voit un nom de fichier sans reçu.** L’importation des fichiers acceptés démarre automatiquement. Demandez-lui de garder la page ouverte et de lire la progression ou le refus sur la ligne. Un nom sous **This transfer** ne confirme rien à lui seul. Si la connexion s’est interrompue sans résultat clair, vérifiez le détail et la destination avant un nouvel essai pour éviter un doublon.

**Le client voit un refus de stockage.** Seul un membre de l’espace peut libérer de la capacité, relever le plafond ou changer le forfait du propriétaire. La personne extérieure ne peut pas le résoudre en se connectant ou en changeant de navigateur.

**Une grosse importation s’est arrêtée après révocation, expiration ou verrouillage de destination.** Ces contrôles s’appliquent tout au long du transfert multipart. Au besoin, rouvrez la collecte avec une échéance future, ou créez une autre demande après résolution du verrouillage configuré. Un jeton révoqué ne peut pas être réactivé.

## Questions fréquentes

### Le client a-t-il besoin d’un compte dosya ?

Non. L’URL publique autorise l’importation selon son mot de passe, son échéance, sa destination et ses règles applicables aux fichiers.

### Une demande de fichiers envoyée par e-mail est-elle privée ?

Une invitation peut identifier un destinataire enregistré. Mais toute personne détenant l’URL simple de la demande peut accéder à la page publique, sauf protection par mot de passe. Diffusez les adresses de demandes sensibles avec prudence.

### Peut-on retirer un fichier envoyé ?

La page publique peut proposer **Remove** au même visiteur tant que la demande reste utilisable. La confirmation purge définitivement le fichier reçu, ses versions, ses enregistrements de partage et les objets stockés référencés. Ce retrait contourne **Supprimé** : ni l’expéditeur ni le propriétaire ne peut récupérer le fichier dans la corbeille dosya. La commande ordinaire **Supprimer** du propriétaire dans **Fichiers** diffère : le fichier placé sous **Supprimé** suit la durée de conservation de l’espace jusqu’à sa purge.

## Guides associés

- [Importer par une demande de fichiers](/sharing/request-upload)
- [Définir les limites d’une demande de fichiers](/sharing/request-limits)
- [Inviter des destinataires et suivre les envois](/sharing/request-recipients)
- [Modifier ou fermer la demande](/sharing/manage-file-request)
- [Résoudre un refus d’envoi](/sharing/troubleshoot-file-request)