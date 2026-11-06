---
{
  "articleId": "hc-request-recipients",
  "locale": "fr",
  "revision": 1,
  "title": "Inviter des personnes à importer des fichiers et suivre leurs envois",
  "summary": "Envoyez et renvoyez des invitations d’importation individuelles. Interprétez En attente et Importé et comprenez les effets du transfert et du retrait, ainsi que les limites de livraison.",
  "category": "sharing",
  "articleSlug": "request-recipients",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales le 14/10/2026 : apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/uploads.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/repo/repo-d1/requests.ts et tests ciblés du dépôt de données et des points d’entrée. Vérification des 100 premières adresses à la création, des ajouts ultérieurs unitaires sans plafond total distinct, des doublons normalisés en minuscules, des limites des horodatages d’envoi, de l’attribution par jeton destinataire sans vérification de messagerie, du statut au premier fichier terminé, et des effets du transfert et du retrait. Les captures existantes des destinataires restent exactes.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-uploader-confirm-invite",
    "hc-request-upload",
    "hc-request-manage"
  ],
  "keywords": [
    "destinataires de demande de fichiers",
    "inviter des clients à importer",
    "suivre les envois de fichiers",
    "demande de fichiers en attente",
    "renvoyer une invitation d’importation",
    "statut d’importation du destinataire",
    "collecte de fichiers par e-mail"
  ],
  "sourceRevision": 3,
  "sourceHash": "4c04358f55750354845212e44f6da83ae802c92285f35cf46caef8811b2eb474"
}
---
Choisissez **Par e-mail** pour que dosya envoie à chacun une URL propre et associe sa première importation terminée à son adresse. Ces invitations donnent des indications de livraison et d’attribution. Elles ne réservent pas la demande de fichiers aux invités et ne prouvent pas le contrôle de leur messagerie.

Ajoutez un mot de passe si l’URL seule ne doit pas donner accès aux commandes d’importation.

## Étapes : envoyez la liste initiale

1. Ouvrez **Demandes de fichiers** et sélectionnez **Créer une demande**.
2. Gardez **Par e-mail** sélectionné.
3. **Ajoutez chaque destinataire.** Saisissez une adresse, appuyez sur Entrée, virgule ou Espace. La fenêtre retire les espaces aux extrémités, convertit en minuscules et ignore les doublons déjà saisis.
4. Ajoutez un titre et un message reconnaissables par les destinataires.
5. Choisissez l’expiration, **Destination de l’importation** et l’option **Regrouper les fichiers par personne dans des dossiers distincts**.
6. Ajoutez un mot de passe ou des **Options avancées** au besoin.
7. Sélectionnez **Envoyer la demande**.
8. Ouvrez **Destinataires** sur la nouvelle ligne et vérifiez les adresses enregistrées.

La création traite les adresses valides dans l’ordre et en accepte au plus 100. L’API n’enregistre les destinataires que si le transport d’e-mail est configuré. La livraison en production est asynchrone par rapport à la messagerie : une invitation enregistrée ou une heure d’envoi ne prouve pas sa réception.

Chaque destinataire reçoit le même jeton de demande de base et une valeur unique dans l’URL. L’e-mail nomme l’expéditeur et la demande, et peut inclure le message et l’expiration.

## Ajoutez une personne après création

1. Ouvrez **Destinataires** sur la ligne de demande.
2. Saisissez une adresse sous **Ajouter une adresse e-mail…**.
3. Sélectionnez **Ajouter et envoyer**.
4. Vérifiez que l’adresse apparaît **En attente**.

Chaque ajout ultérieur accepte une adresse. Ce point de terminaison n’applique ni la limite des 100 premières adresses à la création ni un plafond total distinct. Réservez-le aux ajouts nécessaires, pas aux envois de masse.

