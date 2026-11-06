---
{
  "articleId": "hc-billing-locate-invoice-period",
  "locale": "fr",
  "revision": 1,
  "title": "Retrouver une facture pour une période de facturation",
  "summary": "Retrouvez la période de facturation Stripe, le montant et le statut d’un débit dosya, puis téléchargez en toute sécurité le PDF correspondant dans l’historique limité à 12 factures.",
  "category": "account",
  "articleSlug": "billing-locate-invoice-period",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/pages/billing.tsx et apps/api/src/pages/api/billing/status.ts le 2026-10-14 : limite de 12 factures, filtre par statut, PDF, facture à venir et délai d’attente de 10 secondes. Les données Stripe de production n’ont pas été consultées.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "facturation retrouver facture période",
    "Facturation facture et détails du paiement",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "d4fcd4b2d14a9d3458feeaaddfb8ed2eef57569454528ffc5103e199337d3806"
}
---
La carte **Factures** de **Facturation** affiche les périodes Stripe, de la date de début **à** la date de fin, puis le montant, le statut et la possibilité de télécharger un PDF si Stripe en fournit.


<figure class="help-screenshot"><a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp" alt="Liste des factures avec dates, montant, statut et action Download PDF pour une facture Stripe finalisée." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez que la période et le montant correspondent au débit avant de choisir **Télécharger le PDF** pour la bonne facture finalisée. <a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation** pour le compte propriétaire de l’abonnement. Les rôles de l’espace de travail ne donnent pas accès au compte de facturation d’autrui.
2. Notez la date du débit, le montant, la devise et la référence du relevé de carte à rapprocher.
3. Dans **Factures**, comparez la période et le montant affichés. L’API récupère au plus 12 factures et exclut les brouillons et les factures annulées.
4. Ne sélectionnez pas la ligne **upcoming** pour un débit passé. C’est une estimation, sans PDF, qui peut changer avant sa finalisation par Stripe.
5. Sélectionnez **Télécharger le PDF** sur la ligne finalisée correspondante. Vérifiez le numéro de facture et le statut payé/ouvert dans le document Stripe.

Le montant affiché est le `amount_paid` de Stripe ou, à défaut, le `amount_due`. Il n’est pas recalculé au tarif actuel du catalogue. Cela compte pour les remises, anciens tarifs, taxes, avoirs et proratas.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Vue Billing du forfait gratuit indiquant que le compte connecté n’a aucune facture admissible." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Si cette vue du forfait gratuit remplace l’historique attendu, vérifiez que vous avez ouvert **Facturation** pour le propriétaire de l’abonnement. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le PDF enregistré couvre la période recherchée, du début à la fin, et correspond au débit du compte concerné. L’ouvrir ou le télécharger ne modifie aucune donnée.

Si la période précède les 12 factures visibles, sélectionnez **Ouvrir le portail Stripe** pour consulter l’historique client plus étendu de Stripe. **Aucune facture pour le moment** signifie que l’API n’a renvoyé aucune facture admissible. Vérifiez le compte connecté avant de contacter l’assistance facturation.

## Guides connexes

- [Vérifier les informations d’identité d’une facture](/account/billing-review-invoice-identity)
- [Rapprocher une facture d’un forfait](/account/billing-reconcile-invoice-plan)
