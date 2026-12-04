---
{
  "articleId": "hc-billing-apply-coupon",
  "locale": "fr",
  "revision": 3,
  "title": "Appliquer une promotion ou un coupon",
  "summary": "Validez un code promotionnel selon la période de facturation et les utilisations disponibles. Vérifiez sa durée, la ligne Réduction et le total avant l’achat.",
  "category": "account",
  "articleSlug": "billing-apply-coupon",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Vérification à partir de apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/coupon/validate.ts, apps/api/src/lib/billing/promo-interval.ts et apps/api/src/lib/billing/promo-seats.ts. Aucun code réel n’a été utilisé. Aucune consultation en production ni auprès de Stripe n’a eu lieu.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "appliquer un code promotionnel dosya",
    "coupon de stockage cloud",
    "réduction sur la facturation",
    "code promotionnel annuel"
  ],
  "sourceRevision": 7,
  "sourceHash": "a92a1437342e368bce0badbac3e060a8976732c66c8616d7093bae4b113dcf5d"
}
---
Le code promotionnel est validé pour le panier **Mensuel** ou **Annuel** actif avant paiement ou modification de l’abonnement. S’il est valide, **Code [CODE] applied** s’affiche, une ligne **Réduction** apparaît et **Total** est recalculé. La validation seule ne débite pas le compte et ne consomme pas le code.

Les codes peuvent être limités par période de facturation, expiration, statut d’activation, nombre total d’utilisations, durée de réduction, devise ou produits éligibles. Le serveur les revalide à l’envoi du paiement ou de la modification d’abonnement. Ne vous fiez pas à une réduction calculée manuellement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" alt="Processus de choix du forfait : période de facturation, saisie dans Promo code et contrôle des lignes Discount et Total sur l’écran en anglais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez la période de facturation avant d’appliquer le code, puis vérifiez sa durée et le total recalculé du panier. <a class="workflow-map-full" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation**, puis choisissez **Choisir un forfait** ou **Changer de forfait**.
2. Choisissez d’abord **Mensuel** ou **Annuel**. Les codes limités à une période sont évalués selon ce choix.
3. Choisissez le forfait et les options correspondant à l’achat prévu.
4. Saisissez le code dans **Code promotionnel**, puis sélectionnez **Valider**.
5. Lisez la confirmation. Une réduction unique indique **réduction sur le premier paiement uniquement**. Une promotion récurrente précise sa durée en mois.
6. Vérifiez que la ligne **Réduction** est verte et que **Total** affiche la période prévue, `/mo` ou `/yr`.
7. Si vous avez déjà un abonnement, vérifiez aussi la ligne du prorata : **Débité aujourd’hui (au prorata)** si la modification coûte plus cher, **Prochaine facture estimée (prorata inclus)** si elle coûte moins cher. La réduction et le prorata sont calculés séparément.
8. Continuez uniquement si le récapitulatif du paiement ou de la modification affiche toujours le forfait, la période, le stockage et le montant réduit prévus.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Aperçu des forfaits pour choisir l’abonnement de stockage souhaité avant d’appliquer une promotion sur la facturation." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Choisissez d’abord le forfait visé. Un coupon modifie les conditions tarifaires, sans changer à votre insu le forfait de stockage sélectionné. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Erreurs et limites

- **Enter a promo code** indique que le champ envoyé est vide après suppression des espaces en début et fin.
- **That promo code is invalid or expired** indique un code inconnu ou indisponible.
- **This code is for yearly billing only.** ou son équivalent mensuel indique une période de facturation incorrecte dans le panier.
- **This code cannot be used with this billing period.** indique que les périodes configurées excluent celle choisie.
- **This code has no seats left.** indique que les utilisations Stripe et les utilisations manuelles enregistrées ont atteint le plafond de la campagne.
- **Too many promo code attempts. Try again in [n] minutes.** indique un blocage du compte après plusieurs essais de codes inconnus. Une limite par adresse IP autorise aussi au plus 30 tentatives de validation par minute.

Si vous passez d’Annuel à Mensuel, ou l’inverse, tout code réservé à l’autre période est automatiquement retiré et la raison s’affiche. Appliquez un autre code éligible ou rétablissez la période acceptée.

## Résultat attendu

Le code reste associé à la période choisie, sa durée est claire et les lignes Réduction et Total concordent avant tout paiement ou toute modification d’abonnement.

## Guides associés

- [Consulter les factures et les paiements](/account/invoices-and-payment)
- [Choisir ou changer de forfait](/account/choose-plan)