Les adresses sont comparées sans tenir compte de la casse. Une adresse existante renvoie **This email is already a recipient**. Renvoyez l’invitation depuis sa ligne au lieu de changer les majuscules. Une saisie invalide affiche **Saisissez une adresse e-mail valide.** dans la fenêtre ou **Valid email is required** depuis l’API.

Ajouter des destinataires exige de pouvoir gérer la demande et d’avoir le droit d’importation de l’espace, puisque l’invitation délègue cet accès. Un rôle avec **view_all_shares** gère toute demande, **view_own_shares** uniquement celles du créateur. Un membre limité à un dossier ne gère que les demandes dont la destination est dans son périmètre.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Fenêtre Destinataires : une adresse avec importation terminée, deux en attente, Ajouter et envoyer, Tout renvoyer et commandes Renvoyer individuelles." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Ajoutez une adresse ou renvoyez l’invitation d’une ligne en attente dans cette fenêtre. Le statut du destinataire et le dernier envoi enregistré sont deux champs distincts. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

## Renvoyez une invitation

Sélectionnez **Renvoyer** près d’une adresse, ou **Tout renvoyer** pour traiter toutes les lignes sans heure **Importé**. L’application web envoie ces rappels un par un.

Le point de terminaison actualise l’heure d’envoi quand la fonction d’e-mail se termine. Celle-ci peut aussi se terminer si l’adresse est exclue des envois ou si une erreur du fournisseur ou du réseau est traitée. L’heure ne prouve donc ni l’acceptation par le fournisseur ni la réception. Une exception ordinaire renvoie **Failed to send email** sans changer l’heure. Une erreur de migration d’espace est propagée et produit une réponse 503 à réessayer. **Tout renvoyer** indique le nombre de lignes en attente pour lesquelles un renvoi a été tenté, mais continue malgré les échecs individuels. Rouvrez la fenêtre et vérifiez les lignes : le résumé ne prouve pas la livraison.

Le renvoi réutilise le jeton destinataire existant. Il ne crée pas de demande, ne réinitialise pas l’expiration, ne change pas le mot de passe et ne restaure pas les places de fichiers utilisées.

## Comprenez En attente et Importé

Une URL destinataire valide affiche **Sending as** avec l’adresse enregistrée et masque le champ e-mail facultatif. Aucun code à six chiffres n’est envoyé ni demandé. Le jeton destinataire est l’identifiant d’attribution.

**En attente** signifie qu’aucun fichier importé n’a été enregistré pour cette ligne. Cela ne veut pas dire que le message est non lu, non livré ou ignoré.

**Importé** est horodaté au premier petit fichier enregistré ou à la fin d’une importation multipart utilisant ce jeton destinataire. L’heure reste celle de la première réussite. Les fichiers suivants ne créent pas d’autre statut.

Ouvrez le détail pour comparer le résumé des destinataires au tableau des importations. Une adresse peut envoyer plusieurs fichiers. Le nombre de destinataires ayant importé et celui des fichiers reçus mesurent des choses différentes.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-status-2026-10-12.webp"><img src="/screenshots/request-recipient-status-2026-10-12.webp" alt="Détail de demande avec Destinataires déplié : une adresse marquée Importé, deux en attente et trois fichiers reçus identifiés par personne." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Repérez les personnes ayant terminé au moins un transfert grâce au statut, puis vérifiez les fichiers réellement reçus dans le tableau. <a href="/screenshots/request-recipient-status-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

## Identité et transfert d’invitations

L’invitation autorise le détenteur de son URL, sans connexion au compte ni vérification de messagerie. Toute personne recevant cette URL transférée peut :

- voir **Sending as** avec l’adresse invitée ;
- envoyer des fichiers attribués à cette adresse ;
- voir les anciens fichiers associés à ce jeton destinataire ;
- retirer ces envois visibles tant que la demande est active.

Le champ facultatif **Your name** est libre. Il aide à nommer une personne ou une équipe, sans vérifier son identité.

Si un transfert accidentel pose problème, ajoutez un mot de passe et transmettez-le séparément. Il ajoute un contrôle partagé, tandis que le jeton conserve l’attribution. Aucun ne prouve qui tenait l’appareil.

