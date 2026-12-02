---
{
  "articleId": "hc-vpn-wireguard-profiles",
  "locale": "de",
  "revision": 1,
  "title": "dosya VPN mit der WireGuard-App oder einem Router nutzen",
  "summary": "Erstellen Sie im Web WireGuard-Profile für dosya VPN, scannen Sie den QR-Code oder laden Sie die Dateien herunter, starten Sie einen VPN-Standort und schalten Sie den Tunnel ein.",
  "category": "vpn",
  "articleSlug": "wireguard-profiles",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/web/src/pages/vpn.tsx, apps/web/src/components/vpn/vpn-profiles.tsx, apps/web/src/components/vpn/vpn-dialogs.tsx, apps/web/src/lib/vpn-config.ts, apps/web/src/lib/vpn-guide.ts, apps/web/src/i18n/messages/en.json und apps/api/src/pages/api/vpn/index.ts. Für diese Anleitung wurde kein Profil in einen WireGuard-Client oder Router importiert.",
  "related": [
    "hc-vpn-devices",
    "hc-vpn-server-start",
    "hc-vpn-install-linux"
  ],
  "keywords": [
    "WireGuard-Profil",
    "conf-Datei",
    "QR-Code",
    "VPN auf dem Router",
    "WireGuard-App"
  ],
  "sourceRevision": 1,
  "sourceHash": "3d9518b5e1d6c70f0af84a8c99d8b56d2bddccdd343e1839978d86302774c6c6"
}
---
Sie müssen unsere Apps nicht verwenden. Jeder WireGuard-Client kann sich mit einem Profil aus der Web-App mit dosya VPN verbinden. Das eignet sich für Router, für Geräte, für die wir keine App haben, und für alle, die WireGuard bereits nutzen.

Der Unterschied zu unseren Apps: Ein WireGuard-Client kann keinen Server selbst starten. Sie starten den VPN-Standort zuerst im Web und schalten dann den Tunnel ein.

## Schritte: Gerät und Profile erstellen

1. Melden Sie sich bei [app.dosya.dev](https://app.dosya.dev) an und öffnen Sie **VPN** in der Seitenleiste.
2. Wählen Sie **Add a device**.
3. Geben Sie unter **Device name** einen Namen ein, den Sie wiedererkennen, wählen Sie die Geräteart und dann **Create**.
4. Bringen Sie die Profile auf das Gerät:
   - **Smartphone oder Tablet:** Öffnen Sie die WireGuard-App, tippen Sie auf **+**, wählen Sie **Scan from QR code** und scannen Sie den Code auf dem Bildschirm. Mit **Profile for** stellen Sie den Code auf einen anderen VPN-Standort um.
   - **Computer oder Router:** Wählen Sie **Download all 20 locations**. Sie erhalten `dosya-vpn-profiles.zip` mit einer `.conf`-Datei pro VPN-Standort, mit Namen wie `dosya-de.conf`.
5. Wählen Sie **I've scanned it**, wenn Sie fertig sind.

Bewahren Sie die heruntergeladene Zip-Datei sicher auf. Der Geräteschlüssel entsteht in Ihrem Browser und wird nie an uns gesendet. Wir können diese Profile daher nicht erneut anzeigen.

## Schritte: verbinden

1. Suchen Sie auf der Seite **VPN** den VPN-Standort in der Liste **Locations** und wählen Sie **Start**. Die Kennzeichnung wechselt zu **Starting** mit einer Zeitanzeige und dann zu **Ready**. Ein VPN-Standort, der bereits **Ready** ist, zeigt **Connect** und braucht keine Wartezeit.
2. Meldet die Seite **Ready: turn the tunnel on in the WireGuard app**, aktivieren Sie in Ihrem WireGuard-Client das Profil für genau diesen VPN-Standort.
3. Beobachten Sie die Seite. Sie wechselt zu **Connected** mit Ihrem Gerätenamen, sobald der Server Ihr Gerät sieht.

Zeigt die Seite **Not connecting?**, schalten Sie den Tunnel aus, warten Sie einige Sekunden und schalten Sie ihn wieder ein.

## Erwartetes Ergebnis

Die Seite **VPN** zeigt **Connected** mit Ihrem Gerätenamen. Ihr WireGuard-Client zeigt einen aktuellen Handshake und Datenfluss in beide Richtungen.

## Weitere VPN-Standorte zu einem vorhandenen Gerät hinzufügen

1. Wählen Sie unter **Your devices** neben dem Gerät **Get profiles**.
2. Wählen Sie eine der vorhandenen `.conf`-Dateien dieses Geräts. Die Datei wird in Ihrem Browser gelesen und nicht hochgeladen.
3. Laden Sie die Profile für die anderen VPN-Standorte herunter oder scannen Sie sie.

Eine Datei von einem anderen Gerät wird mit **This file belongs to a different device.** abgelehnt.

## Router und Dauerbetrieb

Importieren Sie die `.conf`-Datei eines VPN-Standorts in die WireGuard-Einstellungen Ihres Routers. Planen Sie zwei Dinge ein:

- Ein Server bleibt an, solange ein Gerät mit ihm verbunden ist. Ein Router, der den Tunnel aufrechterhält, hält also seinen VPN-Standort am Laufen.
- Verliert der Router den Tunnel so lange, dass der VPN-Standort abgeschaltet wird, starten Sie den VPN-Standort auf der Seite **VPN** erneut, bevor der Router sich wieder verbinden kann.

Alle Geräte hinter dem Router teilen sich einen Ihrer 5 Geräteplätze und dasselbe monatliche Datenkontingent.

## Profildetails

Profile leiten den gesamten IPv4- und IPv6-Datenverkehr durch den Tunnel, nutzen den UDP-Port 51820 und setzen die DNS-Server auf 9.9.9.9 und 149.112.112.112. Wenn Sie **AllowedIPs** bearbeiten, um nur einen Teil des Datenverkehrs umzuleiten, nutzt der Rest Ihre normale Internetverbindung.

## Weitere Anleitungen

- [VPN-Geräte hinzufügen, prüfen und entfernen](/vpn/manage-devices)
- [Warum ein VPN-Standort ein bis zwei Minuten zum Starten braucht](/vpn/first-connection-wait)
- [dosya VPN unter Linux einrichten](/vpn/install-linux)
