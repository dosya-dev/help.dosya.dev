---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "en",
  "revision": 1,
  "title": "Set up dosya VPN on a Mac",
  "summary": "Install dosya VPN on macOS from the Mac App Store or as a direct download, approve the system prompts, and connect from the window or menu bar.",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-apple/project.yml, apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift, apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift, apps/vpn-apple/scripts/direct-dmg.sh, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/SignInView.swift and apps/vpn-apple/App/Shared/AppModel.swift. The system extension approval flow was not run on a Mac for this guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN Mac",
    "macOS VPN",
    "system extension",
    "Network Extensions",
    "menu bar VPN"
  ]
}
---
dosya VPN runs on macOS 13 or later, on Apple silicon and Intel Macs. There are two versions. Both connect the same way; they differ in how you install them and how you pay.

| | Mac App Store | Direct download |
| --- | --- | --- |
| Where to get it | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/), as a `.dmg` |
| Sign-in | Google, Apple, GitHub, or email | Google, GitHub, or email |
| Subscribe in the app | Yes | No, use a paid dosya plan |
| Extra approval | None | Allow a system extension once |

## Steps: Mac App Store version

1. Install **dosya VPN** from the Mac App Store and open it.
2. Sign in with your dosya account.
3. On **One permission, then you're set**, click **Continue**.
4. When macOS asks to add VPN configurations, click **Allow** and enter your Mac password.
5. Click **Connect**.

## Steps: direct download version

1. Download the `.dmg` from the dosya VPN page, open it, and drag **dosya VPN** into **Applications**. The download is notarized by Apple.
2. Open the app from **Applications**. If you open it from somewhere else, it offers **Move to Applications**. macOS only turns on a VPN for apps in that folder.
3. Sign in, then click **Continue** on the permission screen and click **Connect**.
4. macOS opens **System Settings** so you can allow the dosya VPN extension:
   - **macOS 15 or later:** go to **General → Login Items & Extensions → Network Extensions** and turn on **dosya VPN**.
   - **macOS 13 or 14:** go to **Privacy & Security** and click **Allow** next to dosya VPN.
5. Return to the app. When the VPN prompt appears, click **Allow**. If the app does not continue by itself, click **Connect** again.

You approve the extension once. Later connections skip that step.

## Use the menu bar

A power icon sits in the menu bar while the app is running, and it is filled in when you are connected. Click it for a small panel with a connect button, the current state, the address websites see, and this month's usage. **Open dosya VPN** brings back the main window and **Quit** closes the app.

## Expected result

The window shows **You're protected** and **Connected** with a timer, and the menu bar panel reads **Connected** followed by the country.

## Good to know

- Signing out of the direct download version also deletes its VPN configuration, so macOS asks you to allow it again next time.
- If nothing happens after you approve the extension, restart the Mac and connect again.
- To uninstall, quit the app and move it from **Applications** to the Trash.

## Related guides

- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
- [Block traffic if the VPN drops](/vpn/block-traffic-if-vpn-drops)
- [Fix a dosya VPN connection that will not start](/vpn/cannot-connect)
