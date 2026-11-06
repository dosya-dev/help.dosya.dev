---
{
  "articleId": "hc-billing-distinguish-receipt-invoice",
  "locale": "fr",
  "revision": 1,
  "title": "Distinguer un reçu d’une facture",
  "summary": "Utilisez le reçu dosya pour confirmer le paiement et le PDF de la facture Stripe pour vérifier les données de facturation et fiscales, les dates, le statut et les totaux avant classement.",
  "category": "account",
  "articleSlug": "billing-distinguish-receipt-invoice",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/receipt.ts et apps/api/src/pages/api/billing/status.ts le 2026-10-14. Les données Stripe de production n’ont pas été consultées.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "facturation distinguer reçu facture",
    "Facturation facture et détails du paiement",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "06e76308029297cdfc3abad46f285ccb43d46fa14e29e5923eee69383fa90ad5"
}
---
Après le paiement via Stripe, dosya présente deux documents liés. Le panneau **Order receipt · Stripe** confirme la transaction effectuée et sert de reçu. La facture Stripe accessible par le lien est le document de facturation à conserver.


<figure class="help-screenshot"><a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp" alt="Reçu affichant « Payment received » et « View invoice » (voir la facture) avec les détails de transaction Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le paiement à l’aide du reçu, puis ouvrez la facture Stripe liée pour consulter son numéro, les identités, les taxes, la devise et les totaux définitifs. <a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sur la page de confirmation d’achat, examinez le reçu **Order receipt · Stripe**. Le panneau peut indiquer la facture, la date, le forfait, le montant, la carte, l’adresse e-mail et le stockage.
2. Vérifiez que le statut indique **Paiement reçu**. **Traitement du paiement** signifie que Stripe n’a pas encore confirmé le paiement. La capacité est disponible après règlement.
3. Sélectionnez **Voir la facture** si une URL de facture est disponible. Utilisez ce document en ligne ou au format PDF pour la comptabilité : numéro de facture, identité du fournisseur et du client, données fiscales, devise, lignes de facturation et statut officiel du paiement.
4. Pour une transaction antérieure, ouvrez **Facturation → Factures**, repérez la période et le montant correspondants, puis utilisez l’icône intitulée **Télécharger le PDF**.

Le reçu de la page de confirmation résume l’achat à l’écran et peut omettre une ligne non fournie par Stripe. La liste de facturation exclut les brouillons et les factures annulées, affiche jusqu’à 12 factures Stripe et peut commencer par une estimation **upcoming** sans PDF.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Page de facturation au forfait gratuit, sans historique de factures payées ni reçu Stripe disponible." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Un compte au forfait gratuit sans données de facturation Stripe ne fournit pas le PDF de facture payée nécessaire à la comptabilité. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Conservez le PDF de la facture pour la comptabilité et utilisez le panneau du reçu pour vérifier le paiement associé. Le téléchargement de l’un ou l’autre document ne modifie ni l’abonnement ni la capacité de stockage accordée.

Si un message indique que les détails du reçu n’ont pas pu être chargés, ouvrez **Facturation** et utilisez la liste des factures ou **Ouvrir le portail Stripe**. Une estimation de facture à venir ne prouve pas le paiement. Attendez une facture payée couvrant la période écoulée.

## Guides associés

- [Trouver les factures et les détails du paiement](/account/invoices-and-payment)
- [Repérer la période d’une facture](/account/billing-locate-invoice-period)
