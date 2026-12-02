---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "de",
  "revision": 1,
  "title": "dosya VPN unter Linux einrichten",
  "summary": "Installieren Sie dosya VPN unter Linux als deb, rpm, AppImage oder snap, erteilen Sie dem snap die Netzwerkberechtigung, melden Sie sich an und verbinden Sie sich über NetworkManager.",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-linux/Cargo.toml, apps/vpn-linux/build/package.sh, apps/vpn-linux/snap/snapcraft.yaml, apps/vpn-linux/src/tunnel/nm.rs, apps/vpn-linux/src/display.rs, apps/vpn-linux/src/tray.rs, apps/vpn-linux/src/store.rs und apps/vpn-linux/ui/auth.slint. Für diese Anleitung wurden keine Pakete auf einem Linux-Computer installiert.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "VPN für Linux",
    "NetworkManager mit WireGuard",
    "snap connect ausführen",
    "deb, rpm, AppImage",
    "VPN unter Ubuntu"
  ],
  "sourceRevision": 1,
  "sourceHash": "896338d13b86f03e58de47ed313f999be303a209f1c18cd72bc37ecf1316f4d7"
}
---
Die Linux-App ist ein kleines natives Fenster, das NetworkManager den WireGuard-Tunnel betreiben lässt. Zum Verbinden brauchen Sie kein Root-Passwort.

## Voraussetzungen

- Ubuntu 22.04, Debian 12, Fedora 38 oder eine neuere Version einer ähnlichen Distribution.
- Ein x64- oder Arm64-Computer.
- **NetworkManager** mit WireGuard-Unterstützung. Die meisten Desktop-Distributionen nutzen ihn bereits. Systeme, die das Netzwerk anders verwalten, können stattdessen [WireGuard-Profile](/vpn/wireguard-profiles) verwenden.
- Ein bezahlter dosya-Tarif oder ein VPN-Abonnement in Ihrem Konto. Die Linux-App hat keinen Kaufbildschirm.

## Schritte: deb, rpm oder AppImage installieren

Laden Sie die Datei für Ihr System von der [Seite von dosya VPN](https://dosya.dev/vpn/) herunter.

- **Debian, Ubuntu, Mint:** Installieren Sie die `.deb`-Datei mit Ihrer Softwareverwaltung oder führen Sie `sudo apt install ./` gefolgt vom Dateinamen aus.
- **Fedora, openSUSE:** Installieren Sie die `.rpm`-Datei mit Ihrer Softwareverwaltung oder führen Sie `sudo dnf install ./` gefolgt vom Dateinamen aus.
- **Jede Distribution:** Laden Sie das AppImage herunter, machen Sie es mit `chmod +x` ausführbar und starten Sie es.

## Schritte: snap installieren

1. Führen Sie `sudo snap install dosya-vpn` aus.
2. Geben Sie dem snap die Berechtigung, Netzwerkverbindungen zu verwalten:

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

Schritt 2 ist nur einmal nötig. Ohne ihn scheitert das Verbinden mit einer Meldung, die diesen Befehl wiederholt.

## Schritte: anmelden und verbinden

1. Öffnen Sie **dosya VPN** über Ihr Anwendungsmenü.
2. Wählen Sie **I already have an account** und dann **Continue with Google**, **Continue with GitHub** oder **Sign in with email**.
3. Klicken Sie auf **Connect**. Mit **Change** auf der Karte **Location** wählen Sie vorher eine andere Stadt.

## Erwartetes Ergebnis

Das Fenster zeigt **You're protected** und **Connected** mit einer Zeitanzeige. Im Netzwerkmenü Ihres Desktops ist die Netzwerkverbindung **dosya VPN** aktiv.

## Gut zu wissen

- Der Tunnel existiert nur, solange Sie verbunden sind. Ihr Geräteschlüssel liegt in Ihrem eigenen Konfigurationsordner (`~/.config/dosya-vpn`), ist nur für Sie lesbar und wird nie in die Netzwerkeinstellungen des Systems geschrieben.
- Hat Ihr Desktop einen Infobereich, läuft das VPN nach dem Schließen des Fensters weiter. Das Menü im Infobereich bietet **Open dosya VPN**, **Disconnect** und **Quit dosya VPN**. Ohne Infobereich beendet das Schließen des Fensters die App.
- Die Linux-App hat keine Einstellung, die den Datenverkehr blockiert, wenn die VPN-Verbindung abbricht, und sie verbindet sich beim Anmelden am Computer nicht von selbst.

## Wenn das Verbinden scheitert

- **dosya VPN needs NetworkManager with WireGuard support:** NetworkManager fehlt, ist gestoppt oder älter als Version 1.20. Installieren oder starten Sie ihn.
- **Your system didn't let dosya VPN add a network connection:** Vermutlich sind Sie über SSH oder eine andere Remote-Sitzung verbunden. Verbinden Sie sich, während Sie direkt am Computer angemeldet sind.

## Weitere Anleitungen

- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
- [VPN-Standort wählen oder wechseln](/vpn/choose-location)
- [dosya VPN mit der WireGuard-App oder einem Router nutzen](/vpn/wireguard-profiles)
