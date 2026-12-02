---
{
  "articleId": "hc-store-plan-manage",
  "locale": "fr",
  "revision": 2,
  "title": "Gérer un forfait acheté dans l’App Store ou Google Play",
  "summary": "Changez, résiliez ou faites rembourser un forfait de stockage dosya facturé par Apple ou Google, et découvrez comment il apparaît sur la page Facturation du web.",
  "category": "account",
  "articleSlug": "store-plan-manage",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/web/src/pages/billing.tsx, apps/web/src/pages/billing.store.test.tsx, apps/web/src/components/billing/store-plan-card.tsx, apps/web/src/components/billing/store-conflict-card.tsx, apps/web/src/i18n/messages/en.json, apps/mobile/app/upgrade.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/delete-account.tsx, apps/mobile/src/i18n/messages/en.json, apps/api/src/lib/billing/store/guards.ts, apps/api/src/lib/billing/store/eligibility.ts, apps/api/src/lib/billing/store/status.ts, apps/api/src/lib/billing/store/conflicts.ts, apps/api/src/lib/billing/provider-entitlement.ts et apps/api/src/lib/email/billing-templates.ts. Aucun achat, aucune résiliation ni aucun remboursement réel n’a été effectué pour ce guide.",
  "related": [
    "hc-store-plan-buy-restore",
    "hc-plan-cancel-downgrade",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "résilier un abonnement App Store",
    "résilier un abonnement Google Play",
    "remboursement d’un abonnement intégré",
    "géré dans l’App Store",
    "facturation en boutique",
    "passer à la facturation web"
  ],
  "sourceRevision": 2,
  "sourceHash": "50518d7e689a407c9b1b5bb1cbd5fdec1f5126cf7c1c50951e15d88b462010e1"
}
---
Un forfait acheté dans l’application mobile dosya est facturé par Apple ou Google, et non par nous. C’est cette boutique qui gère le paiement, le renouvellement et le remboursement. Ce guide indique où se fait chaque démarche. Pour un forfait payé dans un navigateur, consultez plutôt le [guide de résiliation ou de passage à un forfait inférieur](/account/cancel-or-downgrade).

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" alt="Quatre volets : trouver un forfait facturé par la boutique, ouvrir Manage subscription, résilier dans la boutique, puis demander un remboursement à la boutique." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apple ou Google facture le forfait : la résiliation, les remboursements et les problèmes de carte se règlent donc dans la boutique. <a class="workflow-map-full" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Où trouver votre forfait

**Dans l’application.** Ouvrez l’onglet **Paramètres**. Une ligne **Manage subscription** apparaît quand la boutique facture votre forfait. Elle ouvre la page d’abonnement de la boutique.

**Sur le web.** Ouvrez **Facturation**. La carte du forfait a pour titre **Managed in App Store** ou **Managed in Google Play**. Elle affiche :

- le nom du forfait et sa taille de stockage
- **Renews on** avec la date du prochain prélèvement, ou **Ends on** si le renouvellement est désactivé
- un lien **Manage in App Store** ou **Manage in Google Play**

Sous la carte, la section « Détail du stockage » et la barre d’utilisation restent affichées. Les prix, les factures, **Changer de forfait**, **Résilier l’abonnement** et **Demander un remboursement** sont masqués : la boutique s’en charge.

## Étapes : résilier sur iPhone ou iPad

1. Dans dosya, ouvrez **Paramètres** et touchez **Manage subscription**. Vous pouvez aussi ouvrir l’app **Paramètres** de l’iPhone, toucher votre nom, puis **Abonnements**.
2. Choisissez l’abonnement dosya et touchez **Résilier l’abonnement**.

## Étapes : résilier sur Android

1. Dans dosya, ouvrez **Paramètres** et touchez **Manage subscription**. Google Play s’ouvre sur l’abonnement dosya.
2. Touchez **Résilier l’abonnement** et suivez les instructions de Google.

## Résultat attendu

