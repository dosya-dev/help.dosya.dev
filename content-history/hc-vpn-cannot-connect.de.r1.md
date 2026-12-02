---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "de",
  "revision": 1,
  "title": "Fehler beheben, wenn sich dosya VPN nicht verbindet",
  "summary": "Arbeiten Sie die Prüfschritte ab, wenn dosya VPN bei Starting stehen bleibt oder einen Fehler zeigt: Ihr Tarif, der VPN-Standort, Systemberechtigungen und Ihr eigenes Netzwerk.",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Client/Display.cs, apps/vpn-linux/src/display.rs, apps/api/src/lib/vpn/entitlement.ts und apps/api/src/pages/api/vpn/devices/index.ts. Fehlerzustände wurden aus dem Quellcode gelesen und nicht auf einem Gerät nachgestellt.",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "VPN verbindet nicht",
    "VPN-Fehler",
    "bleibt bei Starting hängen",
    "VPN lässt sich nicht einschalten",
    "VPN nicht verfügbar"
  ],
  "sourceRevision": 1,
  "sourceHash": "4309a384e35ca00921c12be39d914bae8979876b6aca966a05e1c248b3aaede8"
}
---
Beginnen Sie mit der Meldung, die die App zeigt. Jede weist auf eine andere Ursache hin.

## Die App meldet, dass das VPN nicht zu Ihrem Tarif gehört

| Meldung | Was zu tun ist |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | Das Konto nutzt den kostenlosen Tarif. Wechseln Sie in einen bezahlten Tarif oder schließen Sie in der iPhone-, iPad-, Mac- oder Android-App ein Abonnement ab. Siehe [Wer dosya VPN nutzen kann](/vpn/plans-and-subscriptions). |
| **Your last payment didn't go through.** | Aktualisieren Sie Ihre Zahlungsdaten in der Web-App unter **Abrechnung** und wählen Sie dann **I've upgraded, check again**. Auf iPhone, iPad und Mac heißt die Schaltfläche **Check again**. |
| **You've used this month's fair-use allowance.** | Am 1. des Folgemonats ist das VPN wieder verfügbar. Siehe [Ihr monatliches VPN-Datenkontingent](/vpn/monthly-data-allowance). |
| **The VPN isn't available on your account yet.** | Prüfen Sie, ob Sie mit dem Konto angemeldet sind, das den Tarif hat. Ist es das richtige, kontaktieren Sie den Support. |
| **We can't check your plan right now.** | Eine vorübergehende Störung auf unserer Seite. Versuchen Sie es in einer Minute erneut. |

Haben Sie gerade bezahlt, warten Sie einige Sekunden und nutzen Sie die Schaltfläche zum erneuten Prüfen. Auch Ab- und Anmelden aktualisiert den Tarif.

## Schritte: wenn die App bei Starting stehen bleibt

Ein inaktiver VPN-Standort braucht etwa 1–2 Minuten. Warten Sie drei Minuten, bevor Sie von einem Fehler ausgehen.

1. Drücken Sie die Schaltfläche, um abzubrechen, und verbinden Sie sich mit einem VPN-Standort mit **Ready**. Klappt das, war der erste VPN-Standort nur langsam beim Starten.
2. Sehen Sie **We couldn't start**, gefolgt von einem Land, drücken Sie erneut auf **Connect**. Die App startet einen neuen Versuch.
3. Bei **All of our VPN servers are busy right now** warten Sie einige Minuten oder wählen Sie einen VPN-Standort mit **Ready**.

## Meldung: We couldn't turn on the VPN on this device

Der Server läuft, aber Ihr Gerät hat das Öffnen des Tunnels verweigert.

- **iPhone, iPad, Mac:** Möglicherweise haben Sie die VPN-Konfiguration abgelehnt. Drücken Sie auf **Connect** und wählen Sie **Allow**. Prüfen Sie beim Direktdownload für den Mac außerdem, ob die Erweiterung von dosya VPN in **System Settings** (Systemeinstellungen) erlaubt ist, und starten Sie den Mac neu, falls es weiterhin scheitert. Siehe [dosya VPN auf dem Mac einrichten](/vpn/install-mac).
- **Android:** Bestätigen Sie die **Connection request**. Hat eine andere VPN-App **Always-on VPN** eingeschaltet, blockiert Android unsere App, bis Sie das ausschalten.
- **Windows:** Bei **The dosya VPN service isn't running** starten Sie den PC neu. Erscheint die Meldung erneut, installieren Sie die App neu.
- **Linux:** Folgen Sie der Meldung. Das snap braucht `sudo snap connect dosya-vpn:network-manager`, andere Pakete brauchen einen laufenden NetworkManager.

## Meldung: We couldn't reach dosya

Die App erreicht unseren Dienst überhaupt nicht.

1. Prüfen Sie, ob das Internet ohne VPN funktioniert, indem Sie eine Website öffnen.
2. In einem WLAN mit Anmeldeseite, etwa im Hotel oder am Flughafen, schließen Sie zuerst die Anmeldung ab.
3. Schalten Sie andere VPN-, Proxy- oder Filter-Apps aus und versuchen Sie es erneut.

## Das Netzwerk blockiert VPNs

Manche Firmen-, Schul- und öffentlichen Netzwerke blockieren WireGuard, das den UDP-Port 51820 nutzt. Die App erreicht **Securing the connection** und scheitert dann oder verbindet sich endlos neu. Testen Sie es zur Bestätigung über mobile Daten oder in einem anderen Netzwerk. Wir können den Port nicht ändern. In einem solchen Netzwerk funktioniert das VPN daher nicht.

## Dieses Gerät wurde entfernt

**This device was removed from your dosya VPN devices** bedeutet, dass das Gerät auf einem anderen Gerät oder in der Web-App entfernt wurde. Drücken Sie auf **Connect**, um es wieder hinzuzufügen. Haben Sie das Gerätelimit von 5 erreicht, entfernen Sie zuerst ein anderes.

## Erwartetes Ergebnis

Die Statuszeile wechselt zu **Connected** und die Überschrift lautet **You're protected**.

## Es funktioniert weiterhin nicht

[Kontaktieren Sie den Support](/troubleshooting/contact-support) und nennen Sie Ihre Plattform, die App-Version unten in **Settings**, den versuchten VPN-Standort und die genaue Meldung. Senden Sie keine Profildateien oder WireGuard-Schlüssel.

## Weitere Anleitungen

- [Warum ein VPN-Standort ein bis zwei Minuten zum Starten braucht](/vpn/first-connection-wait)
- [Kein Internet bei verbundenem dosya VPN](/vpn/no-internet-while-connected)
- [Den Support mit hilfreichen Angaben kontaktieren](/troubleshooting/contact-support)
