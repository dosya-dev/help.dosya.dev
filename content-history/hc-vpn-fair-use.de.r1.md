---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "de",
  "revision": 1,
  "title": "Ihr monatliches VPN-Datenkontingent",
  "summary": "Prüfen Sie, wie viele Daten Sie mit dosya VPN diesen Monat verbraucht haben, was auf das Fair-Use-Kontingent von 500 GB angerechnet wird und was passiert, wenn Sie es erreichen.",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/constants.ts, apps/api/migrations/0518_vpn.sql, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw und apps/web/src/i18n/messages/en.json. Das Limit wurde für diese Anleitung nicht mit einem Testkonto erreicht.",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "VPN-Datenlimit",
    "Fair-Use-Regelung",
    "500 GB im Monat",
    "VPN-Verbrauch",
    "Anzeige This month"
  ],
  "sourceRevision": 1,
  "sourceHash": "376aa2ba7bd0725e6317de1666575bf726e7fb714d035ab9bc14604a5c2b12a8"
}
---
dosya VPN enthält pro Kalendermonat 500 GB Datenverkehr im Rahmen der Fair-Use-Regelung. Die meisten nutzen nur einen kleinen Teil davon. Das Kontingent sorgt dafür, dass wenige sehr intensiv genutzte VPN-Verbindungen die gemeinsam genutzten Server nicht für alle anderen ausbremsen.

## Schritte: Verbrauch prüfen

- **In einer App:** Der Startbildschirm zeigt eine Karte oder Zeile **This month**, zum Beispiel **12.4 / 500 GB**.
- **Im Web:** Öffnen Sie **VPN** in der Web-App. Die Karte **This month** zeigt den Verbrauch und das Datum, an dem er zurückgesetzt wird.

Der Wert kann einige Minuten hinter Ihrem tatsächlichen Verbrauch liegen, weil die Server ihre Summen in Abständen melden.

## Erwartetes Ergebnis

Sie sehen einen einzigen Wert für das gesamte Konto. Im Web nennt die Karte auch das Datum, an dem der Wert auf null zurückgeht.

## Was zählt

- Beide Richtungen zählen: was Sie über das VPN herunterladen und was Sie hochladen.
- Alle Geräte in Ihrem Konto ergeben zusammen eine Summe.
- Geräte hinter einem Router, der Ihr Profil nutzt, zählen ebenfalls.
- Datenverkehr bei ausgeschaltetem VPN zählt nicht.

Als grober Richtwert: Eine Stunde HD-Video entspricht etwa 3 GB, eine Stunde 4K-Video etwa 7 GB. Surfen, E-Mail und Messaging verbrauchen deutlich weniger.

## Wann der Verbrauch zurückgesetzt wird

Der Verbrauch geht zu Beginn des 1. jedes Monats auf null zurück, gerechnet in UTC. Je nach Zeitzone kann das der Abend des letzten Monatstags oder der Morgen des 1. sein.

Ungenutzte Daten werden nicht in den nächsten Monat übertragen.

## Wenn Sie das Kontingent erreichen

Das VPN funktioniert für den Rest des Monats nicht mehr und die App zeigt:

> „You've used this month's fair-use allowance. The VPN is back on the 1st.“

Ein Gerät, das in diesem Moment verbunden ist, wird innerhalb weniger Minuten getrennt. Ihr Konto, Ihre Dateien, Ihr Tarif und Ihre Geräte sind nicht betroffen, und es wird nichts zusätzlich berechnet. Nach dem Zurücksetzen funktioniert das VPN automatisch wieder.

Für den laufenden Monat lassen sich keine weiteren VPN-Daten kaufen. Brauchen Sie für Ihre Arbeit regelmäßig mehr als das Kontingent, [kontaktieren Sie den Support](/troubleshooting/contact-support) und schildern Sie uns, wofür Sie es nutzen.

## Verbrauch senken

- Trennen Sie das VPN, wenn Sie große Dateien herunterladen, die es nicht brauchen, etwa Spiele-Updates.
- Senken Sie die Videoqualität in Streaming-Apps.
- Prüfen Sie, ob Sicherungs- oder Synchronisierungs-Apps im Hintergrund hochladen, während Sie verbunden sind.
- Entfernen Sie VPN-Geräte, die Sie nicht mehr erkennen. Siehe [VPN-Geräte hinzufügen, prüfen und entfernen](/vpn/manage-devices).

## Was wir nicht zählen

Wir speichern eine Summe pro Konto und Monat. Wir zeichnen nicht auf, an welche Websites oder Dienste die Daten gingen, und schlüsseln sie nicht nach App auf. [Was dosya VPN über Sie erfasst](/vpn/what-we-record) listet alles auf, was wir aufbewahren.

## Weitere Anleitungen

- [Was dosya VPN über Sie erfasst](/vpn/what-we-record)
- [Wer dosya VPN nutzen kann und wie Sie es erhalten](/vpn/plans-and-subscriptions)
- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
