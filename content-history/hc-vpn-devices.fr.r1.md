---
{
  "articleId": "hc-vpn-devices",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter, consulter et retirer des appareils VPN",
  "summary": "Vérifiez quels appareils utilisent dosya VPN, restez dans la limite de 5 appareils, retirez un téléphone ou un ordinateur dont vous ne vous servez plus et rajoutez-le plus tard.",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/src/lib/vpn/devices.ts, apps/api/src/pages/api/vpn/devices/index.ts, apps/api/src/lib/vpn/peer-cache.ts, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs, apps/web/src/pages/vpn.tsx et apps/web/src/i18n/messages/en.json. Aucun appareil n’a été ajouté ni retiré pour ce guide.",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "appareils VPN",
    "limite d’appareils",
    "retirer un appareil",
    "téléphone perdu VPN",
    "5 appareils"
  ],
  "sourceRevision": 1,
  "sourceHash": "347964e490f9d4f7072181009921f66955c14157aaf45c84be9892a4e902200e"
}
---
Chaque téléphone, tablette ou ordinateur que vous connectez devient un appareil VPN de votre compte. Vous pouvez en avoir jusqu’à 5. Un appareil est ajouté automatiquement à la première connexion depuis une application dosya VPN.

## Où voir vos appareils

- **Dans une application :** ouvrez **Settings** et faites défiler jusqu’à **Devices**. Le titre indique leur nombre, par exemple **Devices · 2 of 5**.
- **Sur le web :** connectez-vous sur [app.dosya.dev](https://app.dosya.dev), ouvrez **VPN** dans la barre latérale et repérez **Your devices**.

Chaque ligne indique le nom de l’appareil et sa dernière connexion : **Active now**, une durée comme **3 hours ago** ou **Not connected yet**. Dans l’application, l’appareil que vous avez en main est signalé comme tel.

## Étapes : retirer l’appareil que vous utilisez

1. Ouvrez **Settings** dans l’application dosya VPN.
2. Sélectionnez **Remove this device**.
3. Dans la fenêtre **Are you sure?**, sélectionnez **Remove**.

Le VPN se déconnecte et cet appareil n’est plus compté dans votre limite. Vous restez connecté à votre compte ; appuyez plus tard sur **Connect** pour l’ajouter de nouveau, avec une nouvelle clé.

## Étapes : retirer un appareil que vous n’avez plus

Utilisez cette méthode pour un téléphone perdu ou un ancien ordinateur.

1. Connectez-vous à l’application web et ouvrez **VPN**.
2. Sous **Your devices**, sélectionnez **Remove** à côté de l’appareil.
3. Confirmez dans la fenêtre **Are you sure?**.

L’appareil perd l’accès au VPN dans les 2 minutes, même s’il est connecté à ce moment-là. S’il avait été configuré avec des profils WireGuard, ces profils cessent définitivement de fonctionner.

Si l’appareil a été perdu ou volé, mettez aussi fin à sa session. Suivez le [guide des sessions](/account/sessions) pour déconnecter cet appareil de votre compte dosya.

## Résultat attendu

L’appareil retiré disparaît de la liste, et le nombre affiché dans le titre **Devices** diminue d’une unité.

## Quand vous atteignez la limite

L’ajout d’un sixième appareil est refusé avec le message **You can have up to 5 devices. Remove one to add another.** Retirez-en un que vous n’utilisez plus, puis relancez la connexion sur le nouvel appareil.

La limite porte sur les appareils du compte, pas sur les connexions en cours. Cinq téléphones et ordinateurs peuvent être configurés, et tous les cinq peuvent être connectés en même temps.

## Désinstallation, déconnexion du compte et suppression de l’application

- Désinstaller dosya VPN sous Windows retire ce PC de votre liste.
- Se déconnecter du compte ne retire pas l’appareil. Il reste dans la liste jusqu’à ce que vous le retiriez.
- Supprimer l’application d’un téléphone ne retire pas non plus l’appareil. Retirez-le ensuite sur le web.

## Si l’ajout d’un appareil est refusé

**You've added a lot of devices recently. Please try again later.** apparaît quand des appareils ont été ajoutés et retirés de nombreuses fois en un mois. Cela évite qu’un compte soit partagé à grande échelle. Attendez quelques jours, ou [contactez l’assistance](/troubleshooting/contact-support) si vous avez un besoin réel, par exemple le remplacement de plusieurs appareils à la fois.

## Guides associés

- [Utiliser dosya VPN avec l’application WireGuard ou un routeur](/vpn/wireguard-profiles)
- [Examiner les sessions actives](/account/sessions)
- [Votre quota mensuel de données VPN](/vpn/monthly-data-allowance)
