---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Dépanner une connexion dosya VPN qui ne démarre pas",
  "summary": "Passez ces points en revue quand dosya VPN reste bloqué sur Starting ou affiche une erreur : votre forfait, la ville, les autorisations système et votre propre réseau.",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Client/Display.cs, apps/vpn-linux/src/display.rs, apps/api/src/lib/vpn/entitlement.ts et apps/api/src/pages/api/vpn/devices/index.ts. Les états d’erreur ont été lus dans le code source et n’ont pas été reproduits sur un appareil.",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "le VPN ne se connecte pas",
    "erreur VPN",
    "bloqué sur Starting",
    "impossible d’activer le VPN",
    "VPN indisponible"
  ],
  "sourceRevision": 1,
  "sourceHash": "4309a384e35ca00921c12be39d914bae8979876b6aca966a05e1c248b3aaede8"
}
---
Partez du message affiché par l’application. Chaque message correspond à une cause différente.

## L’application indique que le VPN ne fait pas partie de votre forfait

| Message | Que faire |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | Le compte est au forfait gratuit. Mettez votre forfait à niveau, ou abonnez-vous dans l’application pour iPhone, iPad, Mac ou Android. Consultez [Qui peut utiliser dosya VPN](/vpn/plans-and-subscriptions). |
| **Your last payment didn't go through.** | Mettez à jour vos informations de paiement sous **Facturation** dans l’application web, puis sélectionnez **I've upgraded, check again**. Sur iPhone, iPad et Mac, le bouton s’appelle **Check again**. |
| **You've used this month's fair-use allowance.** | Le VPN sera de nouveau disponible le 1er du mois. Consultez [Votre quota mensuel de données VPN](/vpn/monthly-data-allowance). |
| **The VPN isn't available on your account yet.** | Vérifiez que vous êtes connecté avec le compte qui dispose du forfait. Si c’est le bon, contactez l’assistance. |
| **We can't check your plan right now.** | Problème temporaire de notre côté. Réessayez dans une minute. |

Vous venez de payer ? Attendez quelques secondes, puis relancez la vérification. Vous déconnecter puis vous reconnecter actualise aussi le forfait.

## Étapes : quand l’application reste bloquée sur Starting

Une ville inactive met environ 1 à 2 minutes à démarrer. Attendez trois minutes avant de conclure à un problème.

1. Appuyez sur le bouton pour annuler, puis connectez-vous à une ville marquée **Ready**. Si cela fonctionne, la première ville était seulement lente à démarrer.
2. Si vous voyez **We couldn't start** suivi d’un pays, appuyez de nouveau sur **Connect**. L’application fait une nouvelle tentative.
3. Si le message est **All of our VPN servers are busy right now**, attendez quelques minutes ou choisissez une ville **Ready**.

## Message « We couldn't turn on the VPN on this device »

Le serveur fonctionne, mais votre appareil a refusé d’ouvrir le tunnel.

- **iPhone, iPad, Mac :** vous avez peut-être refusé la configuration VPN. Appuyez sur **Connect** et choisissez **Allow** (Autoriser). Avec la version Mac en téléchargement direct, vérifiez aussi que l’extension dosya VPN est autorisée dans **System Settings** (Réglages Système), puis redémarrez le Mac si le problème persiste. Consultez [Configurer dosya VPN sur Mac](/vpn/install-mac).
- **Android :** acceptez la **Connection request** (demande de connexion). Si une autre application VPN a activé **Always-on VPN**, Android bloque la nôtre tant que vous ne désactivez pas cette option.
- **Windows :** pour **The dosya VPN service isn't running**, redémarrez le PC. Si le message revient, réinstallez l’application.
- **Linux :** suivez les indications du message. Le snap exige la commande `sudo snap connect dosya-vpn:network-manager` ; avec les autres paquets, NetworkManager doit être en cours d’exécution.

## Message « We couldn't reach dosya »

L’application ne parvient pas du tout à joindre notre service.

1. Vérifiez qu’Internet fonctionne sans le VPN en ouvrant un site web.
2. Sur un Wi-Fi avec page de connexion, comme dans un hôtel ou un aéroport, identifiez-vous d’abord sur cette page.
3. Désactivez les autres applications de VPN, de proxy ou de filtrage, puis réessayez.

## Le réseau bloque les VPN

Certains réseaux d’entreprise, d’établissement scolaire ou publics bloquent WireGuard, qui utilise le port UDP 51820. L’application atteint **Securing the connection**, puis échoue ou se reconnecte sans fin. Essayez avec les données mobiles ou un autre réseau pour le confirmer. Nous ne pouvons pas changer de port : sur un tel réseau, le VPN ne fonctionnera pas.

## Cet appareil a été retiré

**This device was removed from your dosya VPN devices** signifie que l’appareil a été retiré depuis un autre appareil ou dans l’application web. Appuyez sur **Connect** pour l’ajouter de nouveau. Si vous avez atteint la limite de 5 appareils, retirez-en d’abord un autre.

## Résultat attendu

La ligne d’état passe à **Connected** et le titre affiche **You're protected**.

## Le problème persiste

[Contactez l’assistance](/troubleshooting/contact-support) en indiquant votre plateforme, la version de l’application affichée en bas de **Settings**, la ville essayée et le message exact. N’envoyez ni fichiers de profil ni clés.

## Guides associés

- [Pourquoi le serveur d’une ville met une ou deux minutes à démarrer](/vpn/first-connection-wait)
- [Pas d’accès à Internet une fois connecté à dosya VPN](/vpn/no-internet-while-connected)
- [Contacter l’assistance avec les informations utiles](/troubleshooting/contact-support)
