---
{
  "articleId": "hc-request-resend-invite",
  "locale": "fr",
  "revision": 1,
  "title": "Renvoyer une invitation de demande de fichiers",
  "summary": "Renvoyez une ou toutes les invitations en attente d’une demande de fichiers, vérifiez leurs heures d’envoi et comprenez l’effet du rappel pour chaque destinataire.",
  "category": "sharing",
  "articleSlug": "request-resend-invite",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources apps/web/src/pages/file-requests.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts et apps/api/src/pages/api/file-requests/[id]/recipients.ts, sans test en production. Horodatages de rappel et exceptions vérifiés le 22/10/2026 dans apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts et apps/api/src/lib/email/send.retry.unit.test.ts. Les envois exclus ou les échecs traités peuvent se terminer avant l’écriture de sent_at. Cet enregistrement ne prouve ni l’acceptation par le fournisseur ni la réception.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "renvoyer une invitation de demande",
    "gestion des demandes de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "4e1df2c17fdc320849c35ed21eb01f79b3b945e8c6a3706b6db30ab72a6f546d"
}
---
Un rappel aide un destinataire qui n’a pas importé, a perdu le premier message ou a besoin d’une nouvelle invitation. Il réutilise l’URL personnalisée existante, sans créer de destinataire, réinitialiser l’accès, prolonger l’échéance ni changer les règles d’importation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" alt="Processus clair et sombre : trouver un destinataire en attente, renvoyer l’invitation et vérifier son heure d’envoi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Envoyez un rappel depuis la ligne existante, puis rechargez le statut. Ne supposez pas que le message est arrivé dans la messagerie. <a class="workflow-map-full" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Accès et applications compatibles

Les applications web, de bureau et mobile gèrent les destinataires. Sur le web, choisissez **Destinataires** sur la ligne de demande. Les applications natives affichent la liste dans son détail. Une ligne reste **En attente** jusqu’à la première importation vérifiée par ce jeton personnalisé, puis devient **Importé** après ce premier fichier accepté.

Le gestionnaire doit avoir **Voir tous les liens partagés**, ou **Voir ses propres liens partagés** pour une demande qu’il a créée. La demande doit rester dans son périmètre de dossiers. Un Propriétaire ou un Admin gère normalement toutes les demandes, un Membre les siennes et un Lecteur aucune. L’API n’impose pas de forfait payant distinct pour le renvoi.

## Étapes

1. Ouvrez **Demandes de fichiers**, sélectionnez la demande et ouvrez **Destinataires**.
2. Vérifiez que la demande est active. Ne renvoyez pas depuis une demande expirée ou révoquée.
3. Vérifiez l’adresse e-mail complète de la ligne. Le web affiche aussi **Envoyé · ...** ou **Non envoyée**, ainsi que **En attente** ou **Importé**.
4. Pour une adresse n’ayant pas importé, choisissez **Renvoyer**. Pour toutes les adresses en attente, choisissez **Tout renvoyer** ou **Tout renvoyer (n)** dans une application native.
5. Attendez la fin, puis actualisez la liste. Le mobile indique **Invitations renvoyées : X sur Y.**, ce qui montre une réussite partielle. Le web peut afficher le message plus général **Invites resent**. Vérifiez donc les heures individuelles si certaines livraisons sont importantes.
6. Demandez au destinataire de rechercher le rappel et d’ouvrir son lien personnalisé. L’acceptation par le fournisseur et l’heure enregistrée ne garantissent pas que le message a échappé aux indésirables ou aux filtres.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Panneau destinataires : états En attente et Importé, heures d’envoi et action Renvoyer sur les lignes admissibles." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le statut par adresse distingue une tentative de rappel d’une importation réelle. Seule une importation vérifiée change **En attente** en **Importé**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Ce que reçoit le destinataire

Le rappel contient le titre, l’identité du demandeur, l’expiration, l’identité visuelle de l’espace et l’URL d’importation personnalisée existante. Il omet le message facultatif, pourtant affiché dans sa version actuelle sur la page publique. Aucun nouveau jeton n’est créé. Une réponse réussie du traitement actualise **sent_at** après la fin de la fonction d’e-mail, même si l’adresse est exclue ou si une erreur du réseau ou du fournisseur est traitée. Ni l’heure ni la réponse ne prouvent l’acceptation par le fournisseur ou la réception.

Le mot de passe actuel, la destination, les extensions autorisées, la taille par fichier, les places disponibles et l’expiration régissent toujours le lien. Si ces paramètres ont changé, la page publique applique les valeurs actuelles. Un rappel ne rouvre pas une demande expirée ou révoquée.

Le renvoi ne supprime aucun fichier importé et ne réinitialise pas le statut de première importation. L’action individuelle disparaît après **Importé**. Le renvoi groupé vise les lignes où **uploaded_at** reste vide.

## Résultat attendu

Chaque rappel réussi réutilise l’adresse propre au destinataire, enregistre une heure plus récente et conserve les règles et fichiers stockés. Le destinataire reste **En attente** jusqu’à sa première importation vérifiée acceptée par dosya.

## Dépannage

**Vous voyez « Request not found or revoked. »** Vérifiez que la demande existe encore et n’est pas fermée. Si elle a été révoquée volontairement, créez-en une autre.

**L’API indique « Recipient not found. »** Actualisez la liste. Un autre gestionnaire a peut-être retiré la ligne. Réajouter l’adresse e-mail crée un nouveau destinataire et un nouveau jeton personnalisé.

**Le renvoi indique « Failed to send email. »** Le traitement a rencontré une exception ordinaire, sans preuve de rejet par le fournisseur. Vérifiez l’adresse et l’heure avant de réessayer plus tard ou de transmettre le lien par un canal autorisé. Une heure inchangée n’est pas un reçu de livraison.

**Le destinataire ne voit jamais le message.** Faites-lui vérifier les indésirables, la quarantaine et les filtres de son organisation. Vous pouvez copier le lien, mais l’URL publique de base peut autoriser un envoi anonyme si les règles actives le permettent.

**La commande manque.** Le bouton individuel ne renvoie pas d’invitation à un destinataire ayant importé. Pour une ligne en attente, vérifiez vos droits sur tous les partages ou les vôtres, et le périmètre de dossiers de la demande.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande de fichiers](/sharing/manage-file-request)