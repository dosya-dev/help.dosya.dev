---
{
  "articleId": "hc-vpn-plans",
  "locale": "fr",
  "revision": 1,
  "title": "Qui peut utiliser dosya VPN et comment l’obtenir",
  "summary": "Découvrez quels forfaits dosya incluent le VPN, en quoi l’abonnement VPN de l’application s’en distingue et ce que devient l’accès quand un forfait prend fin ou qu’un paiement échoue.",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/store-products.ts, apps/api/migrations/0519_vpn_store_subscription.sql, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt et apps/vpn-android/app/src/main/res/values/strings.xml. Aucun achat n’a été effectué pour ce guide.",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "forfait VPN",
    "abonnement VPN",
    "VPN avec forfait payant",
    "VPN avec forfait gratuit",
    "achat intégré"
  ],
  "sourceRevision": 1,
  "sourceHash": "4d35a66b9e27fa8667227ec020bf75cc8b7a754210538fceeb87aada039b6cc8"
}
---
Vous pouvez utiliser dosya VPN de deux façons : avec n’importe quel forfait dosya payant, ou avec un abonnement VPN acheté dans l’application. Le forfait gratuit n’inclut pas le VPN.

## Étapes : utiliser un forfait dosya payant

Tous les forfaits dosya payants incluent le VPN sans frais supplémentaires. Il n’y a rien à activer. Connectez-vous à une application VPN avec le même compte : la ligne **Plan** de **Settings** indique **VPN included**.

Si vous avez le forfait gratuit, mettez-le à niveau dans l’application web, sous **Facturation**. Le [guide de mise à niveau](/account/upgrade-storage) détaille le paiement. Après la mise à niveau, revenez dans l’application VPN et sélectionnez **I've upgraded, check again**. Sur iPhone, iPad et Mac, le bouton s’appelle **Check again**.

## Étapes : s’abonner dans l’application

Si vous ne voulez que le VPN, vous pouvez vous abonner dans l’application sur iPhone, iPad et Android, ainsi que dans la version Mac App Store. L’écran s’intitule **Get dosya VPN** et propose quatre durées : **1 month**, **3 months**, **6 months** et **12 months**. Le VPN est le même quelle que soit la durée. Plus elle est longue, moins le prix par mois est élevé, et l’application affiche le prix dans votre devise avant que vous confirmiez.

À savoir sur cet abonnement :

- C’est Apple ou Google qui vous facture, et l’abonnement se renouvelle automatiquement pour la même durée tant que vous ne le résiliez pas.
- Il est rattaché au compte dosya auquel vous étiez connecté lors de l’achat. Le VPN fonctionne donc aussi sur vos autres appareils avec ce compte, y compris sous Windows et Linux.
- Il n’ajoute que le VPN. Votre stockage de fichiers reste inchangé.

L’application Windows, l’application Linux et l’application Mac téléchargée depuis dosya.dev n’ont pas d’écran d’achat. Dans ce cas, prenez un forfait dosya payant ou abonnez-vous une fois sur un téléphone.

## Résultat attendu

Dans les deux cas, la ligne **Plan** de **Settings** indique **VPN included** dans l’application, et le bouton **Connect** de l’écran d’accueil fonctionne.

## Ne payez pas deux fois

Un forfait dosya payant couvre déjà le VPN. Si vous mettez votre forfait à niveau alors qu’un abonnement VPN de l’App Store ou de Google Play est encore en cours, l’abonnement en boutique continue de se renouveler tant que vous ne le résiliez pas vous-même. Le guide [Gérer ou résilier un abonnement VPN](/vpn/manage-subscription) indique où le faire.

## Quand l’accès prend fin

- **Forfait résilié ou passage au forfait gratuit :** le VPN s’arrête à la fin de la période payée. Un appareil connecté à ce moment-là est déconnecté en deux minutes environ.
- **Échec de paiement sur un forfait dosya :** le VPN est suspendu immédiatement et l’application indique **Your last payment didn't go through**. Mettez à jour vos informations de paiement sous **Facturation** dans l’application web, puis sélectionnez **I've upgraded, check again**. Sur iPhone, iPad et Mac, le bouton s’appelle **Check again**.
- **Abonnement en boutique résilié :** le VPN continue de fonctionner jusqu’à la date affichée à côté de **Ends** dans **Settings**.

Vos appareils et leurs clés restent sur le compte tant que l’accès est suspendu : vous n’aurez donc rien à reconfigurer quand vous reviendrez.

## Guides associés

- [Gérer ou résilier un abonnement VPN](/vpn/manage-subscription)
- [Mettre à niveau un forfait ou ajouter du stockage](/account/upgrade-storage)
- [Résoudre un échec de paiement ou une facture inattendue](/troubleshooting/billing)
