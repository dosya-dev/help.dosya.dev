---
{
  "articleId": "hc-vpn-connect",
  "locale": "de",
  "revision": 1,
  "title": "dosya VPN verbinden und trennen",
  "summary": "Schalten Sie dosya VPN ein und aus, deuten Sie die Zustände Connected, Starting und Reconnecting und prüfen Sie, ob Ihr Datenverkehr durch das VPN läuft.",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-apple/App/Shared/HomeView.swift, apps/vpn-apple/App/Shared/Components.swift, apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw und apps/vpn-linux/src/display.rs. Für diese Anleitung fand kein Gerätetest statt.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN verbinden",
    "VPN trennen",
    "Status You're protected",
    "Status Reconnecting",
    "prüfen, ob das VPN funktioniert"
  ],
  "sourceRevision": 1,
  "sourceHash": "0233890b0f5f6d706e713be16e3b8af1fd543c8d8b82002cc5925b2c36f6e287"
}
---
Der Startbildschirm ist auf jeder Plattform gleich aufgebaut: eine große Schaltfläche und darüber eine Statuszeile. Diese Anleitung erklärt, was jeder Zustand bedeutet.

## Schritte: verbinden

1. Öffnen Sie dosya VPN.
2. Sehen Sie sich die Karte **Location** an. Sie zeigt Land und Stadt, mit denen Sie sich verbinden. Tippen oder klicken Sie darauf, um zu wechseln.
3. Drücken Sie auf **Connect**.

Läuft der VPN-Standort bereits, sind Sie in wenigen Sekunden verbunden. Ist er inaktiv, startet die App zuerst einen Server und zeigt den Fortschritt.

## Was jeder Zustand bedeutet

| Statuszeile | Überschrift | Was passiert |
| --- | --- | --- |
| **Not connected** | **Your connection is open** | Der Datenverkehr läuft wie üblich über Ihren eigenen Internetanbieter. |
| **Starting** | **Starting your server** | An Ihrem VPN-Standort wird ein Server gestartet. Die Schaltfläche zeigt eine Zeitanzeige. Drücken Sie sie erneut, um abzubrechen. |
| **Connected** | **You're protected** | Alles auf dem Gerät läuft durch den Tunnel. Die Zeitanzeige zählt, wie lange Sie verbunden sind. |
| **Reconnecting** | **Moving you to a new server** | Der Server an Ihrem VPN-Standort wurde neu gestartet. Die App bringt Sie zum neuen Server, meist in unter einer Minute. Sie müssen nichts tun. |

## Schritte: trennen

Drücken Sie die große Schaltfläche erneut. Solange Sie verbunden sind, heißt sie **Disconnect**. Unter Windows und Linux geht das auch per Rechtsklick auf das Symbol im Infobereich und **Disconnect**.

Sie können die App schließen, während Sie verbunden sind. Der Tunnel bleibt aktiv, bis Sie das VPN trennen, sich abmelden oder das VPN in den Systemeinstellungen ausschalten.

## Erwartetes Ergebnis

Nach dem Verbinden zeigt die Statuszeile **Connected** mit einer Zeitanzeige und die Überschrift lautet **You're protected**. Nach dem Trennen steht dort wieder **Not connected**.

## Was die Karte zeigt, während Sie verbunden sind

- **Websites see:** die öffentliche Adresse des dosya-Servers. Websites zeichnen sie statt Ihrer eigenen Adresse auf.
- **Traffic leaves from:** Stadt und Land dieses Servers.
- **This month:** die Daten, die Sie von Ihrem monatlichen Datenkontingent verbraucht haben. Siehe [Ihr monatliches VPN-Datenkontingent](/vpn/monthly-data-allowance).

## Prüfen, ob es funktioniert

1. Suchen Sie vor dem Verbinden im Web nach „meine IP“ und notieren Sie die Adresse.
2. Verbinden Sie sich, laden Sie die Seite neu und vergleichen Sie.

Die neue Adresse sollte mit **Websites see** in der App übereinstimmen. Manche Websites zeigen stattdessen eine IPv6-Adresse. Sie weicht von der IPv4-Adresse in der App ab, gehört aber ebenfalls zum dosya-Server.

## Wenn sich das VPN von selbst ausschaltet

- Ihr Gerät wurde auf einem anderen Gerät oder in der Web-App aus dem Konto entfernt.
- Ihr Tarif oder Ihr VPN-Abonnement ist beendet.
- Eine andere VPN-App wurde eingeschaltet oder das VPN wurde in den Systemeinstellungen ausgeschaltet. Die App respektiert das und verbindet sich nicht von selbst neu.
- Die App hat nach etwa einem Dutzend Versuchen über mehrere Minuten keinen funktionierenden Server erreicht.

In jedem dieser Fälle zeigt der Startbildschirm wieder **Not connected**, meist mit einer kurzen Meldung zum Grund.

## Weitere Anleitungen

- [VPN-Standort wählen oder wechseln](/vpn/choose-location)
- [Warum ein VPN-Standort ein bis zwei Minuten zum Starten braucht](/vpn/first-connection-wait)
- [Fehler beheben, wenn sich dosya VPN nicht verbindet](/vpn/cannot-connect)
