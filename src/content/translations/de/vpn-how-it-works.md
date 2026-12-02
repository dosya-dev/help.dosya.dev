---
{
  "articleId": "hc-vpn-overview",
  "locale": "de",
  "revision": 1,
  "title": "So funktioniert dosya VPN",
  "summary": "Erfahren Sie, was dosya VPN leistet, auf welchen Geräten es läuft, wie VPN-Standorte bei Bedarf starten und was das VPN schützen kann und was nicht.",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/locations.ts, apps/api/migrations/0518_vpn.sql, apps/api/src/pages/api/vpn/index.ts, apps/vpn-android/app/src/main/res/values/strings.xml und apps/vpn-apple/App/Shared/OnboardingView.swift. Für diese Anleitung fand kein Gerätetest statt.",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "dosya VPN",
    "WireGuard",
    "VPN-Standorte",
    "was macht ein VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec8fb970bdf01758bb519d2cfed6ad508ffdeac670b0f88cd7bf92886e518506"
}
---
dosya VPN leitet alles, was Ihr Gerät online tut, durch einen verschlüsselten Tunnel zu einem dosya-Server in der Stadt Ihrer Wahl. Websites sehen dann die Adresse dieses Servers statt Ihrer Adresse zu Hause oder im Mobilfunknetz, und Ihr Internetanbieter sieht nur verschlüsselten Datenverkehr zu dosya.

## Das ist enthalten

- **Apps für sechs Plattformen.** iPhone, iPad, Mac, Android, Windows und Linux. Alternativ nutzen Sie die offizielle WireGuard-App oder einen Router mit Profilen aus der Web-App.
- **20 VPN-Standorte in 19 Ländern.** Europa, Amerika, Asien-Pazifik, Naher Osten und Afrika. In den USA gibt es zwei: New Jersey und Los Angeles.
- **Bis zu 5 Geräte** pro Konto.
- **500 GB Datenverkehr im Monat** im Rahmen der Fair-Use-Regelung.
- **WireGuard**, ein modernes, offenes VPN-Protokoll. Der gesamte Datenverkehr des Geräts läuft durch den Tunnel, über IPv4 und IPv6.

Das VPN ist Bestandteil jedes bezahlten dosya-Tarifs. In den Smartphone-Apps und in der Mac-App können Sie es auch einzeln kaufen. Siehe [Wer dosya VPN nutzen kann](/vpn/plans-and-subscriptions).

## Server starten erst bei Bedarf

Die meisten VPN-Dienste lassen alle Server rund um die Uhr laufen. Wir starten den Server an einem VPN-Standort erst, wenn die erste Person ihn anfordert, und schalten ihn wieder ab, nachdem er eine Weile ungenutzt war. Deshalb zeigt die App bei jedem VPN-Standort eine von zwei Kennzeichnungen:

- **Ready** bedeutet, dass dort bereits ein Server läuft. Das Verbinden dauert wenige Sekunden.
- **about 1–2 min** bedeutet, dass der VPN-Standort gerade inaktiv ist. Die App startet einen Server für Sie und verbindet Sie, sobald er läuft.

Alle, die mit demselben VPN-Standort verbunden sind, teilen sich diesen Server. [Warum ein VPN-Standort ein bis zwei Minuten zum Starten braucht](/vpn/first-connection-wait) erklärt die Wartezeit genauer.

## Was Ihr Geräteschlüssel ist und wo er liegt

Jedes Gerät erzeugt beim ersten Verbinden einen eigenen WireGuard-Schlüssel. Der private Teil bleibt auf diesem Gerät. Wir erhalten nur den öffentlichen Teil, an dem der Server das Gerät erkennt. Niemand bei dosya kann Ihren Geräteschlüssel rekonstruieren oder sich in Ihrem Namen verbinden.

## Was ein VPN nicht leistet

- Es macht Sie nicht anonym. Websites können Sie weiterhin über Konten, bei denen Sie sich anmelden, über Cookies und über Browser-Fingerabdrücke wiedererkennen.
- Es ändert nichts an der Verschlüsselung Ihrer dosya-Dateien. Dateien sind mit und ohne VPN bereits bei der Übertragung verschlüsselt.
- Es blockiert weder Werbung noch Tracker oder Schadsoftware.
- Es ist nicht für den Massenversand von E-Mails gedacht. Ausgehende E-Mails über Port 25 sind auf unseren Servern blockiert.

## Schritte: loslegen

1. Prüfen Sie, ob Ihr Konto das VPN enthält. [Wer dosya VPN nutzen kann](/vpn/plans-and-subscriptions) nennt die Möglichkeiten.
2. Öffnen Sie die Installationsanleitung für Ihr Gerät: [iPhone und iPad](/vpn/install-iphone-ipad), [Mac](/vpn/install-mac), [Android](/vpn/install-android), [Windows](/vpn/install-windows) oder [Linux](/vpn/install-linux).
3. Melden Sie sich an, wählen Sie einen VPN-Standort und drücken Sie auf **Connect**.

## Erwartetes Ergebnis

Sobald die App **You're protected** anzeigt, erreicht jede App auf dem Gerät das Internet über den gewählten VPN-Standort. Was wir aufzeichnen, während Sie verbunden sind, lesen Sie unter [Was dosya VPN über Sie erfasst](/vpn/what-we-record).

## Weitere Anleitungen

- [Wer dosya VPN nutzen kann und wie Sie es erhalten](/vpn/plans-and-subscriptions)
- [Warum ein VPN-Standort ein bis zwei Minuten zum Starten braucht](/vpn/first-connection-wait)
- [Was dosya VPN über Sie erfasst](/vpn/what-we-record)