Un lien de partage de fichiers restreint suit un autre processus : code à six chiffres par e-mail, cinq tentatives avec un code erroné et autorisation destinataire vérifiée de 30 minutes. Les invitations de demandes de fichiers ne suivent pas ce processus.

## Retirez un destinataire ou fermez l’accès

Retirer une ligne de **Destinataires** supprime son suivi. Cela ne permet pas de :

- révoquer le jeton de demande de base ;
- fermer la page d’importation ;
- retirer les fichiers déjà reçus ;
- rappeler un e-mail déjà livré ;
- garantir qu’une URL destinataire copiée n’ouvre plus la demande publique.

Après retrait, l’ancienne valeur destinataire ne correspond plus à l’adresse. La demande de base restant publique, l’URL peut encore s’ouvrir anonymement et permettre une importation sans l’attribution retirée, sauf si un autre contrôle la bloque.

Pour couper immédiatement tout accès futur, révoquez la demande. La révocation est définitive et avertit les destinataires enregistrés. Les fichiers dont l’importation est terminée restent au propriétaire de l’espace. Changez ou ajoutez le mot de passe pour remplacer le secret partagé sans fermer le jeton.

## Retrait des envois et conservation

Retirer un destinataire conserve ses fichiers dont l’importation est terminée dans la destination et le registre. Le propriétaire peut les gérer depuis **Fichiers**. Une suppression ordinaire les place dans **Supprimé** sans réduire le compteur d’importations de la demande.

Le retrait public par la personne qui a importé diffère. Si la personne retire un fichier reçu depuis la page encore active avec le même jeton destinataire ou cookie visiteur, dosya le purge définitivement, réduit le compteur et libère le stockage. Aucune récupération en corbeille n’est possible.

## Dépannage

**Aucune invitation reçue.** Vérifiez l’adresse et les indésirables. Si la personne s’est désabonnée des invitations dosya, elle peut ouvrir la page de désabonnement d’un ancien message et choisir **Undo, and start receiving them again**, puis vous pouvez renvoyer. Si l’heure avance mais les messages n’arrivent jamais, cessez les renvois. Contactez l’[assistance dosya](https://dosya.dev/contact/) avec le titre de la demande, l’adresse, l’heure de tentative et le fuseau. Ne donnez ni URL ni mot de passe. Transmettez le lien de base manuellement seulement si perdre l’attribution est acceptable.

**L’adresse est déjà destinataire.** Retrouvez sa ligne en minuscules et renvoyez l’invitation. dosya n’ajoute pas de variante de casse.

**La ligne reste En attente malgré une importation annoncée.** Vérifiez que la personne a utilisé cette URL destinataire exacte et obtenu un reçu. L’URL de base, un transfert interrompu ou l’URL d’un autre destinataire ne marque pas l’adresse attendue.

**Un destinataire retiré ouvre encore la page.** C’est prévu pour une URL au porteur. Ajoutez ou changez le mot de passe, ou révoquez la demande pour la fermer immédiatement.

**L’invitation nomme le mauvais expéditeur ou la mauvaise demande.** Faites interrompre l’action et vérifier l’invitation par un canal connu avant toute sélection de fichiers.

## Résultat attendu

Le propriétaire voit chaque adresse enregistrée, l’heure du dernier envoi et l’état de la première importation terminée. Le détail liste les fichiers réels et les noms associés aux personnes qui importent. L’invité peut envoyer sans créer de compte dosya.

## Guides associés

- [Créer une demande de fichiers client](/sharing/file-request)
- [Protéger la demande par mot de passe](/sharing/request-password)
- [Vérifier une invitation avant importation](/sharing/request-uploader-confirm-invite)
- [Importer par une demande de fichiers](/sharing/request-upload)
- [Modifier ou révoquer une demande de fichiers](/sharing/manage-file-request)