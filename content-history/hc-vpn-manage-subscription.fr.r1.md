---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer ou résilier un abonnement VPN",
  "summary": "Retrouvez votre abonnement dosya VPN, changez sa durée, résiliez-le dans l’App Store ou Google Play et restaurez un achat sur un nouvel appareil.",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/PurchaseStore.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/api/src/lib/vpn/entitlement.ts et apps/api/migrations/0519_vpn_store_subscription.sql. Aucun achat, aucune résiliation ni aucun remboursement réel n’a été effectué pour ce guide.",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "résilier l’abonnement VPN",
    "restaurer les achats",
    "abonnement App Store",
    "abonnement Google Play",
    "remboursement"
  ],
  "sourceRevision": 1,
  "sourceHash": "09f1c33da2f78b9f35ff35015b2cd7772bb855c5156f94b26f5e643e8fe523c5"
}
---
Ce guide concerne un abonnement VPN acheté dans l’application dosya VPN. Si votre VPN est plutôt inclus dans un forfait dosya payant, gérez ce forfait sous **Facturation** dans l’application web. Le [guide de résiliation ou de passage à un forfait inférieur](/account/cancel-or-downgrade) explique comment faire.

## Vérifier ce dont vous disposez

Ouvrez **Settings** dans l’application dosya VPN. Une section **VPN subscription** apparaît quand le compte dispose d’un abonnement en boutique. Elle indique la durée, par exemple **12 months**, puis soit **Renews** avec la prochaine date de facturation, soit **Ends** avec le dernier jour d’accès.

Si la section est absente et que la ligne **Plan** indique **VPN included**, votre VPN est inclus dans un forfait dosya.

## Étapes : résilier sur iPhone, iPad ou Mac

1. Ouvrez **Settings** dans dosya VPN et sélectionnez **Manage subscription**. L’écran des abonnements d’Apple s’ouvre.
2. Sélectionnez **Cancel Subscription** et confirmez.

Vous pouvez accéder au même écran depuis l’App Store : touchez votre photo de profil, puis **Subscriptions**.

## Étapes : résilier sur Android

1. Ouvrez **Settings** dans dosya VPN et touchez **Manage subscription**. La page des abonnements de Google Play s’ouvre.
2. Touchez **dosya VPN**, puis **Cancel subscription**, et suivez les instructions.

## Résultat attendu

Le VPN continue de fonctionner jusqu’à la fin de la période payée. Dans **Settings**, **Renews** est remplacé par **Ends** suivi de cette date. Résiliez au moins 24 heures avant la date de renouvellement pour éviter le prochain prélèvement.

Supprimer l’application ne résilie pas l’abonnement.

## Abonnement souscrit dans une autre boutique d’applications

Un abonnement ne peut être géré que dans la boutique où il a été acheté. L’application vous indique laquelle :

- Sur Android : **Manage it from the Apple device you subscribed on.**
- Sur iPhone, iPad ou Mac : **Bought on Google Play. Manage it in the Play Store on your Android device.**

Le VPN, lui, continue de fonctionner sur tous les appareils connectés au même compte dosya.

## Changer la durée

Ouvrez l’écran des abonnements de la boutique comme indiqué ci-dessus et choisissez une autre durée. Apple et Google décident de la date d’effet du changement et de la facturation d’une éventuelle différence.

## Restaurer un achat

Utilisez cette option après avoir réinstallé l’application ou changé de téléphone, si l’application affiche **Get dosya VPN** alors que vous êtes abonné.

1. Connectez-vous à dosya VPN avec le même compte dosya qu’auparavant.
2. Vérifiez que l’appareil utilise le compte Apple ou le compte Google avec lequel l’abonnement a été acheté.
3. Sur **Get dosya VPN**, sélectionnez **Restore purchases**.

Si rien n’est trouvé, l’application l’indique. Vérifiez que les deux comptes sont les bons, puis réessayez.

## Vous avez payé, mais le VPN n’est pas activé

L’activation prend généralement quelques secondes. Si l’écran ne change pas, sélectionnez **Check again** sur iPhone, iPad ou Mac, ou **I've upgraded, check again** sur Android. Un achat soumis à approbation, par exemple avec « Demander l’autorisation d’achat » du Partage familial, active le VPN dès qu’il est approuvé.

## Remboursements

Apple et Google gèrent les remboursements des achats effectués dans leurs boutiques. Demandez-en un sur reportaproblem.apple.com pour Apple, ou depuis l’historique de vos commandes pour Google Play.

## Guides associés

- [Qui peut utiliser dosya VPN et comment l’obtenir](/vpn/plans-and-subscriptions)
- [Résiliez ou passez à un forfait inférieur sans perdre vos fichiers de vue](/account/cancel-or-downgrade)
- [Résoudre un échec de paiement ou une facture inattendue](/troubleshooting/billing)
