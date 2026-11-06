---
{
  "articleId": "hc-request-uploader-confirm-invite",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier une invitation de demande de fichiers avant importation",
  "summary": "Vérifiez l’expéditeur, l’espace, l’adresse destinataire, les règles et le reçu final avant de transmettre des fichiers par une invitation d’importation client.",
  "category": "sharing",
  "articleSlug": "request-uploader-confirm-invite",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales le 14/10/2026 : src/pages/upload-request/[token].astro, apps/api/src/lib/email/file-request-templates.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/upload-request/visitor.ts, apps/api/src/lib/upload-request/uploader-folder.ts et tests ciblés des demandes publiques. Vérification des informations visibles avant et après déverrouillage, de l’attribution par jeton sans vérification de messagerie, des règles et de la référence, de la sélection comparée au reçu, de la reconnaissance des anciens envois et du retrait définitif par leur auteur. L’ancienne capture de préparation manuelle est obsolète et retirée dans la correction suivante. Correction ciblée de l’importation automatique vérifiée le 22/10/2026 dans src/pages/upload-request/[token].astro (addFiles, start, render, annulation et reçus), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts et tests ciblés. Les ajouts acceptés démarrent automatiquement, les lignes actives affichent pourcentage et octets, l’annulation retire les lignes actives et Cancel all retire les lignes en attente. Anciennes captures de préparation et schémas du processus examinés visuellement : références obsolètes retirées, images conservées limitées à l’état correspondant vérifié. Date de revue globale inchangée. Aucune demande ni importation en production.",
  "related": [
    "hc-request-upload",
    "hc-request-password",
    "hc-request-troubleshoot",
    "hc-request-recipients",
    "hc-named-recipients"
  ],
  "keywords": [
    "vérifier une invitation de demande de fichiers",
    "importation sûre de fichiers clients",
    "confirmer l’expéditeur d’une demande d’importation",
    "lien d’importation destinataire",
    "collecte de fichiers sécurisée",
    "vérifier les règles d’une demande de fichiers",
    "reçu d’importation"
  ],
  "sourceRevision": 4,
  "sourceHash": "4539f6d4288a41fb81d301e6651ba62b75847f9a9c2180b7070a6007d7d243db"
}
---
Une invitation de demande de fichiers permet d’envoyer dans l’espace de travail dosya d’une autre personne sans le rejoindre. Vérifiez l’expéditeur et le contexte avant de choisir des fichiers. L’URL propre au destinataire est un identifiant au porteur : elle attribue les envois à l’adresse invitée sans prouver qui a ouvert l’e-mail.

## Étapes : vérifiez le message d’invitation

Confirmez dans une conversation antérieure ou par un canal connu que la personne ou l’organisation attend ces fichiers. Dans l’invitation, comparez :

- le nom de l’expéditeur ;
- le titre et le message de la demande ;
- l’expiration indiquée, si présente ;
- le domaine de destination du lien d’importation.

La page d’importation de fichiers doit être sur dosya.dev. Une copie, une URL raccourcie ou un domaine ressemblant n’est pas fiable du seul fait de l’identité visuelle dosya. N’y saisissez ni mot de passe de compte dosya, ni clé API ou de récupération, ni données de paiement.

Si la demande est inattendue, contactez l’expéditeur par une adresse ou un numéro connu, au lieu de répondre seulement au nouveau message.

## Vérifiez la page publique avant de choisir les fichiers

1. Ouvrez l’URL complète de l’invitation dans un navigateur à jour.
2. Lisez le nom de l’espace en haut et la ligne **Requested by** si le nom du demandeur est disponible.
3. **Vérifiez l’objet de la demande.** Comparez le titre et le message au travail convenu.
4. Vérifiez **Sending as**. Une invitation personnelle doit afficher l’adresse e-mail prévue et masquer le champ e-mail libre.
5. Examinez **Accepts**, **Per file** et **Slots** si ces règles sont définies.
6. Notez **Your folder** et **Your code** si le demandeur a activé les dossiers distincts par personne.
7. Gardez la **Reference** affichée pour décrire la demande à l’expéditeur au besoin.
8. **Lisez la destination de stockage.** Les fichiers vont dans le stockage dosya de l’espace nommé. Seuls ses membres peuvent les ouvrir depuis l’espace.

La valeur destinataire de l’URL correspond directement à l’adresse enregistrée. Aucun code de vérification à six chiffres n’est envoyé par e-mail. Une invitation transférée peut donc afficher l’adresse d’un autre et lui attribuer la prochaine importation terminée. Si **Sending as** est incorrect, demandez votre propre invitation.

## Déverrouillez une demande en toute sécurité

Une demande protégée par mot de passe montre d’abord le titre, le demandeur si disponible et l’espace destinataire. Elle masque le message, les règles applicables aux fichiers et le sélecteur d’importation.

Obtenez le mot de passe de la demande par le canal convenu. Ce n’est pas celui du compte dosya. Saisissez-le dans **Password**, effectuez la vérification humaine si proposée, puis choisissez **Unlock**.

Cinq tentatives sont permises par jeton de demande et IP sur 15 minutes. Un déverrouillage réussi donne 30 minutes d’accès au navigateur. Si **Your access timed out** apparaît pendant le transfert, saisissez le secret actuel et sélectionnez **Unlock and continue**.

Après déverrouillage, revérifiez l’expéditeur, le destinataire et les règles applicables aux fichiers, masqués avant la saisie.

## Vérifiez les fichiers avant ajout, puis surveillez This transfer

