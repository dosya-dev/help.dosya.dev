---
{
  "articleId": "hc-vpn-kill-switch",
  "locale": "fr",
  "revision": 1,
  "title": "Bloquer le trafic en cas de coupure du VPN",
  "summary": "Empêchez vos applications d’utiliser Internet hors VPN pendant que dosya VPN se reconnecte, avec l’arrêt d’urgence sur iPhone, iPad, Mac et Windows ou le VPN permanent (Always-on VPN) sur Android.",
  "category": "vpn",
  "articleSlug": "block-traffic-if-vpn-drops",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/TunnelController.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/DpapiVault.cs et apps/vpn-linux/ui/pages.slint. Le paramètre n’a pas été essayé sur un appareil pour ce guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-no-internet",
    "hc-vpn-install-android"
  ],
  "keywords": [
    "arrêt d’urgence (kill switch)",
    "VPN permanent (Always-on VPN)",
    "bloquer les connexions sans VPN",
    "coupure du VPN",
    "protection contre les fuites"
  ],
  "sourceRevision": 1,
  "sourceHash": "597cf83f762235c60f32dcd42498226457cb1ae3575427c9d26f38fa55c19a4c"
}
---
Si la connexion VPN s’interrompt un instant, par exemple pendant le redémarrage d’un serveur, vos applications repassent en temps normal par votre connexion habituelle. Le paramètre **Block traffic if the VPN drops** l’empêche : rien ne quitte l’appareil tant que le VPN n’est pas rétabli. C’est ce qu’on appelle souvent un arrêt d’urgence (kill switch). Il est désactivé par défaut.

## Étapes : iPhone, iPad et Mac

1. Ouvrez dosya VPN et accédez à **Settings**.
2. Sous **Connection**, activez **Block traffic if the VPN drops**.
3. Déconnectez le VPN, puis reconnectez-le. Le paramètre s’applique dès la connexion suivante.

Pendant que le VPN se reconnecte, vos applications n’ont pas accès à Internet. Elles reprennent dès que la connexion revient.

## Étapes : Windows

1. Ouvrez dosya VPN et accédez à **Settings**.
2. Sous **Connection**, activez **Block traffic if the VPN drops**.

Tant que le VPN est activé, rien ne quitte le PC autrement que par dosya VPN, même pendant le redémarrage d’un serveur. Désactiver le VPN lève le blocage : vous ne restez donc jamais coincé hors ligne après une déconnexion.

## Étapes : Android

Android assure lui-même cette protection. La ligne de l’application ouvre donc les paramètres système au lieu de servir d’interrupteur.

1. Dans dosya VPN, ouvrez **Settings** et touchez **Block traffic if the VPN drops**. Les paramètres VPN d’Android s’ouvrent.
2. Touchez l’icône en forme d’engrenage à côté de **dosya VPN**.
3. Activez **Always-on VPN** (VPN permanent), puis **Block connections without VPN**.

Avec ces deux options, Android démarre le VPN après un redémarrage et bloque tout le trafic tant que le VPN n’est pas connecté. Le nom exact de ces options varie légèrement selon le fabricant du téléphone.

Attention : cela bloque aussi le trafic quand vous vous déconnectez volontairement. Pour utiliser Internet sans le VPN, désactivez de nouveau **Block connections without VPN**.

## Sous Linux

L’application Linux ne propose pas ce paramètre. Si vous en avez besoin sous Linux, la méthode habituelle est une règle de pare-feu qui n’autorise le trafic que par l’interface VPN. L’application ne gère pas cette règle.

## Résultat attendu

Quand le paramètre est activé, une page en cours de chargement au moment où le VPN se coupe se met simplement en pause. Elle reprend quand la ligne d’état revient à **Connected**, et ne se charge jamais par votre connexion habituelle entre-temps.

## Ce que le paramètre ne couvre pas

- **Changement de ville.** L’application se déconnecte de l’ancienne ville avant de se connecter à la nouvelle. Sur iPhone, iPad et Mac, le blocage ne s’applique que lorsqu’une connexion est active ou en cours de reconnexion : une brève interruption est donc possible.
- **Avant la première connexion.** Sauf avec le VPN permanent d’Android (Always-on VPN), le trafic n’est pas bloqué tant que vous n’avez pas appuyé sur **Connect**.
- **Appareils locaux.** Avec le blocage activé, certains appareils de votre réseau, comme les imprimantes ou les appareils sur lesquels vous castez, peuvent devenir inaccessibles tant que vous êtes connecté.

## Si Internet ne fonctionne plus

Avec ce paramètre activé, un VPN qui ne parvient pas à se reconnecter vous laisse hors ligne : c’est voulu. Sur iPhone, iPad, Mac et Windows, ouvrez l’application et appuyez sur **Disconnect**, ou désactivez le paramètre. Sur Android, la déconnexion ne lève pas le blocage : désactivez **Block connections without VPN** dans les paramètres VPN du système. Autres vérifications : [Pas d’accès à Internet une fois connecté à dosya VPN](/vpn/no-internet-while-connected).

## Guides associés

- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Pas d’accès à Internet une fois connecté à dosya VPN](/vpn/no-internet-while-connected)
- [Configurer dosya VPN sur Android](/vpn/install-android)
