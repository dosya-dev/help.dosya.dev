---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer dosya VPN sur Windows",
  "summary": "Installez dosya VPN sous Windows 10 ou 11 avec l’installateur MSI, connectez-vous via votre navigateur, lancez le VPN et contrôlez-le depuis l’icône de la zone de notification.",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/installer/Package.wxs, apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj, apps/vpn-windows/src/DosyaVpn.App/Tray.cs et apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs. Le programme d’installation n’a pas été exécuté sur un PC Windows pour ce guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN sous Windows",
    "VPN Windows 11",
    "installateur MSI",
    "icône de la zone de notification",
    "PC Arm64"
  ],
  "sourceRevision": 1,
  "sourceHash": "f1bed708b3826aed1f9be8256a239c065506c00c39b6453736cba3bf2cba69ab"
}
---
dosya VPN pour Windows fonctionne sous Windows 10 version 1809 ou ultérieure et sous Windows 11. Des installateurs existent pour les PC x64 et Arm64.

## Avant de commencer

- Vous devez disposer des droits d’administrateur sur le PC. L’installateur ajoute un service en arrière-plan qui gère le tunnel.
- L’application Windows permet de se connecter au compte avec **Google** ou **GitHub**. Elle n’a pas de formulaire e-mail et mot de passe. Si c’est ainsi que vous vous connectez à dosya, utilisez plutôt l’application WireGuard, comme décrit dans [Utiliser dosya VPN avec l’application WireGuard ou un routeur](/vpn/wireguard-profiles).
- L’application Windows n’a pas d’écran d’achat. Votre compte doit disposer d’un forfait dosya payant ou d’un abonnement VPN acheté sur un téléphone ou un Mac.

## Étapes : installer

1. Ouvrez la [page dosya VPN](https://dosya.dev/vpn/) et téléchargez le fichier `.msi` Windows adapté à votre PC. Choisissez **x64** pour la plupart des PC et **Arm64** pour les appareils Snapdragon.
2. Exécutez le fichier et approuvez la demande d’autorisation administrateur de Windows. Si Windows affiche un avertissement au sujet de l’éditeur, vérifiez que le fichier provient de dosya.dev avant de continuer.
3. Ouvrez **dosya VPN** depuis le menu Démarrer.

L’installateur place l’application dans Program Files pour tous les utilisateurs du PC et la fait démarrer avec Windows, dans la zone de notification.

## Étapes : se connecter au compte, puis au VPN

1. Lisez l’introduction ou passez-la, puis choisissez **I already have an account**.
2. Sélectionnez **Continue with Google** ou **Continue with GitHub**. Votre navigateur s’ouvre. Terminez la connexion dans le navigateur : la fenêtre de l’application se met à jour d’elle-même.
3. Saisissez le code à 6 chiffres de votre application d’authentification si l’application le demande.
4. Vérifiez la carte **Location** et cliquez sur **Connect**. Le bouton affiche un chronomètre et **Click to cancel** pendant le démarrage du serveur.

## Résultat attendu

La fenêtre affiche **You're protected** avec **Connected** et un chronomètre. Elle indique aussi l’adresse vue par les sites web, la ville d’où sort votre trafic et la consommation du mois. Le point de l’icône de la zone de notification devient vert.

## Utiliser l’icône de la zone de notification

Fermer la fenêtre ne vous déconnecte pas. L’application continue de fonctionner dans la zone de notification, près de l’horloge. Faites un clic droit sur l’icône pour accéder à **Open dosya VPN**, **Connect** ou **Disconnect**, et **Quit dosya VPN**.

## PC partagés

Une seule personne à la fois peut utiliser le tunnel. Si une autre personne ayant ouvert une session sur le même PC est connectée, vous voyez **Someone else signed in to this computer is using dosya VPN right now**. Vous pourrez vous connecter quand elle se déconnectera.

## Désinstaller

Ouvrez **Settings → Apps → Installed apps**, recherchez **dosya VPN** et choisissez **Uninstall** (Désinstaller). La désinstallation arrête et supprime le service, efface les données de l’application sur le PC et retire ce PC de votre liste d’appareils VPN.

## Guides associés

- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Bloquer le trafic en cas de coupure du VPN](/vpn/block-traffic-if-vpn-drops)
- [Dépanner une connexion dosya VPN qui ne démarre pas](/vpn/cannot-connect)
