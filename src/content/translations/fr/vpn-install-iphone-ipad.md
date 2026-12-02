---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer dosya VPN sur iPhone ou iPad",
  "summary": "Installez dosya VPN sur un iPhone ou un iPad, connectez-vous avec votre compte dosya, autorisez la configuration VPN et établissez votre première connexion.",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-apple/project.yml, apps/vpn-apple/App/Shared/OnboardingView.swift, apps/vpn-apple/App/Shared/SignInView.swift, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/HomeView.swift et apps/vpn-apple/App/Shared/NoPlanView.swift. Aucun test sur appareil physique n’a été effectué pour ce guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "VPN sur iPhone",
    "VPN sur iPad",
    "VPN iOS",
    "ajouter des configurations VPN",
    "installer un VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "f154d3532fcb280b6f2a2eede379faf5e4424d95922a4a28a3d19c6a656ca66a"
}
---
L’application pour iPhone et iPad nécessite iOS ou iPadOS 16 ou ultérieur. La configuration prend environ deux minutes, plus une courte attente lors de la première connexion à une ville inactive.

## Avant de commencer

- Il vous faut un compte dosya. Vous pouvez en créer un dans l’application.
- Le VPN fonctionne avec un forfait dosya payant ou un abonnement VPN, proposé dans l’application pendant la configuration.
- Si votre compte utilise l’authentification à deux facteurs, gardez votre application d’authentification sous la main.

## Étapes : installer et se connecter au compte

1. Ouvrez l’App Store, recherchez **dosya VPN** et installez l’application. La [page dosya VPN](https://dosya.dev/vpn/) renvoie vers sa fiche.
2. Ouvrez l’application. Faites défiler les trois pages d’introduction ou touchez **Skip**.
3. Touchez **I already have an account**, puis choisissez **Continue with Google**, **Continue with Apple**, **Continue with GitHub** ou **Sign in with email**. Prenez la méthode que vous utilisez d’habitude pour dosya.
4. Si l’application le demande, saisissez le code à 6 chiffres de votre application d’authentification et touchez **Continue**.

Si l’application affiche **Get dosya VPN** après la connexion au compte, celui-ci n’inclut pas encore le VPN. Choisissez une durée et touchez **Subscribe**, ou mettez à niveau votre forfait dosya sur le web et touchez **Check again**.

## Étapes : autoriser le VPN et se connecter

1. Sur l’écran intitulé **One permission, then you're set**, touchez **Continue**.
2. iOS demande si « dosya VPN » peut ajouter des configurations VPN. Touchez **Allow** (Autoriser), puis confirmez avec Face ID, Touch ID ou votre code. Toute application VPN en a besoin, et le texte de l’avertissement est le même pour toutes.
3. Sur l’écran d’accueil, vérifiez la carte **Location**. Touchez-la pour choisir une autre ville.
4. Touchez **Connect**.

Pendant le démarrage du serveur, l’application affiche trois étapes et un chronomètre : le pays choisi, **Starting your server** et **Securing the connection**. Une ville marquée **Ready** se connecte en quelques secondes. Une ville marquée **about 1–2 min** demande à peu près ce temps.

## Résultat attendu

L’écran affiche **You're protected**, surmonté de **Connected** et d’un chronomètre. La carte située en dessous indique l’adresse que les sites web voient désormais et la ville d’où sort votre trafic. Un indicateur **VPN** apparaît aussi dans la barre d’état d’iOS ou dans le Centre de contrôle.

## Si vous avez touché Don't Allow

Sans la configuration VPN, l’application ne peut pas se connecter et affiche **We couldn't turn on the VPN on this device. Please try again.** Touchez de nouveau **Connect** et choisissez **Allow** quand iOS le demande.

Pour supprimer la configuration plus tard, ouvrez l’application **Settings** (Réglages) d’iOS, accédez à **General → VPN & Device Management → VPN** et supprimez **dosya VPN**. Se déconnecter du compte ne supprime pas cette configuration.

## Guides associés

- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Qui peut utiliser dosya VPN et comment l’obtenir](/vpn/plans-and-subscriptions)
- [Retrouver l’accès sans votre second facteur d’authentification](/account/two-factor-recovery)
