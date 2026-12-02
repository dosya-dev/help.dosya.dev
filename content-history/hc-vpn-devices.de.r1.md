---
{
  "articleId": "hc-vpn-devices",
  "locale": "de",
  "revision": 1,
  "title": "VPN-Geräte hinzufügen, prüfen und entfernen",
  "summary": "Prüfen Sie, welche Geräte Ihr dosya VPN nutzen, halten Sie das Gerätelimit von 5 ein, entfernen Sie ungenutzte Smartphones oder Computer und fügen Sie sie später wieder hinzu.",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/api/src/lib/vpn/devices.ts, apps/api/src/pages/api/vpn/devices/index.ts, apps/api/src/lib/vpn/peer-cache.ts, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs, apps/web/src/pages/vpn.tsx und apps/web/src/i18n/messages/en.json. Für diese Anleitung wurde kein Gerät hinzugefügt oder entfernt.",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "VPN-Geräte",
    "Gerätelimit",
    "Gerät entfernen",
    "Smartphone verloren VPN",
    "5 Geräte"
  ],
  "sourceRevision": 1,
  "sourceHash": "347964e490f9d4f7072181009921f66955c14157aaf45c84be9892a4e902200e"
}
---
Jedes Smartphone, Tablet oder jeder Computer, den Sie verbinden, wird zu einem VPN-Gerät in Ihrem Konto. Möglich sind bis zu 5. Ein Gerät wird automatisch hinzugefügt, wenn Sie sich zum ersten Mal aus einer dosya VPN-App verbinden.

## Wo Sie Ihre Geräte sehen

- **In einer App:** Öffnen Sie **Settings** und scrollen Sie zu **Devices**. Die Überschrift zeigt die Anzahl, zum Beispiel **Devices · 2 of 5**.
- **Im Web:** Melden Sie sich bei [app.dosya.dev](https://app.dosya.dev) an, öffnen Sie **VPN** in der Seitenleiste und suchen Sie **Your devices**.

Jede Zeile zeigt den Gerätenamen und wann das Gerät zuletzt verbunden war: **Active now**, eine Zeitangabe wie **3 hours ago** oder **Not connected yet**. Die App kennzeichnet das Gerät, das Sie gerade nutzen, als dieses Gerät.

## Schritte: das gerade genutzte Gerät entfernen

1. Öffnen Sie **Settings** in der dosya VPN-App.
2. Wählen Sie **Remove this device**.
3. Wählen Sie in der Abfrage **Are you sure?** **Remove**.

Das VPN wird getrennt und dieses Gerät zählt beim Gerätelimit nicht mehr mit. Sie bleiben angemeldet. Drücken Sie später auf **Connect**, wird es mit einem neuen Geräteschlüssel wieder hinzugefügt.

## Schritte: ein Gerät entfernen, das Sie nicht mehr haben

Das eignet sich für ein verlorenes Smartphone oder einen alten Computer.

1. Melden Sie sich in der Web-App an und öffnen Sie **VPN**.
2. Wählen Sie unter **Your devices** neben dem Gerät **Remove**.
3. Bestätigen Sie in der Abfrage **Are you sure?**

Innerhalb von 2 Minuten kann sich das Gerät nicht mehr verbinden, auch wenn es gerade verbunden ist. Wurde es mit WireGuard-Profilen eingerichtet, funktionieren diese Profile endgültig nicht mehr.

Wurde das Gerät verloren oder gestohlen, beenden Sie auch dessen Anmeldung. Folgen Sie der Anleitung [Aktive Sitzungen prüfen](/account/sessions), um es von Ihrem dosya-Konto abzumelden.

## Erwartetes Ergebnis

Das entfernte Gerät verschwindet aus der Liste und die Zahl in der Überschrift **Devices** sinkt um eins.

## Wenn Sie das Limit erreichen

Das Hinzufügen eines sechsten Geräts scheitert mit **You can have up to 5 devices. Remove one to add another.** Entfernen Sie ein ungenutztes und verbinden Sie sich dann erneut auf dem neuen Gerät.

Das Limit zählt die Geräte im Konto, nicht die genutzten VPN-Verbindungen. Fünf Smartphones und Computer können eingerichtet sein, und alle fünf können gleichzeitig verbunden sein.

## Deinstallieren, Abmelden und Löschen der App

- Das Deinstallieren von dosya VPN unter Windows entfernt diesen PC aus Ihrer Liste.
- Das Abmelden entfernt das Gerät nicht. Es bleibt in der Liste, bis Sie es entfernen.
- Auch das Löschen der App auf einem Smartphone entfernt das Gerät nicht. Entfernen Sie es danach im Web.

## Wenn das Hinzufügen eines Geräts abgelehnt wird

**You've added a lot of devices recently. Please try again later.** erscheint, wenn innerhalb eines Monats sehr oft Geräte hinzugefügt und entfernt wurden. Das verhindert, dass Konten mit vielen Personen geteilt werden. Warten Sie einige Tage oder [kontaktieren Sie den Support](/troubleshooting/contact-support), wenn Sie einen triftigen Grund haben, etwa den Austausch mehrerer Geräte auf einmal.

## Weitere Anleitungen

- [dosya VPN mit der WireGuard-App oder einem Router nutzen](/vpn/wireguard-profiles)
- [Aktive Sitzungen prüfen](/account/sessions)
- [Ihr monatliches VPN-Datenkontingent](/vpn/monthly-data-allowance)
