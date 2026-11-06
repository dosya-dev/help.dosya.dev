---
{
  "articleId": "hc-request-remove-uploader",
  "locale": "fr",
  "revision": 1,
  "title": "Bloquer l’usage d’une invitation de demande de fichiers",
  "summary": "Arrêtez les futurs e-mails d’invitation, comprenez l’effet du retrait d’un destinataire et révoquez la demande pour désactiver l’URL d’importation existante.",
  "category": "sharing",
  "articleSlug": "request-remove-uploader",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement des sources locales actuelles relu le 14/10/2026, sans vérification du déploiement en production. Sources : apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "retirer une personne d’une demande",
    "commandes du propriétaire d’une demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "d9722cb9c8e90564f759438dcb8c12557c35560cb105cff79e70025e8b25458a"
}
---
Retirer une adresse d’une demande de fichiers la masque dans **Destinataires**, sans invalider l’URL déjà détenue par la personne. Révoquez toute la demande pour que ce lien au porteur n’accepte plus d’importation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" alt="Quatre étapes : trouver le destinataire, retirer son invitation, constater que l’URL au porteur fonctionne encore et révoquer la demande pour fermer l’accès." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Retirez le destinataire voulu, puis révoquez toute la demande si l’ancienne URL d’importation au porteur ne doit plus accepter de fichiers. <a class="workflow-map-full" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Étapes

1. Connectez-vous à l’application web, ouvrez **Demandes de fichiers** et choisissez la demande. Il faut `view_all_shares`, ou `view_own_shares` et avoir créé la demande. Un membre limité à un dossier ne gère que les demandes de sa sous-arborescence.
2. Choisissez **Destinataires**, repérez l’adresse exacte et notez son état **En attente** ou **Importé**. Retirer cette ligne ne retire pas les fichiers reçus.
3. Utilisez la corbeille rouge sur la ligne. Le destinataire disparaît immédiatement, sans confirmation. L’API indique une réussite même si une autre session a déjà retiré la ligne.
4. Ce retrait n’est pas une révocation individuelle. Le jeton `?r=` de l’e-mail n’identifie plus l’adresse, mais le jeton de demande reste une URL d’importation au porteur pouvant accepter des envois anonymes.
5. Pour désactiver l’ancienne invitation, revenez sur la ligne de demande et choisissez **Révoquer**. Cela ferme toute la demande, pour chaque destinataire et futur visiteur. La page publique affiche **This request was closed**.
6. Ouvrez l’ancienne invitation en navigation privée. Un destinataire retiré peut encore accéder à une demande active. Une demande révoquée affiche l’état fermé. Créez une autre demande pour les personnes devant garder l’accès.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Liste des demandes de fichiers et commande Destinataires pour gérer les invitations enregistrées." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ouvrez **Demandes de fichiers** et gérez les invitations avec **Destinataires**. Utilisez **Révoquer** au niveau de la demande pour désactiver l’URL d’importation au porteur. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Résultat attendu

Retirer le destinataire efface seulement le suivi de l’invitation. Révoquer ferme la demande pour tous, conserve les fichiers livrés et ne peut pas être annulé.

**La suppression d’un destinataire émet `file_request_recipient_removed` seulement si une ligne existait.**
**La demande publique précise que les fichiers déjà envoyés restent au demandeur après révocation.**

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande](/sharing/manage-file-request)