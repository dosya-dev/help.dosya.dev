---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "fr",
  "revision": 1,
  "title": "Pas d’accès à Internet une fois connecté à dosya VPN",
  "summary": "Comprenez pourquoi les sites ne se chargent plus ou ralentissent avec dosya VPN connecté, et réglez le problème : changez de ville ou de réseau, ou modifiez le paramètre de blocage.",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/api/src/pages/api/vpn/index.ts et apps/vpn-node/README.md. Les symptômes n’ont pas été reproduits sur un appareil pour ce guide.",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN sans Internet",
    "VPN lent",
    "sites web qui ne se chargent pas avec le VPN",
    "état Reconnecting",
    "envoi d’e-mails impossible avec le VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "bf4883459eddf8af9b624ce2180e3442c9d8aa1a6005ad0c1179f1ccc2b14805"
}
---
L’application indique **Connected**, mais les pages ne se chargent pas ou tout est lent. Effectuez ces vérifications dans l’ordre.

## Étapes : trouver la cause

### 1. Déconnecter le VPN et tester sans lui

Appuyez sur **Disconnect** et ouvrez un site web. S’il ne se charge toujours pas, le problème vient de votre Wi-Fi ou de votre connexion mobile, pas du VPN.

Si vous n’avez toujours pas d’accès à Internet après la déconnexion, le paramètre de blocage retient peut-être le trafic. Sur Android, désactivez **Block connections without VPN** dans les paramètres VPN du système. Sur iPhone, iPad et Mac, désactivez **Block traffic if the VPN drops** dans les **Settings** de l’application.

### 2. Attendre la fin d’une reconnexion

Si la ligne d’état indique **Reconnecting**, le serveur de votre ville a été remplacé et l’application vous transfère vers le nouveau. Cela prend normalement moins d’une minute. Si le paramètre de blocage est activé, vos applications sont hors ligne pendant ce temps : c’est voulu.

L’application vérifie la connexion environ toutes les 20 secondes. Si le serveur ne répond pas pendant quelques minutes, elle tente d’elle-même de rétablir la connexion et insiste plusieurs minutes avant d’abandonner et de désactiver le VPN.

### 3. Se reconnecter ou changer de ville

1. Déconnectez le VPN, attendez cinq secondes, puis reconnectez-le.
2. Si cela ne suffit pas, choisissez une autre ville, de préférence marquée **Ready**.

Si une ville échoue de façon répétée alors que d’autres fonctionnent, signalez-la à l’assistance.

### 4. Après un changement de réseau

Passer du Wi-Fi aux données mobiles ou l’inverse, ou sortir un ordinateur portable de veille, peut bloquer le tunnel un court instant. Il se rétablit en général tout seul en moins d’une minute. Déconnecter puis reconnecter le VPN est plus rapide.

### 5. Un seul site ou une seule application ne fonctionne pas

- **Les sites de streaming, de banque et d’achat** refusent parfois les connexions venant de serveurs VPN. Essayez une autre ville ou déconnectez le VPN pour ce site.
- **L’envoi d’e-mails depuis une application de messagerie échoue.** Nos serveurs bloquent les e-mails sortants sur le port 25 pour empêcher le spam. Utilisez plutôt le port 587 ou 465, que la plupart des fournisseurs acceptent, ou utilisez le webmail.
- **Les imprimantes, appareils de cast et autres appareils locaux** peuvent être inaccessibles tant que toutes les connexions passent par le tunnel. Déconnectez le VPN pour les utiliser.
- **Un système professionnel ou scolaire** peut n’accepter que les connexions venant d’adresses qu’il connaît.

### 6. Tout fonctionne, mais lentement

Un VPN impose un détour, un peu de lenteur est donc normal. Pour la réduire :

- Choisissez la ville la plus proche de vous. La distance compte plus que tout le reste.
- Testez d’abord votre débit sans le VPN. Le VPN ne peut pas être plus rapide que la connexion sur laquelle il repose.
- Réessayez à un autre moment. Chaque ville correspond à un seul serveur partagé, qui peut être chargé.
- En Wi-Fi, rapprochez-vous du routeur ou branchez-vous par câble.

### 7. Vérifier qu’aucun autre VPN ni filtre n’est actif

Un autre VPN, un agent de sécurité d’entreprise ou une application de filtrage DNS peuvent entrer en conflit avec le tunnel. Désactivez-les et reconnectez le VPN.

## Résultat attendu

Les sites se chargent de nouveau, l’application affiche **Connected** et un site de test d’adresse IP montre toujours celle du serveur dosya.

## Le problème persiste

[Contactez l’assistance](/troubleshooting/contact-support) en indiquant votre plateforme, la version de l’application, la ville, le type de réseau utilisé et ce qui se passe quand vous déconnectez le VPN. Cela nous suffit pour examiner le serveur concerné.

## Guides associés

- [Dépanner une connexion dosya VPN qui ne démarre pas](/vpn/cannot-connect)
- [Bloquer le trafic en cas de coupure du VPN](/vpn/block-traffic-if-vpn-drops)
- [Résoudre une importation ou un téléchargement lent](/troubleshooting/slow-transfer)
