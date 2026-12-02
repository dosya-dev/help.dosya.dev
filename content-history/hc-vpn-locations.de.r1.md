---
{
  "articleId": "hc-vpn-locations",
  "locale": "de",
  "revision": 1,
  "title": "VPN-Standort wählen oder wechseln",
  "summary": "Wählen Sie einen VPN-Standort in dosya VPN, durchsuchen Sie die 20 Städte, verstehen Sie die Kennzeichnungen Ready und about 1–2 min und wechseln Sie die Stadt bei aktivem VPN.",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/locations.ts, apps/vpn-apple/App/Shared/LocationPickerView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw und apps/vpn-linux/ui/pages.slint. Für diese Anleitung fand kein Gerätetest statt.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "VPN-Standort",
    "Land wechseln",
    "VPN-Städte",
    "Serverliste",
    "Kennzeichnung Ready"
  ],
  "sourceRevision": 1,
  "sourceHash": "f2f41af833e094e14118f89b78515171e9199831e1eea281c1aeec281f2b348b"
}
---
dosya VPN hat 20 VPN-Standorte in 19 Ländern. Die App verbindet sich mit dem zuletzt genutzten. Beim ersten Mal ist das Frankfurt (Deutschland).

## Schritte: VPN-Standort wählen

1. Tippen oder klicken Sie auf dem Startbildschirm auf die Karte **Location**. Auf Mac und Linux hat die Karte die Schaltfläche **Change**.
2. Scrollen Sie durch die Liste oder tippen Sie in das Suchfeld. Sie können nach Land, Stadt oder Ländercode aus zwei Buchstaben suchen.
3. Wählen Sie eine Zeile.

Die Liste schließt sich und die App verbindet sich sofort mit diesem VPN-Standort. Waren Sie bereits anderswo verbunden, trennt die App zuerst den alten VPN-Standort und verbindet sich dann mit dem neuen. Für einige Sekunden dazwischen nutzt Ihr Datenverkehr Ihre normale Internetverbindung, sofern Sie nicht die Einstellung aus [Datenverkehr blockieren, wenn die VPN-Verbindung abbricht](/vpn/block-traffic-if-vpn-drops) eingeschaltet haben.

## Kennzeichnungen lesen

Jede Zeile zeigt eine Flagge, Land und Stadt sowie eine Kennzeichnung:

- **Ready** mit grünem Punkt: Ein Server läuft. Sie sind in Sekunden verbunden.
- **about 1–2 min**: Der VPN-Standort ist inaktiv. Die Auswahl startet einen Server, was etwa so lange dauert.

Ihr letzter VPN-Standort steht oben unter **Recent**. Die übrigen sind nach Region gruppiert.

## Verfügbare VPN-Standorte

| Region | Städte |
| --- | --- |
| Europa | London, Paris, Frankfurt, Amsterdam, Madrid, Stockholm, Warschau |
| Amerika | New Jersey, Los Angeles, Toronto, Mexiko-Stadt, São Paulo, Santiago |
| Asien-Pazifik | Mumbai, Tokio, Seoul, Singapur, Sydney |
| Naher Osten und Afrika | Tel Aviv, Johannesburg |

## Welchen VPN-Standort soll ich wählen?

- **Für hohe Geschwindigkeit** wählen Sie die Stadt, die Ihnen am nächsten liegt. Die App wählt nicht automatisch den schnellsten VPN-Standort.
- **Für einen Dienst in einem bestimmten Land** wählen Sie eine Stadt in diesem Land. Wir können nicht zusagen, dass jeder Streaming- oder Bankdienst VPN-Verbindungen akzeptiert.
- **Für die kürzeste Wartezeit** wählen Sie eine Zeile mit **Ready**.

## Grenzen beim Starten von VPN-Standorten

Das Starten eines inaktiven VPN-Standorts belegt einen neuen Server. Damit das fair bleibt, kann ein Konto pro Stunde nur eine Handvoll neuer Server starten. Wechseln Sie schnell zwischen vielen inaktiven VPN-Standorten, zeigt die App **You've started a lot of locations recently. Please try again in a while.** VPN-Standorte mit **Ready** sind nicht betroffen, mit ihnen können Sie sich weiterhin verbinden.

## Erwartetes Ergebnis

Nach der Auswahl einer Stadt zeigt der Startbildschirm **Connected**, und **Traffic leaves from** nennt die neue Stadt. Auf einer Website zur IP-Abfrage stimmt das Land mit Ihrer Wahl überein.

## Weitere Anleitungen

- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
- [Warum ein VPN-Standort ein bis zwei Minuten zum Starten braucht](/vpn/first-connection-wait)
- [So funktioniert dosya VPN](/vpn/how-it-works)
