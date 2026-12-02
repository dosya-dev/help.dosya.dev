---
{
  "articleId": "hc-vpn-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter et déconnecter dosya VPN",
  "summary": "Apprenez à activer et désactiver dosya VPN, à interpréter les états Connected, Starting et Reconnecting, et à vérifier que votre trafic passe bien par le VPN.",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-apple/App/Shared/HomeView.swift, apps/vpn-apple/App/Shared/Components.swift, apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw et apps/vpn-linux/src/display.rs. Aucun test sur appareil n’a été effectué pour ce guide.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "connecter le VPN",
    "déconnecter le VPN",
    "message You're protected",
    "état Reconnecting",
    "vérifier que le VPN fonctionne"
  ],
  "sourceRevision": 1,
  "sourceHash": "0233890b0f5f6d706e713be16e3b8af1fd543c8d8b82002cc5925b2c36f6e287"
}
---
L’écran d’accueil suit le même principe sur toutes les plateformes : un grand bouton, surmonté d’une ligne d’état. Ce guide explique la signification de chaque état.

## Étapes : connecter le VPN

1. Ouvrez dosya VPN.
2. Regardez la carte **Location**. Elle indique le pays et la ville de connexion. Touchez-la ou cliquez dessus pour en choisir une autre.
3. Appuyez sur **Connect**.

Si un serveur tourne déjà dans la ville, vous êtes connecté en quelques secondes. Si elle est inactive, l’application démarre d’abord un serveur et affiche la progression.

## Signification de chaque état

| Ligne d’état | Titre | Ce qui se passe |
| --- | --- | --- |
| **Not connected** | **Your connection is open** | Le trafic passe par votre fournisseur d’accès à Internet, comme d’habitude. |
| **Starting** | **Starting your server** | Un serveur démarre dans votre ville. Le bouton affiche un chronomètre. Appuyez de nouveau dessus pour annuler. |
| **Connected** | **You're protected** | Tout le trafic de l’appareil passe par le tunnel. Le chronomètre indique depuis combien de temps vous êtes connecté. |
| **Reconnecting** | **Moving you to a new server** | Le serveur de votre ville a été redémarré. L’application vous transfère vers le nouveau, en général en moins d’une minute, sans action de votre part. |

## Étapes : déconnecter le VPN

Appuyez de nouveau sur le grand bouton. Une fois connecté, il indique **Disconnect**. Sous Windows et Linux, vous pouvez aussi faire un clic droit sur l’icône de la zone de notification et choisir **Disconnect**.

Vous pouvez fermer l’application en restant connecté. Le tunnel reste actif jusqu’à la déconnexion du VPN ou du compte, ou la désactivation du VPN dans les paramètres système.

## Résultat attendu

Après la connexion, la ligne d’état affiche **Connected** avec un chronomètre et le titre indique **You're protected**. Après la déconnexion, elle revient à **Not connected**.

## Ce qu’affiche la carte une fois connecté

- **Websites see** : l’adresse publique du serveur dosya. C’est elle que les sites enregistrent à la place de votre propre adresse.
- **Traffic leaves from** : la ville et le pays de ce serveur.
- **This month** : les données utilisées sur votre quota mensuel. Consultez [Votre quota mensuel de données VPN](/vpn/monthly-data-allowance).

## Vérifier que le VPN fonctionne

1. Avant de vous connecter, recherchez « quelle est mon adresse IP » sur le web et notez l’adresse.
2. Connectez le VPN, rechargez la page et comparez.

La nouvelle adresse doit correspondre à **Websites see** dans l’application. Certains sites affichent plutôt une adresse IPv6 : elle diffère de l’adresse IPv4 de l’application, mais appartient bien au serveur dosya.

## Quand le VPN se désactive tout seul

- Votre appareil a été retiré du compte depuis un autre appareil ou dans l’application web.
- Votre forfait ou votre abonnement VPN a pris fin.
- Une autre application VPN a été activée, ou le VPN a été désactivé dans les paramètres système. L’application respecte ce choix et ne se reconnecte pas d’elle-même.
- L’application n’a pas pu joindre un serveur opérationnel après une douzaine de tentatives réparties sur plusieurs minutes.

Dans tous ces cas, l’écran d’accueil revient à **Not connected**, le plus souvent avec un court message d’explication.

## Guides associés

- [Choisir ou changer la ville de votre VPN](/vpn/choose-location)
- [Pourquoi le serveur d’une ville met une ou deux minutes à démarrer](/vpn/first-connection-wait)
- [Dépanner une connexion dosya VPN qui ne démarre pas](/vpn/cannot-connect)
