---
{
  "articleId": "hc-vpn-wireguard-profiles",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser dosya VPN avec l’application WireGuard ou un routeur",
  "summary": "Créez des profils WireGuard pour dosya VPN dans l’application web, scannez le code QR ou téléchargez les fichiers, démarrez une ville et activez le tunnel.",
  "category": "vpn",
  "articleSlug": "wireguard-profiles",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/web/src/pages/vpn.tsx, apps/web/src/components/vpn/vpn-profiles.tsx, apps/web/src/components/vpn/vpn-dialogs.tsx, apps/web/src/lib/vpn-config.ts, apps/web/src/lib/vpn-guide.ts, apps/web/src/i18n/messages/en.json et apps/api/src/pages/api/vpn/index.ts. Aucun profil n’a été importé dans un client WireGuard ni dans un routeur pour ce guide.",
  "related": [
    "hc-vpn-devices",
    "hc-vpn-server-start",
    "hc-vpn-install-linux"
  ],
  "keywords": [
    "profil WireGuard",
    "fichier conf",
    "code QR",
    "VPN sur routeur",
    "application WireGuard"
  ],
  "sourceRevision": 1,
  "sourceHash": "3d9518b5e1d6c70f0af84a8c99d8b56d2bddccdd343e1839978d86302774c6c6"
}
---
Nos applications ne sont pas obligatoires. Tout client WireGuard peut se connecter à dosya VPN avec un profil issu de l’application web. Cela convient aux routeurs, aux appareils sans application dosya VPN et aux personnes qui utilisent déjà WireGuard.

La différence avec nos applications : un client WireGuard ne peut pas démarrer un serveur lui-même. Vous démarrez d’abord la ville sur le web, puis vous activez le tunnel.

## Étapes : créer un appareil et ses profils

1. Connectez-vous sur [app.dosya.dev](https://app.dosya.dev) et ouvrez **VPN** dans la barre latérale.
2. Sélectionnez **Add a device**.
3. Saisissez un **Device name** que vous reconnaîtrez, choisissez le type d’appareil et sélectionnez **Create**.
4. Transférez les profils sur l’appareil :
   - **Téléphone ou tablette :** ouvrez l’application WireGuard, touchez **+**, choisissez **Scan from QR code** et scannez le code affiché à l’écran. Utilisez **Profile for** pour afficher le code d’une autre ville.
   - **Ordinateur ou routeur :** sélectionnez **Download all 20 locations**. Vous obtenez `dosya-vpn-profiles.zip`, avec un fichier `.conf` par ville, nommé par exemple `dosya-de.conf`.
5. Sélectionnez **I've scanned it** quand vous avez terminé.

Conservez le fichier zip téléchargé en lieu sûr. La clé de cet appareil est générée dans votre navigateur et ne nous est jamais envoyée : nous ne pouvons donc pas réafficher ces profils.

## Étapes : se connecter

1. Sur la page **VPN**, repérez la ville dans la liste **Locations** et sélectionnez **Start**. Son état passe à **Starting** avec un chronomètre, puis à **Ready**. Une ville déjà **Ready** affiche **Connect** et ne demande aucune attente.
2. Quand la page indique **Ready: turn the tunnel on in the WireGuard app**, activez le profil de cette même ville dans votre client WireGuard.
3. Surveillez la page. Elle passe à **Connected** avec le nom de votre appareil dès que le serveur voit votre appareil.

Si la page affiche **Not connecting?**, désactivez le tunnel, attendez quelques secondes, puis réactivez-le.

## Résultat attendu

La page **VPN** affiche **Connected** avec le nom de votre appareil. Votre client WireGuard indique une poignée de main (handshake) récente et des données circulant dans les deux sens.

## Ajouter des villes à un appareil existant

1. Sous **Your devices**, sélectionnez **Get profiles** à côté de l’appareil.
2. Choisissez l’un des fichiers `.conf` existants de cet appareil. Le fichier est lu dans votre navigateur et n’est envoyé nulle part.
3. Téléchargez ou scannez les profils des autres villes.

Un fichier provenant d’un autre appareil est refusé avec le message **This file belongs to a different device.**

## Routeurs et connexions permanentes

Importez le fichier `.conf` d’une ville dans les paramètres du client WireGuard de votre routeur. Deux points à prévoir :

- Un serveur reste allumé tant qu’un appareil y est connecté : un routeur qui maintient le tunnel actif maintient donc sa ville en marche.
- Si le routeur perd le tunnel assez longtemps pour que la ville s’éteigne, redémarrez la ville sur la page **VPN** avant que le routeur puisse se reconnecter.

Tous les appareils derrière le routeur comptent pour un seul de vos 5 appareils et partagent le même quota mensuel de données.

## Détails des profils

Les profils font passer tout le trafic IPv4 et IPv6 par le tunnel, utilisent le port UDP 51820 et définissent les serveurs DNS 9.9.9.9 et 149.112.112.112. Si vous modifiez **AllowedIPs** pour n’acheminer qu’une partie du trafic, le reste passe par votre connexion normale.

## Guides associés

- [Ajouter, consulter et retirer des appareils VPN](/vpn/manage-devices)
- [Pourquoi le serveur d’une ville met une ou deux minutes à démarrer](/vpn/first-connection-wait)
- [Configurer dosya VPN sur Linux](/vpn/install-linux)
