---
{
  "articleId": "hc-vpn-kill-switch",
  "locale": "de",
  "revision": 1,
  "title": "Datenverkehr blockieren, wenn die VPN-Verbindung abbricht",
  "summary": "Verhindern Sie, dass Ihre Apps das offene Internet nutzen, während dosya VPN sich neu verbindet: mit dem Kill-Switch auf iPhone, iPad, Mac und unter Windows oder mit Always-on VPN unter Android.",
  "category": "vpn",
  "articleSlug": "block-traffic-if-vpn-drops",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/TunnelController.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/DpapiVault.cs und apps/vpn-linux/ui/pages.slint. Die Einstellung wurde für diese Anleitung nicht auf einem Gerät erprobt.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-no-internet",
    "hc-vpn-install-android"
  ],
  "keywords": [
    "Kill-Switch",
    "Durchgehend aktives VPN",
    "Verbindungen ohne VPN blockieren",
    "VPN bricht ab",
    "Leak-Schutz"
  ],
  "sourceRevision": 1,
  "sourceHash": "597cf83f762235c60f32dcd42498226457cb1ae3575427c9d26f38fa55c19a4c"
}
---
Bricht die VPN-Verbindung kurz ab, etwa während ein Server neu startet, weichen Ihre Apps normalerweise auf Ihre gewöhnliche Internetverbindung aus. Die Einstellung **Block traffic if the VPN drops** verhindert das: Nichts verlässt das Gerät, bis das VPN wieder steht. Das wird oft Kill-Switch genannt. Standardmäßig ist die Einstellung aus.

## Schritte: iPhone, iPad und Mac

1. Öffnen Sie dosya VPN und dort **Settings**.
2. Schalten Sie unter **Connection** die Einstellung **Block traffic if the VPN drops** ein.
3. Trennen Sie das VPN und verbinden Sie sich erneut. Die Einstellung gilt ab dem nächsten Verbinden.

Während sich das VPN neu verbindet, erreichen Ihre Apps das Internet nicht. Sie machen weiter, sobald das VPN wieder steht.

## Schritte: Windows

1. Öffnen Sie dosya VPN und dort **Settings**.
2. Schalten Sie unter **Connection** die Einstellung **Block traffic if the VPN drops** ein.

Solange das VPN eingeschaltet ist, verlässt nichts den PC außer über dosya VPN, auch nicht, während ein Server neu startet. Das Ausschalten des VPN hebt die Blockierung auf. So hängen Sie nach dem Trennen nie offline fest.

## Schritte: Android

Android bietet diesen Schutz selbst. Die Zeile in der App öffnet daher die Systemeinstellungen, statt als Schalter zu dienen.

1. Öffnen Sie in dosya VPN **Settings** und tippen Sie auf **Block traffic if the VPN drops**. Die VPN-Einstellungen von Android öffnen sich.
2. Tippen Sie auf das Zahnradsymbol neben **dosya VPN**.
3. Schalten Sie **Always-on VPN** ein und dann **Block connections without VPN**.

Sind beide eingeschaltet, startet Android das VPN nach einem Neustart und blockiert jeglichen Datenverkehr, wenn das VPN nicht verbunden ist. Die genauen Namen dieser Schalter weichen je nach Hersteller leicht ab.

Beachten Sie: Das blockiert den Datenverkehr auch, wenn Sie das VPN absichtlich trennen. Um das Internet ohne VPN zu nutzen, schalten Sie **Block connections without VPN** wieder aus.

## Unter Linux

Die Linux-App hat diese Einstellung nicht. Wenn Sie sie unter Linux brauchen, ist eine Firewall-Regel üblich, die nur Datenverkehr über die VPN-Schnittstelle zulässt. Das liegt außerhalb dessen, was die App verwaltet.

## Erwartetes Ergebnis

Ist die Einstellung eingeschaltet und bricht das VPN ab, hält eine Seite, die gerade lädt, einfach an. Sie lädt weiter, sobald die Statuszeile wieder **Connected** zeigt, und wird dazwischen nie über Ihre gewöhnliche Internetverbindung geladen.

## Was die Einstellung nicht abdeckt

- **Wechsel des VPN-Standorts.** Die App trennt die VPN-Verbindung zur alten Stadt, bevor sie sich mit der neuen verbindet. Auf iPhone, iPad und Mac gilt die Blockierung nur, solange eine VPN-Verbindung aktiv ist oder neu aufgebaut wird. Es kann also eine kurze Lücke geben.
- **Vor dem ersten Verbinden.** Außer bei Always-on VPN von Android ist der Datenverkehr offen, bis Sie **Connect** drücken.
- **Lokale Geräte.** Bei eingeschalteter Blockierung sind manche Geräte in Ihrem eigenen Netzwerk, etwa Drucker oder Geräte, an die Sie Medien senden, eventuell nicht erreichbar, während Sie verbunden sind.

## Wenn das Internet nicht mehr funktioniert

Ist diese Einstellung eingeschaltet und kann sich das VPN nicht neu verbinden, bleiben Sie gewollt offline. Öffnen Sie auf iPhone, iPad, Mac und unter Windows die App und drücken Sie auf **Disconnect** oder schalten Sie die Einstellung aus. Unter Android hebt das Trennen die Blockierung nicht auf: Schalten Sie dort in den VPN-Einstellungen des Systems **Block connections without VPN** aus. [Kein Internet bei verbundenem dosya VPN](/vpn/no-internet-while-connected) nennt weitere Prüfschritte.

## Weitere Anleitungen

- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
- [Kein Internet bei verbundenem dosya VPN](/vpn/no-internet-while-connected)
- [dosya VPN auf Android einrichten](/vpn/install-android)
