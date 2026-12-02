---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer dosya VPN sur Linux",
  "summary": "Installez dosya VPN sous Linux au format deb, rpm, AppImage ou snap, accordez au snap son autorisation réseau, connectez-vous à votre compte et lancez le VPN via NetworkManager.",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-linux/Cargo.toml, apps/vpn-linux/build/package.sh, apps/vpn-linux/snap/snapcraft.yaml, apps/vpn-linux/src/tunnel/nm.rs, apps/vpn-linux/src/display.rs, apps/vpn-linux/src/tray.rs, apps/vpn-linux/src/store.rs et apps/vpn-linux/ui/auth.slint. Les paquets n’ont pas été installés sur un ordinateur Linux pour ce guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "VPN sous Linux",
    "NetworkManager et WireGuard",
    "commande snap connect",
    "paquets deb, rpm et AppImage",
    "VPN Ubuntu"
  ],
  "sourceRevision": 1,
  "sourceHash": "896338d13b86f03e58de47ed313f999be303a209f1c18cd72bc37ecf1316f4d7"
}
---
L’application Linux est une petite fenêtre native qui demande à NetworkManager de gérer le tunnel WireGuard. Vous n’avez pas besoin du mot de passe root pour vous connecter.

## Conditions requises

- Ubuntu 22.04, Debian 12, Fedora 38, ou une version plus récente d’une distribution comparable.
- Un ordinateur x64 ou Arm64.
- **NetworkManager** avec prise en charge de WireGuard. La plupart des distributions de bureau l’utilisent déjà. Sur un système qui gère le réseau autrement, utilisez plutôt les [profils WireGuard](/vpn/wireguard-profiles).
- Un forfait dosya payant ou un abonnement VPN sur votre compte. L’application Linux n’a pas d’écran d’achat.

## Étapes : installer un paquet

Téléchargez le fichier adapté à votre système depuis la [page dosya VPN](https://dosya.dev/vpn/).

- **Debian, Ubuntu, Mint :** installez le fichier `.deb` avec votre gestionnaire de logiciels, ou exécutez `sudo apt install ./` suivi du nom du fichier.
- **Fedora, openSUSE :** installez le fichier `.rpm` avec votre gestionnaire de logiciels, ou exécutez `sudo dnf install ./` suivi du nom du fichier.
- **Toute distribution :** téléchargez l’AppImage, rendez-la exécutable avec `chmod +x`, puis lancez-la.

## Étapes : installer le snap

1. Exécutez `sudo snap install dosya-vpn`.
2. Autorisez le snap à gérer les connexions réseau :

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

L’étape 2 n’est nécessaire qu’une fois. Sans elle, la connexion échoue avec un message qui rappelle cette commande.

## Étapes : se connecter au compte, puis au VPN

1. Ouvrez **dosya VPN** depuis le menu des applications.
2. Choisissez **I already have an account**, puis **Continue with Google**, **Continue with GitHub** ou **Sign in with email**.
3. Cliquez sur **Connect**. Pour choisir d’abord une autre ville, utilisez **Change** sur la carte **Location**.

## Résultat attendu

La fenêtre affiche **You're protected** et **Connected** avec un chronomètre. Dans le menu réseau de votre bureau, une connexion nommée **dosya VPN** est active.

## Bon à savoir

- Le tunnel n’existe que pendant la connexion. Votre clé est conservée dans votre propre dossier de configuration (`~/.config/dosya-vpn`), lisible par vous seul, et n’est jamais écrite dans les paramètres réseau du système.
- Si votre bureau dispose d’une zone de notification, fermer la fenêtre laisse le VPN actif. Le menu de la zone de notification propose **Open dosya VPN**, **Disconnect** et **Quit dosya VPN**. Sans zone de notification, fermer la fenêtre quitte l’application.
- L’application Linux n’a pas de paramètre pour bloquer le trafic en cas de coupure du VPN, et elle ne se connecte pas d’elle-même à l’ouverture de session.

## Si la connexion échoue

- **dosya VPN needs NetworkManager with WireGuard support** : NetworkManager est absent, arrêté ou antérieur à la version 1.20. Installez-le ou démarrez-le.
- **Your system didn't let dosya VPN add a network connection** : vous êtes probablement connecté en SSH ou par une autre session à distance. Lancez la connexion depuis une session ouverte sur l’ordinateur lui-même.

## Guides associés

- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Choisir ou changer la ville de votre VPN](/vpn/choose-location)
- [Utiliser dosya VPN avec l’application WireGuard ou un routeur](/vpn/wireguard-profiles)