Votre espace reste disponible jusqu’à la date déjà payée. La carte **Facturation** du web affiche alors **Ends on** suivi de cette date. Une fois cette date passée, le compte revient au forfait gratuit de 5 Go.

Rien n’est supprimé à la fin d’un forfait. Si vous stockez plus de 5 Go, les importations sont suspendues jusqu’à ce que vous libériez de l’espace ou en achetiez davantage. Lisez [comment préparer un compte qui dépasse son quota](/account/plan-prepare-over-quota) avant la date de fin.

Désinstaller l’application n’arrête pas les prélèvements. Supprimer votre compte dosya non plus. L’écran de suppression vous avertit : **Cancel your App Store subscription first, or it keeps renewing after the account is gone.**

## Passer à une taille supérieure ou inférieure

L’application ne permet pas de changer de taille tant qu’un abonnement en boutique est en cours. Si vous êtes déjà abonné dans cette boutique, **Get more space** affiche **Manage subscription** à la place des tailles.

- Sur iPhone ou iPad, ouvrez la page d’abonnement d’Apple depuis **Manage subscription**. Apple y liste les autres tailles de stockage dosya. C’est Apple qui décide quand le changement prend effet et comment la différence de prix est traitée.
- Sur Android, Google Play ne permet pas de passer d’une taille dosya à une autre. Contactez-nous et nous vous aiderons à passer à la taille voulue.

## Remboursements

Notre remboursement sous 14 jours ne vaut que pour les achats sur le web. Contactez la boutique qui vous a facturé :

- Apple : allez sur reportaproblem.apple.com et choisissez le prélèvement dosya.
- Google : ouvrez l’historique de commandes Google Play ou la page d’aide Google sur les remboursements.

Si Apple ou Google rembourse l’achat, votre forfait prend fin dès que la boutique nous signale le remboursement.

## Problèmes de paiement

Si la boutique ne parvient pas à débiter votre carte, elle réessaie pendant une courte période. Entre-temps, la page **Facturation** sur le web affiche **Payment problem: update your payment method in App Store by** (ou Google Play) suivi d’une date. Votre espace de stockage reste utilisable jusque-là. Mettez à jour la carte dans votre compte Apple ou Google, pas chez nous.

## Passer de la facturation en boutique à la facturation web

Vous ne pouvez pas payer des deux façons à la fois. Tant qu’un forfait en boutique est actif, **Facturation** sur le web empêche de souscrire un forfait web. Pour changer :

1. Résiliez l’abonnement en boutique comme indiqué plus haut.
2. Attendez que sa date **Ends on** soit passée.
3. Ouvrez **Facturation** sur le web et sélectionnez **Choisir un forfait**.

La même règle s’applique dans l’autre sens. Si vous payez sur le web, l’application affiche **Your plan is managed on the web.** et ne propose aucun prix.

## Si vous êtes facturé deux fois

Dans de rares cas, un même compte se retrouve avec un forfait web et un forfait en boutique. **Facturation** affiche alors **Two subscriptions on this account** ou **Two subscriptions are active**, avec les deux forfaits côte à côte. Le forfait web fournit votre espace tant que les deux sont actifs, et sa carte conserve **Résilier l’abonnement**.

- Si le forfait web est venu en second, nous le résilions et remboursons son dernier paiement. Vous recevez un e-mail.
- Si le forfait en boutique est venu en second, nous vous expliquons par e-mail comment le résilier. Seul Apple ou Google peut le rembourser.

## Forfaits familiaux

Un forfait familial est un forfait web. Quand la boutique facture votre forfait, **Facturation** n’affiche pas la carte du forfait familial. Pour partager de l’espace avec votre famille, passez d’abord à la facturation web, puis suivez le [guide du forfait familial](/account/family-plan).

## Guides associés

- [Acheter ou restaurer un forfait de stockage dans l’application mobile](/account/store-plan-buy-restore)
- [Résilier ou passer à un forfait inférieur sans perdre la trace de vos fichiers](/account/cancel-or-downgrade)
- [Demander un remboursement et comprendre ce qui change](/account/request-refund)
