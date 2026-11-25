---
{
  "articleId": "hc-billing-review-invoice-identity",
  "locale": "fr",
  "revision": 2,
  "title": "Vérifier les coordonnées de facturation sur une facture",
  "summary": "Vérifiez le client, l’adresse de facturation, les champs fiscaux, la devise et le numéro de facture Stripe avant de l’archiver pour la comptabilité ou un remboursement.",
  "category": "account",
  "articleSlug": "billing-review-invoice-identity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale effectuée avec apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts et apps/api/src/pages/api/billing/portal.ts le 2026-10-14. Les factures de production n’ont pas été ouvertes.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "facturation vérification identité facture",
    "Facturation facture et détails du paiement",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f5d6389f6b5f2f83efc38e6c71a3dcb3f55fa4cc1f1193dea20eaace40487e7"
}
---
Vérifiez les coordonnées de facturation sur la facture Stripe. La liste de facturation dosya indique la période, le montant et le statut, mais pas l’adresse du client ni les informations fiscales.


<figure class="help-screenshot"><a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp" alt="Champs Stripe accessibles via Billing → Download PDF : client, adresse, fiscalité, devise et numéro de facture." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ouvrez le document Stripe finalisé et vérifiez l’identité du client et les champs fiscaux avant de l’archiver pour la comptabilité. <a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation → Factures** et téléchargez le PDF de la bonne période, ou cliquez sur **Voir la facture** une fois le paiement terminé.
2. Vérifiez le numéro de facture, la date d’émission/de paiement, la devise, le nom du client, son adresse e-mail, son adresse de facturation et tout identifiant fiscal affiché par Stripe.
3. Comparez la description et la quantité du forfait ou de l’option avec celles du **Détail du stockage** dosya. Comparez le montant à celui de la ligne de facturation.
4. Utilisez les données masquées de la carte comme simple indice complémentaire. dosya affiche la marque et les quatre derniers chiffres si Stripe renvoie une carte par défaut.
5. Si les coordonnées sont erronées, notez le numéro de facture et contactez l’assistance facturation avant la prochaine facture. Cette section de dosya donne accès aux moyens de paiement et aux factures, mais ne permet pas de modifier les coordonnées de facturation.

Modifier les données du portail ne modifie pas automatiquement une facture déjà finalisée. Conservez l’original et la version corrigée selon vos règles comptables, et demandez à l’assistance facturation comment corriger une ancienne facture.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Écran Billing du forfait gratuit, sans adresse client ni informations fiscales dans l’interface dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosya n’affiche pas les coordonnées de facturation sur cette page. Vérifiez ces informations sur la facture Stripe hébergée en ligne ou téléchargée. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La facture identifie le client et la transaction prévus. Vous pouvez l’archiver en la reliant clairement à la période d’abonnement dosya. Cette vérification ne modifie pas le compte.

Si l’icône PDF est absente, la ligne peut avoir le statut **upcoming**, ou Stripe n’a fourni aucun `invoice_pdf`. Ouvrez le portail pour consulter la facture en ligne, ou attendez que l’estimation soit finalisée.

## Guides associés

- [Distinguer les reçus des factures](/account/billing-distinguish-receipt-invoice)
- [Modifier un moyen de paiement](/account/billing-update-payment-method)
