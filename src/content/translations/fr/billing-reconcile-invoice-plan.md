---
{
  "articleId": "hc-billing-reconcile-invoice-plan",
  "locale": "fr",
  "revision": 1,
  "title": "Rapprocher une facture du forfait actif",
  "summary": "Comparez l’élément d’abonnement facturé, la période de facturation, le registre de stockage et les proratas à la facture couvrant cette même période.",
  "category": "account",
  "articleSlug": "billing-reconcile-invoice-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts et apps/api/src/pages/api/billing/receipt.ts le 2026-10-14. Les données Stripe de production n’ont pas été consultées.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "facturation rapprochement facture forfait",
    "Facturation facture et détails du paiement",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "73337a0d33d10f0d7e7badaa07e3cfae53c9629880019f40a28aeefddf9f9f77"
}
---
Comparez la facture à l’état de l’abonnement qui l’a générée : le catalogue public actuel peut différer du tarif appliqué à une ancienne offre, à une promotion ou à un calcul au prorata.


<figure class="help-screenshot"><a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp" alt="Rapprochement entre l’abonnement, le registre de stockage, la période de facturation et les proratas correspondants." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comparez la période d’abonnement et les écritures du registre de stockage à chaque ligne de la facture, à chaque remise, taxe, avoir et prorata de cette période. <a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez la facturation. Notez le prix de l’**Abonnement**, la période `/mo` ou `/yr`, le nom du forfait, la date de renouvellement et la carte masquée.
2. Sous **Détail du stockage**, relevez le forfait de base, chaque option, chaque offre utilisée encore active et le **Bonus de parrainage**. La **Limite totale** en gras est le plafond effectif du compte.
3. Choisissez la facture dont la période affichée couvre la facturation concernée. Téléchargez son PDF et comparez les descriptions des lignes, la quantité, les remises, les taxes, les avoirs et le total final.
4. Pour un changement de forfait, vérifiez les lignes **Prochaine facture** et **Date de facturation** du reçu de paiement. Les modifications d’abonnements existants font l’objet de proratas calculés par Stripe et peuvent figurer sur la prochaine facture au lieu d’occasionner un débit immédiat lors du paiement.
5. Si le montant unitaire Stripe repris pour l’élément du forfait diffère du prix catalogue actuel, retenez le montant Stripe.

L’usage des espaces de travail dont vous êtes propriétaire est cumulé par compte. Options, droits de licence actifs et bonus de parrainage s’ajoutent au forfait de base : une ligne de facture n’explique pas à elle seule la **Limite totale**.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Aperçu du forfait gratuit, sans abonnement payant, servant de référence pour comparer les données du forfait payant et les factures." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Cette référence ne comporte aucun élément d’abonnement payant. Un montant facturé ici renvoie donc à un autre compte ou à une donnée Stripe sans correspondance. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque ligne facturée s’explique par un élément d’abonnement, un prorata, une taxe ou une remise. Le registre de stockage affiché dans la facturation explique le quota de stockage qui en résulte.

Si le détail du stockage et le total divergent brièvement, rechargez la page après quelques secondes. L’interface indique explicitement que la **Limite totale** fait foi. Conservez le numéro de facture et la référence de paiement avant de signaler un écart inexpliqué.

## Guides associés

- [Retrouver la période d’une facture](/account/billing-locate-invoice-period)
- [Vérifier un changement de forfait](/account/verify-plan-change)
