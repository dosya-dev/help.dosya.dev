---
{
  "articleId": "hc-vpn-locations",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir ou changer la ville de votre VPN",
  "summary": "Apprenez à choisir une ville dosya VPN, à chercher dans la liste des 20 villes, à lire les mentions Ready et about 1–2 min, et à changer de ville une fois connecté.",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/locations.ts, apps/vpn-apple/App/Shared/LocationPickerView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw et apps/vpn-linux/ui/pages.slint. Aucun test sur appareil n’a été effectué pour ce guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "ville VPN",
    "changer de pays",
    "liste des villes VPN",
    "liste des serveurs",
    "mention Ready"
  ],
  "sourceRevision": 1,
  "sourceHash": "f2f41af833e094e14118f89b78515171e9199831e1eea281c1aeec281f2b348b"
}
---
dosya VPN propose 20 villes dans 19 pays. L’application se connecte à la dernière ville utilisée. La première fois, il s’agit de Francfort, en Allemagne.

## Étapes : choisir une ville

1. Sur l’écran d’accueil, touchez la carte **Location** ou cliquez dessus. Sur Mac et Linux, la carte comporte un bouton **Change**.
2. Faites défiler la liste ou tapez dans le champ de recherche. Vous pouvez chercher par pays, par ville ou par code pays à deux lettres.
3. Sélectionnez une ligne.

La liste se ferme et l’application se connecte aussitôt à cette ville. Si vous étiez déjà connecté ailleurs, elle se déconnecte d’abord de l’ancienne ville, puis se connecte à la nouvelle. Pendant les quelques secondes qui séparent les deux, votre trafic passe par votre connexion habituelle, sauf si vous avez activé [Bloquer le trafic en cas de coupure du VPN](/vpn/block-traffic-if-vpn-drops).

## Comprendre les mentions

Chaque ligne affiche un drapeau, le pays, la ville et une mention :

- **Ready** avec un point vert : un serveur est en marche. La connexion prend quelques secondes.
- **about 1–2 min** : la ville est inactive. Si vous la sélectionnez, un serveur démarre, ce qui prend à peu près ce temps-là.

Votre dernière ville apparaît en haut, sous **Recent**. Les autres sont regroupées par région.

## Villes disponibles

| Région | Villes |
| --- | --- |
| Europe | Londres, Paris, Francfort, Amsterdam, Madrid, Stockholm, Varsovie |
| Amériques | New Jersey, Los Angeles, Toronto, Mexico, São Paulo, Santiago |
| Asie-Pacifique | Mumbai, Tokyo, Séoul, Singapour, Sydney |
| Moyen-Orient et Afrique | Tel Aviv, Johannesburg |

## Quelle ville choisir ?

- **Pour la vitesse,** choisissez la ville la plus proche de vous. L’application ne sélectionne pas automatiquement la ville la plus rapide.
- **Pour accéder à un service d’un pays précis,** choisissez une ville de ce pays. Nous ne pouvons pas garantir que tous les services de streaming ou bancaires acceptent les connexions VPN.
- **Pour attendre le moins possible,** choisissez une ligne marquée **Ready**.

## Démarrage des villes : les limites

Démarrer une ville inactive mobilise un nouveau serveur. Par souci d’équité, un compte ne peut démarrer que quelques nouveaux serveurs par heure. Si vous enchaînez rapidement de nombreuses villes inactives, l’application affiche **You've started a lot of locations recently. Please try again in a while.** Les villes marquées **Ready** ne sont pas concernées : vous pouvez toujours vous y connecter.

## Résultat attendu

Une fois la ville sélectionnée, l’écran d’accueil affiche **Connected**, et **Traffic leaves from** indique la nouvelle ville. Sur un site qui affiche votre adresse IP, le pays correspond à votre choix.

## Guides associés

- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Pourquoi le serveur d’une ville met une ou deux minutes à démarrer](/vpn/first-connection-wait)
- [Comment fonctionne dosya VPN](/vpn/how-it-works)
