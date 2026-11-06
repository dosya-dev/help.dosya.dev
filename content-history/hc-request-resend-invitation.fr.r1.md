---
{
  "articleId": "hc-request-resend-invitation",
  "locale": "fr",
  "revision": 1,
  "title": "Retrouver une invitation de demande de fichiers non reçue",
  "summary": "Renvoyez une invitation de demande de fichiers en attente, vérifiez son heure d’envoi et distinguez un rappel livré d’un problème d’adresse ou de messagerie.",
  "category": "sharing",
  "articleSlug": "request-resend-invitation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement actuel des sources locales relu le 14/10/2026, sans vérification du déploiement en production. Sources : apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts. Horodatages de rappel et exceptions vérifiés le 22/10/2026 dans apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts et apps/api/src/lib/email/send.retry.unit.test.ts. Les envois exclus ou les erreurs traitées peuvent se terminer avant l’écriture de sent_at. Cet enregistrement ne prouve ni l’acceptation par le fournisseur ni la réception.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "renvoyer une invitation de demande",
    "commandes du propriétaire d’une demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "beb70c9be9206cca1491426ff62482b792efd5d24e31eec64f6f808d07812286"
}
---
Utilisez **Renvoyer** seulement pour une ligne encore **En attente**. Un rappel réussi conserve la même demande et la même URL destinataire, sans créer de demande en double.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" alt="Quatre étapes : ouvrir Destinataires, repérer une adresse En attente, renvoyer l’invitation existante, vérifier l’heure Envoyé et la réception." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Renvoyez uniquement une invitation En attente. Vérifiez à la fois le champ Envoyé actualisé dans dosya et le dernier message reçu par le destinataire. <a class="workflow-map-full" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Étapes

1. Dans l’application web, ouvrez **Demandes de fichiers**, repérez la demande active et choisissez **Destinataires**. Les droits de gestion et le périmètre de dossiers sont les mêmes que pour retirer un destinataire.
2. Repérez la ligne de l’adresse voulue. **Renvoyer** apparaît seulement à l’état **En attente**. Une ligne **Importé** ne propose plus cette action.
3. Vérifiez l’adresse avant de renvoyer. Si elle est erronée, retirez la ligne et utilisez **Ajouter une adresse e-mail…**, puis **Ajouter et envoyer**. Un doublon renvoie **This email is already a recipient**.
4. Choisissez **Renvoyer** pour une adresse, ou **Tout renvoyer** pour tenter de renvoyer l’invitation à chaque adresse en attente, l’une après l’autre. Le rappel contient la même URL propre au destinataire et l’expiration actuelle.
5. Rouvrez **Destinataires**. Vérifiez **Envoyé** avec un délai relatif récent. Le serveur écrit l’heure après la fin de la fonction d’e-mail, même pour une adresse exclue ou une erreur fournisseur ou réseau traitée. Cela ne prouve ni l’acceptation par le fournisseur ni la réception.
6. Faites vérifier les indésirables et ouvrir le dernier message par le destinataire. Même si **Tout renvoyer** annonce une réussite, vérifiez chaque ligne et chaque boîte de messagerie. La commande groupée continue après les échecs et son résumé indique le nombre de tentatives.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Liste des demandes de fichiers permettant d’ouvrir Destinataires pour une demande active." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ouvrez **Destinataires** depuis la liste. Les lignes en attente proposent **Renvoyer**. **Tout renvoyer** tente de renvoyer chaque invitation en attente. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Résultat attendu

Le destinataire en attente reçoit un autre rappel de la demande existante. Un envoi réussi actualise son heure Envoyé, sans créer de demande supplémentaire.

L’API peut renvoyer **Failed to send email** pour un renvoi individuel.
Une demande révoquée renvoie **Request not found or revoked** et ne permet plus de rappel.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande](/sharing/manage-file-request)