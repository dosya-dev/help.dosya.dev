---
{
  "articleId": "hc-vpn-overview",
  "locale": "fr",
  "revision": 1,
  "title": "Comment fonctionne dosya VPN",
  "summary": "Découvrez ce que fait dosya VPN, sur quels appareils il fonctionne, comment les villes démarrent à la demande et ce que le VPN protège ou non.",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/locations.ts, apps/api/migrations/0518_vpn.sql, apps/api/src/pages/api/vpn/index.ts, apps/vpn-android/app/src/main/res/values/strings.xml et apps/vpn-apple/App/Shared/OnboardingView.swift. Aucun test sur appareil n’a été effectué pour ce guide.",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "dosya VPN",
    "WireGuard",
    "villes VPN",
    "à quoi sert un VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec8fb970bdf01758bb519d2cfed6ad508ffdeac670b0f88cd7bf92886e518506"
}
---
dosya VPN fait passer toute l’activité en ligne de votre appareil par un tunnel chiffré jusqu’à un serveur dosya situé dans la ville de votre choix. Les sites web voient alors l’adresse de ce serveur au lieu de celle de votre connexion fixe ou mobile, et votre fournisseur d’accès ne voit que du trafic chiffré à destination de dosya.

## Ce qui est inclus

- **Des applications pour six plateformes.** iPhone, iPad, Mac, Android, Windows et Linux. Vous pouvez aussi utiliser l’application WireGuard officielle ou un routeur, avec des profils fournis par l’application web.
- **20 villes dans 19 pays.** Europe, Amériques, Asie-Pacifique, Moyen-Orient et Afrique. Les États-Unis en comptent deux : New Jersey et Los Angeles.
- **Jusqu’à 5 appareils** sur un même compte.
- **500 Go de trafic par mois**, dans le cadre d’une utilisation raisonnable.
- **WireGuard**, un protocole VPN ouvert et moderne. Tout le trafic de l’appareil passe par le tunnel, en IPv4 comme en IPv6.

Le VPN fait partie de tous les forfaits dosya payants, et vous pouvez aussi l’acheter seul dans les applications pour téléphone et pour Mac. Consultez [Qui peut utiliser dosya VPN](/vpn/plans-and-subscriptions).

## Les serveurs démarrent quand vous en avez besoin

La plupart des services VPN laissent tous leurs serveurs allumés en permanence. Nous démarrons le serveur d’une ville dès qu’une première personne veut s’y connecter, puis nous l’éteignons après un certain temps d’inactivité. C’est pourquoi chaque ville porte l’une de ces deux mentions dans l’application :

- **Ready** (prêt) : un serveur y tourne déjà. La connexion prend quelques secondes.
- **about 1–2 min** (environ 1 à 2 min) : la ville est inactive. L’application démarre un serveur pour vous et se connecte dès qu’il est prêt.

Toutes les personnes connectées à une même ville partagent son serveur. Le guide [Pourquoi le serveur d’une ville met une ou deux minutes à démarrer](/vpn/first-connection-wait) explique cette attente plus en détail.

## Votre clé : ce qu’elle est et où elle est conservée

Chaque appareil génère sa propre clé WireGuard lors de votre première connexion. La partie privée reste sur cet appareil. Nous ne recevons que la partie publique, qui permet au serveur de reconnaître l’appareil. Personne chez dosya ne peut reconstituer votre clé ni se connecter à votre place.

## Ce qu’un VPN ne fait pas

- Il ne vous rend pas anonyme. Les sites peuvent toujours vous reconnaître grâce aux comptes auxquels vous vous connectez, aux cookies et à l’empreinte de votre navigateur.
- Il ne change rien au chiffrement de vos fichiers dosya. Les transferts de fichiers sont déjà chiffrés en transit, avec ou sans le VPN.
- Il ne bloque ni les publicités, ni les traqueurs, ni les logiciels malveillants.
- Il n’est pas fait pour l’envoi d’e-mails en masse. Les e-mails sortants sur le port 25 sont bloqués sur nos serveurs.

## Étapes : bien démarrer

1. Vérifiez que votre compte inclut le VPN. Le guide [Qui peut utiliser dosya VPN](/vpn/plans-and-subscriptions) présente les possibilités.
2. Ouvrez le guide d’installation correspondant à votre appareil : [iPhone et iPad](/vpn/install-iphone-ipad), [Mac](/vpn/install-mac), [Android](/vpn/install-android), [Windows](/vpn/install-windows) ou [Linux](/vpn/install-linux).
3. Connectez-vous à votre compte, choisissez une ville, puis appuyez sur **Connect**.

## Résultat attendu

Dès que l’application affiche **You're protected** (« Vous êtes protégé »), toutes les applications de l’appareil accèdent à Internet par la ville choisie. Pour savoir ce que nous enregistrons pendant votre connexion, lisez [Ce que dosya VPN enregistre à votre sujet](/vpn/what-we-record).

## Guides associés

- [Qui peut utiliser dosya VPN et comment l’obtenir](/vpn/plans-and-subscriptions)
- [Pourquoi le serveur d’une ville met une ou deux minutes à démarrer](/vpn/first-connection-wait)
- [Ce que dosya VPN enregistre à votre sujet](/vpn/what-we-record)