L’importation des fichiers acceptés démarre dès leur ajout, sans bouton d’importation final. Avant de valider la sélection, de déposer des fichiers ou de les coller sur la page :

1. Vérifiez chaque nom et le contenu du fichier sur votre appareil. Écartez les fichiers sans rapport ou confidentiels avant ajout.
2. **Vérifiez les tailles.** Comparez chaque fichier source au plafond par fichier et ne dépassez pas les places restantes.
3. **Examinez les chemins.** Vérifiez l’arborescence des dossiers sources pour n’inclure que les descendants voulus.
4. Renseignez **Your name (optional)** seulement si cette indication aide le destinataire. Ce texte libre n’est pas vérifié.
5. Choisissez **Browse files**, **Choose a folder**, ou l’action photo/appareil photo disponible sur écran tactile. Valider ajoute les fichiers et lance automatiquement les lignes acceptées.
6. Surveillez **This transfer** : progression, motifs de refus et coches de réussite. Une ligne en attente peut être retirée, une ligne active annulée. Ni l’annulation ni l’absence de reçu ne prouve qu’aucune copie n’existe sur le serveur.

Un nom affiché ne prouve pas la livraison. Le transfert peut déjà être en cours. Vérifiez les lignes réussies, le reçu et les envois antérieurs qui réapparaissent pour confirmer le résultat.

Pour une collecte inconnue, un petit échantillon non confidentiel permet de vérifier le format accepté. N’utilisez ni document d’identité, ni mot de passe, ni secret de production pour tester.

## Confirmez la réception par dosya

Pendant le transfert, chaque ligne indique les octets et le pourcentage. Une fois le transfert terminé, le fichier rejoint le registre daté et un reçu confirme que le demandeur a le ou les fichiers. Il indique le total reçu en octets, la date et l’heure locales et la référence de la demande.

Ce reçu signifie que dosya a enregistré le fichier pour la demande. Il ne prouve pas que le demandeur l’a ouvert, approuvé ou conservé.

Avec la même URL destinataire, dosya peut montrer sur un autre appareil les fichiers antérieurs associés à cette adresse invitée. Un visiteur anonyme du lien de base est reconnu par un cookie : changer de navigateur peut lui faire perdre cet historique.

Ne renvoyez pas un fichier faute d’accusé de réception par e-mail. Vérifiez d’abord le reçu de la page ou demandez au propriétaire de consulter le détail de la demande.

## Retirez un envoi effectué par erreur

Tant que la demande est active, la commande de retrait près d’un ancien élément **Received** permet à son auteur de le retirer. dosya l’autorise via le jeton destinataire et/ou le cookie visiteur utilisé pour l’importation.

Le retrait est définitif. Il purge le fichier, ses versions et les liens de partage associés, libère le stockage mesuré de l’espace et rend la place à la demande. L’élément ne passe pas par **Supprimé**. Le propriétaire ne peut donc pas le restaurer depuis la corbeille.

Cette commande ne retire pas le fichier d’une autre personne. Elle cesse aussi de fonctionner après expiration ou révocation. Contactez aussitôt le propriétaire si la demande fermée contient un envoi erroné.

Une suppression ultérieure depuis **Fichiers** par le propriétaire diffère : le fichier reste récupérable et occupe du stockage de l’espace pendant la durée de conservation. Elle ne rend pas de place à la demande de fichiers.

## Arrêtez et vérifiez par un autre canal si

- La demande arrive sans contexte préalable.
- L’espace, le demandeur, le titre ou l’objectif diffère de la conversation.
- **Sending as** affiche une autre adresse.
- L’URL est incomplète, raccourcie ou hors du domaine dosya attendu.
- Les règles demandent des types de fichiers plus larges ou plus de données que convenu.
- La page demande des identifiants de compte au lieu du mot de passe de la demande.
- La page affiche **No request at this link**, **This request has expired** ou **This request was closed**.

Le propriétaire peut reporter l’échéance d’une demande expirée. Une demande révoquée ne se réactive pas : il faut émettre un autre jeton.

## Dépannage

**L’invitation s’ouvre mais mon adresse manque.** Vous avez peut-être le lien de base ou une valeur destinataire invalide. Si l’attribution compte, faites renvoyer votre invitation personnelle par le propriétaire.

**La page affiche l’adresse e-mail d’un autre.** Fermez-la sans importer. Un lien destinataire transféré attribuerait vos fichiers à cette adresse.

**Un fichier choisi est refusé.** Suivez son message précis d’extension, de taille, de fichier vide ou de place. Ne masquez pas le contenu en renommant le suffixe.

**La connexion s’est arrêtée après le début.** Gardez la page ouverte. Pour un gros fichier, **Retry** peut reprendre la même session sur cette page. Actualiser la page fait perdre les objets File sélectionnés dans le navigateur. Vérifiez le reçu daté avant de recommencer.

**L’expéditeur ne peut pas être confirmé.** Quittez la page et contactez l’organisation par un canal officiel auquel vous faites déjà confiance.

## Résultat attendu

Le contexte correspond à l’accord. **Sending as** affiche l’adresse prévue si le lien est personnalisé. Chaque élément respecte les conditions visibles et le registre final daté nomme exactement les fichiers reçus par dosya.

## Guides associés

- [Importer par une demande de fichiers](/sharing/request-upload)
- [Déverrouiller une demande protégée par mot de passe](/sharing/request-password)
- [Résoudre une importation refusée ou incomplète](/sharing/troubleshoot-file-request)
- [Inviter des personnes et suivre leurs importations](/sharing/request-recipients)
- [Vérifier une invitation de partage nominative](/sharing/named-recipients)