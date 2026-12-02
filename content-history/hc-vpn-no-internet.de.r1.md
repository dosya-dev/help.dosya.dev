---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "de",
  "revision": 1,
  "title": "Kein Internet bei verbundenem dosya VPN",
  "summary": "Finden Sie heraus, warum Websites nicht mehr laden oder langsam wirken, während dosya VPN verbunden ist, und beheben Sie es über VPN-Standort, Netzwerk oder die Blockiereinstellung.",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/api/src/pages/api/vpn/index.ts und apps/vpn-node/README.md. Die Symptome wurden für diese Anleitung nicht auf einem Gerät nachgestellt.",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN kein Internet",
    "VPN langsam",
    "Websites laden nicht mit VPN",
    "Status Reconnecting",
    "E-Mail-Versand mit VPN scheitert"
  ],
  "sourceRevision": 1,
  "sourceHash": "bf4883459eddf8af9b624ce2180e3442c9d8aa1a6005ad0c1179f1ccc2b14805"
}
---
Die App zeigt **Connected**, aber Seiten laden nicht oder alles ist langsam. Arbeiten Sie diese Prüfschritte der Reihe nach ab.

## Schritte: Ursache finden

### 1. Trennen und ohne VPN testen

Drücken Sie auf **Disconnect** und laden Sie eine Website. Lädt sie auch dann nicht, liegt es an Ihrem WLAN oder Ihrer Mobilfunkverbindung, nicht am VPN.

Kommen Sie auch nach dem Trennen nicht online, hält möglicherweise die Blockiereinstellung den Datenverkehr zurück. Schalten Sie unter Android **Block connections without VPN** in den VPN-Einstellungen des Systems aus. Auf iPhone, iPad und Mac schalten Sie **Block traffic if the VPN drops** unter **Settings** in der App aus.

### 2. Erneutes Verbinden abwarten

Zeigt die Statuszeile **Reconnecting**, wurde der Server an Ihrem VPN-Standort ersetzt und die App verbindet Sie mit dem neuen. Das dauert normalerweise weniger als eine Minute. Bei eingeschalteter Blockiereinstellung sind Ihre Apps in dieser Zeit absichtlich offline.

Die App prüft die VPN-Verbindung etwa alle 20 Sekunden. Antwortet der Server einige Minuten lang nicht, versucht sie von selbst mehrere Minuten lang, die VPN-Verbindung wiederherzustellen, bevor sie aufgibt und das VPN ausschaltet.

### 3. Neu verbinden oder VPN-Standort wechseln

1. Trennen Sie das VPN, warten Sie fünf Sekunden und verbinden Sie sich erneut.
2. Hilft das nicht, wählen Sie einen anderen VPN-Standort, am besten einen mit **Ready**.

Fällt ein VPN-Standort wiederholt aus, während andere funktionieren, melden Sie ihn dem Support.

### 4. Nach einem Netzwerkwechsel

Beim Wechsel zwischen WLAN und mobilen Daten oder beim Aufwecken eines Laptops aus dem Ruhezustand kann der Tunnel kurz hängen bleiben. Meist erholt er sich innerhalb einer Minute von selbst. Trennen und neu verbinden geht schneller.

### 5. Eine Website oder App funktioniert nicht, der Rest schon

- **Streaming-, Bank- und Shopping-Websites** lehnen Verbindungen von VPN-Servern manchmal ab. Wählen Sie einen anderen VPN-Standort oder trennen Sie das VPN für diese Website.
- **Der E-Mail-Versand aus einer Mail-App scheitert.** Unsere Server blockieren ausgehende E-Mails über Port 25, um Spam zu verhindern. Stellen Sie Ihre Mail-App auf Port 587 oder 465 um, was die meisten E-Mail-Anbieter unterstützen, oder nutzen Sie Webmail.
- **Drucker, Geräte zum Senden von Medien und andere lokale Geräte** sind eventuell nicht erreichbar, solange alles durch den Tunnel läuft. Trennen Sie dafür das VPN.
- **Ein System Ihres Arbeitgebers oder Ihrer Schule** akzeptiert eventuell nur Verbindungen von Adressen, die es kennt.

### 6. Alles funktioniert, ist aber langsam

Ein VPN ist ein Umweg, etwas langsamer ist also normal. Das hilft dagegen:

- Wählen Sie den nächstgelegenen VPN-Standort. Die Entfernung zählt mehr als alles andere.
- Messen Sie Ihr Tempo zuerst ohne VPN. Das VPN kann nicht schneller sein als Ihre Internetverbindung selbst.
- Versuchen Sie es zu einer anderen Zeit erneut. Jeder VPN-Standort ist ein gemeinsam genutzter Server und kann ausgelastet sein.
- Rücken Sie im WLAN näher an den Router oder testen Sie ein Kabel.

### 7. Auf ein zweites VPN oder einen Filter prüfen

Ein weiteres VPN, eine Sicherheitssoftware Ihres Unternehmens oder eine DNS-Filter-App kann den Tunnel stören. Schalten Sie diese aus und verbinden Sie sich erneut.

## Erwartetes Ergebnis

Websites laden wieder, während die App **Connected** zeigt, und eine Website zur IP-Abfrage zeigt weiterhin die Adresse des dosya-Servers.

## Weiterhin keine Lösung

[Kontaktieren Sie den Support](/troubleshooting/contact-support) und nennen Sie Ihre Plattform, die App-Version, den VPN-Standort, die Art Ihres Netzwerks und was beim Trennen passiert. Das genügt uns, um den betreffenden Server zu prüfen.

## Weitere Anleitungen

- [Fehler beheben, wenn sich dosya VPN nicht verbindet](/vpn/cannot-connect)
- [Datenverkehr blockieren, wenn die VPN-Verbindung abbricht](/vpn/block-traffic-if-vpn-drops)
- [Langsame Uploads oder Downloads prüfen](/troubleshooting/slow-transfer)
