---
{
  "articleId": "hc-vpn-install-android",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer dosya VPN sur Android",
  "summary": "Installez dosya VPN depuis Google Play sur Android 8.0 ou ultérieur, connectez-vous à votre compte, acceptez la demande de connexion et connectez-vous à une première ville.",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-android/app/build.gradle.kts, apps/vpn-android/app/src/main/AndroidManifest.xml, apps/vpn-android/app/src/main/res/values/strings.xml, ainsi que Auth.kt, Home.kt, MainActivity.kt et MonitorService.kt dans apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn. Aucun test sur appareil physique n’a été effectué pour ce guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "VPN sur Android",
    "VPN Google Play",
    "demande de connexion",
    "notification VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "a52584b2991b3213c4397cadc1b3af1544d37f073ee49ec169903ba6d275c43a"
}
---
L’application Android fonctionne sur les téléphones et tablettes sous Android 8.0 ou ultérieur. Installez-la depuis Google Play, connectez-vous et approuvez une demande du système.

## Avant de commencer

- Il vous faut un compte dosya. Vous pouvez aussi en créer un dans l’application avec Google ou GitHub.
- Le VPN nécessite un forfait dosya payant ou un abonnement VPN, que vous pouvez acheter dans l’application.
- Une seule application VPN peut être active à la fois sur Android. Désactivez d’abord tout autre VPN.

## Étapes : installer et se connecter au compte

1. Ouvrez Google Play, recherchez **dosya VPN** et touchez **Install** (Installer). Vous pouvez aussi suivre le lien Google Play de la [page dosya VPN](https://dosya.dev/vpn/).
2. Ouvrez l’application et parcourez l’introduction, ou touchez **Skip**.
3. Touchez **I already have an account**. Choisissez **Continue with Google** ou **Continue with GitHub**, qui ouvrent votre navigateur, ou touchez **Sign in with email** et saisissez votre adresse e-mail et votre mot de passe.
4. Saisissez le code à 6 chiffres de votre application d’authentification si l’application le demande.

Si votre compte n’inclut pas le VPN, l’application affiche **Get dosya VPN**. Choisissez une durée et touchez **Subscribe** pour payer avec Google Play, ou mettez à niveau votre forfait dosya dans un navigateur et touchez **I've upgraded, check again**.

## Étapes : approuver la demande de connexion

1. L’application explique l’autorisation sur un écran intitulé **One permission, then you're set**. Touchez **Continue**.
2. Android affiche une **Connection request** (demande de connexion) indiquant que dosya VPN souhaite configurer une connexion VPN. Touchez **OK**. Android affiche ce même avertissement pour toutes les applications VPN.
3. Sur Android 13 ou ultérieur, l’application peut aussi demander l’autorisation d’envoyer des notifications. Accordez-la pour voir l’état de la connexion dans le volet de notifications. Le VPN se connecte quel que soit votre choix.
4. Touchez **Connect**.

## Résultat attendu

L’écran d’accueil affiche **You're protected**. Une icône de clé apparaît dans la barre d’état, et une notification intitulée **dosya VPN** indique **Connected through** suivi du code de la ville, par exemple DE. Touchez la notification pour revenir à l’application.

## Pendant que vous êtes connecté

La notification reste affichée tant que le VPN est activé. Elle permet à Android de maintenir la connexion quand l’application est fermée. Si le serveur auquel vous êtes connecté redémarre, l’application vous transfère vers le nouveau et la notification passe à **Reconnecting**.

Le VPN ne démarre pas tout seul après le redémarrage du téléphone. Pour qu’Android le démarre à votre place, activez **Always-on VPN** (VPN permanent) comme décrit dans [Bloquer le trafic en cas de coupure du VPN](/vpn/block-traffic-if-vpn-drops).

## Si vous avez touché Cancel

Touchez de nouveau **Connect** et choisissez **OK** dans la demande. Si une autre application VPN a pris la main entre-temps, Android repose la question à votre prochaine connexion avec dosya VPN.

## Guides associés

- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Bloquer le trafic en cas de coupure du VPN](/vpn/block-traffic-if-vpn-drops)
- [Qui peut utiliser dosya VPN et comment l’obtenir](/vpn/plans-and-subscriptions)
