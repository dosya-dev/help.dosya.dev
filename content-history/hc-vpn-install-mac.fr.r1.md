---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer dosya VPN sur Mac",
  "summary": "Installez dosya VPN sur macOS depuis le Mac App Store ou en téléchargement direct, approuvez les demandes du système et connectez-vous depuis la fenêtre ou la barre des menus.",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/vpn-apple/project.yml, apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift, apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift, apps/vpn-apple/scripts/direct-dmg.sh, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/SignInView.swift et apps/vpn-apple/App/Shared/AppModel.swift. La procédure d’approbation de l’extension système n’a pas été exécutée sur un Mac pour ce guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN sur Mac",
    "VPN macOS",
    "extension système",
    "Network Extensions (extensions réseau)",
    "VPN dans la barre des menus"
  ],
  "sourceRevision": 1,
  "sourceHash": "3671c7020788f3db086acbf13655fdaab1a1ee295980ba4113db6cf73f77ba3a"
}
---
dosya VPN fonctionne sur macOS 13 ou ultérieur, sur les Mac à puce Apple comme sur les Mac Intel. Il existe deux versions. Elles se connectent de la même façon, mais diffèrent par leur installation et leur mode de paiement.

| | Mac App Store | Téléchargement direct |
| --- | --- | --- |
| Où l’obtenir | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/), au format `.dmg` |
| Connexion au compte | Google, Apple, GitHub ou e-mail | Google, GitHub ou e-mail |
| Abonnement dans l’application | Oui | Non, utilisez un forfait dosya payant |
| Approbation supplémentaire | Aucune | Autoriser une extension système, une seule fois |

## Étapes : version Mac App Store

1. Installez **dosya VPN** depuis le Mac App Store et ouvrez l’application.
2. Connectez-vous avec votre compte dosya.
3. Sur **One permission, then you're set**, cliquez sur **Continue**.
4. Quand macOS demande d’autoriser l’ajout de configurations VPN, cliquez sur **Allow** (Autoriser) et saisissez le mot de passe du Mac.
5. Cliquez sur **Connect**.

## Étapes : version en téléchargement direct

1. Téléchargez le fichier `.dmg` depuis la page dosya VPN, ouvrez-le et faites glisser **dosya VPN** dans **Applications**. Le fichier téléchargé est notarisé par Apple.
2. Ouvrez l’application depuis **Applications**. Si vous l’ouvrez depuis un autre emplacement, elle propose **Move to Applications**. macOS n’active un VPN que pour les applications de ce dossier.
3. Connectez-vous à votre compte, cliquez sur **Continue** sur l’écran d’autorisation, puis sur **Connect**.
4. macOS ouvre **System Settings** (Réglages Système) pour que vous autorisiez l’extension dosya VPN :
   - **macOS 15 ou ultérieur :** accédez à **General → Login Items & Extensions → Network Extensions** et activez **dosya VPN**.
   - **macOS 13 ou 14 :** accédez à **Privacy & Security** et cliquez sur **Allow** à côté de dosya VPN.
5. Revenez à l’application. Quand la demande VPN apparaît, cliquez sur **Allow**. Si l’application ne continue pas d’elle-même, cliquez de nouveau sur **Connect**.

L’extension ne s’approuve qu’une fois. Ensuite, cette étape ne revient plus.

## Utiliser la barre des menus

Une icône marche/arrêt reste dans la barre des menus tant que l’application est ouverte, et elle est pleine quand vous êtes connecté. Cliquez dessus pour afficher un petit panneau avec un bouton de connexion, l’état actuel, l’adresse vue par les sites web et la consommation du mois. **Open dosya VPN** rouvre la fenêtre principale et **Quit** ferme l’application.

## Résultat attendu

La fenêtre affiche **You're protected** et **Connected** avec un chronomètre, et le panneau de la barre des menus indique **Connected** suivi du pays.

## Bon à savoir

- Se déconnecter du compte dans la version en téléchargement direct supprime aussi sa configuration VPN : macOS vous demandera donc de l’autoriser à nouveau la prochaine fois.
- Si rien ne se passe après l’approbation de l’extension, redémarrez le Mac et relancez la connexion.
- Pour désinstaller l’application, quittez-la et déplacez-la de **Applications** vers la Corbeille.

## Guides associés

- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Bloquer le trafic en cas de coupure du VPN](/vpn/block-traffic-if-vpn-drops)
- [Dépanner une connexion dosya VPN qui ne démarre pas](/vpn/cannot-connect)
