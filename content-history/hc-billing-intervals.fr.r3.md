---
{
  "articleId": "hc-billing-intervals",
  "locale": "fr",
  "revision": 3,
  "title": "Comparer la facturation mensuelle et annuelle",
  "summary": "Comparez les paniers mensuel et annuel : total exact, forfaits disponibles, options, règles des promotions et aperçu du prorata de l’abonnement existant.",
  "category": "account",
  "articleSlug": "billing-intervals",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Sources examinées : apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/components/billing/plan-selector.tsx, apps/web/src/lib/billing/cart-math.ts et apps/api/src/lib/billing/cart.ts. La comparaison repose uniquement sur les données du dépôt. Rien n’a été envoyé en production ni à Stripe. L’indication annuelle a été vérifiée dans les sources le 2026-11-02 à partir de apps/web/src/components/billing/plan-chooser.tsx et apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "facturation mensuelle ou annuelle",
    "forfait annuel dosya",
    "prix d’un forfait de stockage cloud",
    "période de facturation"
  ],
  "sourceRevision": 7,
  "sourceHash": "d2649761c39a2371b5420c835bd80030cb903cee4727637b9366847b2150054c"
}
---
Les boutons **Mensuel** et **Annuel** s’appliquent à tout le panier de changement de forfait : forfait de base, options, promotions applicables et total. Si des tarifs annuels existent, **Annuel** indique en pourcentage combien une année coûte de moins pour la taille choisie : 16 % pour la plupart des tailles, 22 % pour Business. Comparez tout de même le total exact du panier.

Un forfait ou une option peut n’être proposé que pour une seule période. Changer de période peut retirer des options indisponibles, invalider un code promotionnel limité à une période ou rendre le forfait choisi indisponible. Lisez chaque message avant de valider.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" alt="Sélecteur de forfait : comparaison des totaux mensuel et annuel, du stockage, des options disponibles et du prorata estimé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Changez de période sans changer de forfait, puis comparez <strong>Total</strong>, <strong>Nouveau stockage</strong> et les éventuels avertissements sur les options ou les promotions. <a class="workflow-map-full" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation** et sélectionnez **Choisir un forfait** ou **Changer de forfait**.
2. Sélectionnez **Mensuel**, puis le forfait envisagé.
3. Notez les prix de chaque ligne, **Réduction** si elle est affichée, **Total …/mois**, **Nouveau stockage** et, pour un abonnement existant, **Prochaine facture estimée (prorata inclus)**.
4. Sélectionnez **Annuel** sans changer de forfait. Notez **Total …/an** et les mêmes lignes de détail.
5. Vérifiez chaque option. Si elle est indisponible, le sélecteur signale qu’elle n’est pas disponible avec une facturation annuelle ou mensuelle et l’exclut.
6. Si le changement de période retire un code promotionnel, réappliquez-le ou vérifiez ses conditions d’application.
7. Si vous avez déjà un abonnement, comparez le prorata estimé au total récurrent de la période. L’estimation décrit l’ajustement de la prochaine facture, pas le prix annuel ou mensuel récurrent.
8. Ne validez que si la période choisie, le stockage total et le panier final correspondent à votre choix.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Aperçu du forfait consulté avant d’ouvrir le panier pour comparer les prix des abonnements mensuel et annuel." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Partez du forfait actuel affiché dans **Facturation**, puis comparez les tarifs des périodes disponibles directement dans le sélecteur. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Comparez sur une même base

Les tarifs annuels sont facturés à l’année, les tarifs mensuels au mois. Pour les comparer, divisez le total annuel par 12 pour obtenir un coût mensuel moyen, ou multipliez le total mensuel par 12 pour une projection sur un an. Les taxes et les ajustements calculés par le prestataire peuvent modifier le montant facturé. Le panier et le récapitulatif de paiement font donc foi.

Choisir un forfait de base inférieur remplace le forfait actuel, même si les options maintiennent un stockage total élevé. dosya exige de cocher **Oui, passer au forfait [plan]** pour ce passage à un forfait inférieur. Les options et les packs activés sont conservés, sauf si le sélecteur signale explicitement qu’une option est indisponible pour la nouvelle période.

## Dépannage

Si un forfait n’est pas disponible avec une facturation annuelle ou mensuelle, revenez à la période précédente ou changez de forfait. Si le changement de période retire un code, le message précise le code et la période imposée. La réponse du serveur **Invalid billing interval** signifie que la période transmise n’était ni mensuelle ni annuelle.

## Résultat attendu

Vous pouvez expliquer le total récurrent exact, le stockage auquel vous avez droit, les options incluses, le statut des promotions et le prorata immédiat pour la période choisie.

## Guides associés

- [Consulter les factures et les paiements](/account/invoices-and-payment)
- [Choisir ou changer de forfait](/account/choose-plan)
