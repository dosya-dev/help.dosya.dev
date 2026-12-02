---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "en",
  "revision": 1,
  "title": "Set up dosya VPN on Linux",
  "summary": "Install dosya VPN on Linux as a deb, rpm, AppImage, or snap, grant the snap its network permission, sign in, and connect through NetworkManager.",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-linux/Cargo.toml, apps/vpn-linux/build/package.sh, apps/vpn-linux/snap/snapcraft.yaml, apps/vpn-linux/src/tunnel/nm.rs, apps/vpn-linux/src/display.rs, apps/vpn-linux/src/tray.rs, apps/vpn-linux/src/store.rs and apps/vpn-linux/ui/auth.slint. Packages were not installed on a Linux computer for this guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "VPN Linux",
    "NetworkManager WireGuard",
    "snap connect",
    "deb rpm AppImage",
    "Ubuntu VPN"
  ]
}
---
The Linux app is a small native window that asks NetworkManager to run the WireGuard tunnel. You do not need the root password to connect.

## Requirements

- Ubuntu 22.04, Debian 12, Fedora 38, or a later release of a similar distribution.
- An x64 or Arm64 computer.
- **NetworkManager** with WireGuard support. Most desktop distributions use it already. Systems that manage the network another way can use [WireGuard profiles](/vpn/wireguard-profiles) instead.
- A paid dosya plan or a VPN subscription on your account. The Linux app has no purchase screen.

## Steps: install a package

Download the file for your system from the [dosya VPN page](https://dosya.dev/vpn/).

- **Debian, Ubuntu, Mint:** install the `.deb` with your software installer, or run `sudo apt install ./` followed by the file name.
- **Fedora, openSUSE:** install the `.rpm` with your software installer, or run `sudo dnf install ./` followed by the file name.
- **Any distribution:** download the AppImage, make it executable with `chmod +x`, and run it.

## Steps: install the snap

1. Run `sudo snap install dosya-vpn`.
2. Give the snap permission to manage network connections:

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

Step 2 is needed once. Without it, connecting fails with a message that repeats this command.

## Steps: sign in and connect

1. Open **dosya VPN** from your applications menu.
2. Choose **I already have an account**, then **Continue with Google**, **Continue with GitHub**, or **Sign in with email**.
3. Click **Connect**. Use **Change** on the **Location** card to pick another city first.

## Expected result

The window reads **You're protected** and **Connected** with a timer. In your desktop's network menu, a connection named **dosya VPN** is active.

## Good to know

- The tunnel exists only while it is connected. Your key is kept in your own configuration folder (`~/.config/dosya-vpn`), readable only by you, and is never written into the system network settings.
- If your desktop has a system tray, closing the window keeps the VPN running. The tray menu offers **Open dosya VPN**, **Disconnect**, and **Quit dosya VPN**. Without a tray, closing the window quits the app.
- The Linux app has no setting to block traffic if the VPN drops, and it does not connect by itself at login.

## If connecting fails

- **dosya VPN needs NetworkManager with WireGuard support:** NetworkManager is missing, stopped, or older than version 1.20. Install or start it.
- **Your system didn't let dosya VPN add a network connection:** you are probably connected over SSH or another remote session. Connect while signed in at the computer.

## Related guides

- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
- [Choose or change your VPN location](/vpn/choose-location)
- [Use dosya VPN with the WireGuard app or a router](/vpn/wireguard-profiles)
