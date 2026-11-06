---
{
  "articleId": "hc-billing-download-receipt",
  "locale": "fr",
  "revision": 1,
  "title": "Télécharger un reçu de paiement",
  "summary": "Téléchargez la facture PDF Stripe d’un paiement effectué, puis vérifiez que sa période de facturation, son montant et son statut correspondent à la ligne dosya avant de la classer.",
  "category": "account",
  "articleSlug": "billing-download-receipt",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié et recoupé localement avec apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts et apps/web/src/pages/checkout-success.tsx. Aucune facture n’a été récupérée auprès de Stripe ni depuis un compte de production.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "télécharger un reçu de paiement",
    "facture PDF Stripe",
    "facture et facturation dosya",
    "reçu de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "97dfe2b1bb491d6fea248fea1d2257a33e73938101bdfa34cbc3699ccda8c11e"
}
---
La carte **Factures** récupère les **12** dernières factures Stripe du compte connecté, puis exclut les brouillons et les factures annulées. Chaque ligne restante indique les dates de début et de fin de période de facturation, le montant, le statut et une icône de téléchargement PDF si Stripe a fourni l’URL du PDF.

Une ligne **upcoming** est une prévision sans lien PDF. Pour un justificatif de paiement, choisissez une ligne correspondant à un paiement effectué, généralement marquée **Payé**. Le fichier téléchargé est la facture PDF du prestataire. dosya ne génère ni ne modifie son contenu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" alt="Carte Invoices : choix d’une facture réglée pour une période de facturation et ouverture du PDF Stripe à télécharger." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez une ligne de facture finalisée avec une icône de téléchargement. Une estimation <strong>upcoming</strong> ne permet pas d’obtenir un reçu PDF. <a class="workflow-map-full" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation** pour le compte ayant effectué le paiement.
2. Faites défiler la page jusqu’à **Factures**, puis trouvez la ligne dont la période et le montant correspondent au débit.
3. Vérifiez le statut. N’utilisez pas la ligne **upcoming** comme preuve de paiement.
4. Sur une ligne dotée d’une URL PDF, sélectionnez l’icône de téléchargement avec l’infobulle **Télécharger le PDF**. Le PDF s’ouvre dans un nouvel onglet ou est téléchargé selon les préférences du navigateur.
5. Enregistrez le PDF dans un emplacement autorisé s’il contient des données de facturation.
6. Comparez le PDF à la ligne dosya : dates de la période facturée, montant débité, devise du document, statut de la facture et coordonnées du client facturé doivent correspondre au paiement visé.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Forfait affiché sur la page de facturation dosya pour identifier le compte et l’abonnement avant de choisir une facture finalisée." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’abonnement sur la page de facturation avant de le rapprocher d’une facture finalisée. L’accès aux factures dépend du compte connecté, pas d’un rôle dans l’espace de travail. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Si l’icône PDF est absente

dosya laisse l’emplacement de l’icône vide si Stripe ne fournit aucune URL `invoice_pdf`. C’est normal pour l’estimation simulée **upcoming**. Les brouillons et les factures annulées sont entièrement exclus de la liste.

Sélectionnez **Ouvrir le portail Stripe** dans l’en-tête **Factures** pour consulter l’historique des factures du prestataire. Ce portail est aussi la solution de repli prévue si un paiement a bien été effectué mais que la ligne correspondante dans dosya n’a pas de lien PDF.

Si Stripe les fournit, la page de confirmation du paiement peut afficher le montant payé, la devise, le numéro de facture, l’heure du paiement, l’adresse e-mail de facturation, le réseau de la carte et ses quatre derniers chiffres. Ces données confirment le paiement. Le justificatif téléchargeable à conserver reste la facture PDF ou la facture hébergée accessible via Stripe.

## Dépannage

Si la facturation indique **Impossible de charger les informations de facturation.**, vérifiez l’adresse e-mail du compte connecté, puis rechargez la page. La requête au prestataire pour récupérer les factures est limitée à 10 secondes. Une panne temporaire du prestataire peut laisser la liste vide sans modifier l’abonnement.

Si le client ou le montant est incorrect, arrêtez-vous et revenez à dosya sans modifier les données du prestataire. Vérifiez le compte dosya connecté : la page de facturation ne change pas avec l’espace de travail actif.

## Résultat attendu

Vous avez le PDF du paiement concerné, qui a bien été effectué. La période, le montant, le statut, la devise et les coordonnées du client concordent avec les données de facturation.

## Guides associés

- [Consulter les factures et les paiements](/account/invoices-and-payment)
- [Choisir ou changer de forfait](/account/choose-plan)
