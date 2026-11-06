---
{
  "articleId": "hc-request-edit-instructions",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier les instructions d’une demande de fichiers",
  "summary": "Modifiez le titre et le message d’une demande de fichiers dans les applications compatibles, vérifiez les droits requis et ce qui change pour les personnes déjà invitées.",
  "category": "sharing",
  "articleSlug": "request-edit-instructions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans apps/web/src/components/file-request-edit-dialog.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id].ts et apps/api/src/lib/access/manage-own.ts. Le comportement en production n’a pas été testé.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "modifier les instructions d’une demande",
    "commandes du propriétaire d’une demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "b801e24ddb342385925f82dd531016423db08eb19f514a2eb9190beb681ad5c1"
}
---
Le **Titre** identifie la collecte auprès des personnes qui importent. Le **Message (facultatif)** précise les consignes, comme le nommage ou l’échéance. Modifier un champ actualise la page publique d’importation après rechargement. Cela ne remplace pas le lien de demande, ne déplace aucun fichier et n’envoie pas d’e-mail révisé aux personnes déjà invitées.

<figure class="help-screenshot"><a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp"><img src="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp" alt="Quatre étapes : ouvrir la demande de fichiers, modifier son titre ou message, enregistrer et vérifier la page d’importation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Suivez le parcours propriétaire de la liste des demandes au texte public d’importation, sans modifier la destination ni le lien d’accès. <a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Qui peut modifier le texte

Un Propriétaire ou Admin peut normalement gérer toutes les demandes de l’espace de travail. Un Membre peut modifier les siennes si son rôle inclut **Voir ses propres liens partagés**. Par défaut, un Lecteur ne gère ni ses propres partages ni ceux des autres. Un rôle personnalisé avec **Voir tous les liens partagés** gère toute demande. **Voir ses propres liens partagés** limite la personne aux demandes qu’elle a créées.

Modifier seulement le titre ou le message n’exige pas **Importer**. Ce droit supplémentaire est requis pour l’expiration, le mot de passe, la destination, les extensions, la taille ou le nombre de fichiers. Les points de terminaison n’imposent pas de forfait payant pour ces textes : les droits de l’espace de travail régissent l’accès.

Utilisez l’application web, de bureau ou mobile. La commande web est **Modifier**. Les applications de bureau et mobile regroupent ces champs sous **Modifier le titre et le message**.

## Étapes

1. Ouvrez **Demandes de fichiers** dans l’espace de travail propriétaire de la demande.
2. Sur le web, repérez la demande et choisissez **Modifier**. Sur ordinateur ou mobile, ouvrez son détail et choisissez **Modifier le titre et le message**.
3. Modifiez **Titre** ou **Message (facultatif)**. L’enregistrement retire les espaces au début et à la fin. Un champ laissé vide est effacé.
4. Sélectionnez **Enregistrer** sur le web, ou l’action d’enregistrement de l’application native. Le web confirme avec **Demande mise à jour** et **Vos modifications ont été enregistrées.**
5. Ouvrez le lien existant dans une fenêtre privée et rechargez-le. Vérifiez le titre et le message tels qu’une personne venant importer les voit.
6. Si les destinataires ont besoin du nouveau texte dans leur messagerie, renvoyez les invitations séparément. Enregistrer ces champs n’envoie pas d’e-mail.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Liste des demandes de fichiers avec la commande Modifier pour ouvrir le formulaire du titre et du message d’une demande." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La liste propose **Modifier** près de la demande choisie. Vérifiez le titre de la ligne avant d’ouvrir le formulaire, pour ne pas modifier une autre demande active. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Ce qui change pour les personnes qui importent

Au prochain chargement, la page publique affiche le titre et le message actuels. L’e-mail d’invitation déjà reçu conserve son texte, mais son lien ouvre la page actualisée. Le jeton de demande, le jeton personnalisé du destinataire, le mot de passe, l’expiration, les extensions acceptées, la taille maximale, le nombre maximal de fichiers et le dossier de réception restent inchangés.

Modifier le texte ne renomme ni ne déplace de fichier. Les enregistrements d’importation et les états des destinataires sont conservés. Effacer le message retire simplement ce paragraphe facultatif de la page publique.

## Résultat attendu

Le propriétaire retrouve le texte enregistré en rouvrant le formulaire, et la personne qui importe voit le même texte après actualisation de la demande publique. Les invitations existantes ne sont pas renvoyées. Les fichiers déjà reçus restent à leur emplacement.

## Dépannage

**Vous voyez « You don't have permission to change this file request. »** Vérifiez que vous avez créé la demande et possédez **Voir ses propres liens partagés**, ou faites-la modifier par une personne ayant un rôle avec **Voir tous les liens partagés**. Obtenir seulement **Importer** ne permet pas de gérer les demandes.

**La demande ne s’ouvre pas.** Le détail web affiche **Cette demande de fichiers n’existe pas ou vous n’y avez pas accès.** Vérifiez l’espace de travail et le compte, puis demandez à un Admin de confirmer que la demande existe encore et se trouve dans votre périmètre de dossiers.

**Un destinataire voit encore l’ancien texte.** Faites-lui recharger le lien public. S’il lit l’ancien e-mail d’invitation, vérifiez le nouveau texte, puis utilisez **Destinataires** et **Renvoyer**.

**Vous devez changer la destination ou les limites.** Utilisez la fenêtre web **Modifier la demande** avec le droit **Importer**. Ces paramètres modifient le comportement d’importation et nécessitent une vérification distincte.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande de fichiers](/sharing/manage-file-request)