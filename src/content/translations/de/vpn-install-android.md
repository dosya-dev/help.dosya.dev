---
{
  "articleId": "hc-vpn-install-android",
  "locale": "de",
  "revision": 1,
  "title": "dosya VPN auf Android einrichten",
  "summary": "Installieren Sie dosya VPN aus Google Play (ab Android 8.0), melden Sie sich an, bestätigen Sie die Verbindungsanfrage und verbinden Sie sich erstmals mit einem VPN-Standort.",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-android/app/build.gradle.kts, apps/vpn-android/app/src/main/AndroidManifest.xml, apps/vpn-android/app/src/main/res/values/strings.xml sowie Auth.kt, Home.kt, MainActivity.kt und MonitorService.kt unter apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn. Für diese Anleitung fand kein Test auf einem physischen Gerät statt.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "VPN für Android",
    "VPN bei Google Play",
    "Verbindungsanfrage",
    "VPN-Benachrichtigung"
  ],
  "sourceRevision": 1,
  "sourceHash": "a52584b2991b3213c4397cadc1b3af1544d37f073ee49ec169903ba6d275c43a"
}
---
Die Android-App läuft auf Smartphones und Tablets mit Android 8.0 oder neuer. Installieren Sie sie aus Google Play, melden Sie sich an und bestätigen Sie eine Systemabfrage.

## Vor dem Start

- Halten Sie Ihr dosya-Konto bereit oder erstellen Sie in der App eines mit Google oder GitHub.
- Das VPN setzt einen bezahlten dosya-Tarif oder ein VPN-Abonnement voraus, das Sie in der App kaufen können.
- Unter Android kann immer nur eine VPN-App aktiv sein. Schalten Sie jedes andere VPN vorher aus.

## Schritte: installieren und anmelden

1. Öffnen Sie Google Play, suchen Sie nach **dosya VPN** und tippen Sie auf **Install**. Sie können auch dem Google-Play-Link auf der [Seite von dosya VPN](https://dosya.dev/vpn/) folgen.
2. Öffnen Sie die App und gehen Sie die Einführung durch oder tippen Sie auf **Skip**.
3. Tippen Sie auf **I already have an account**. Wählen Sie **Continue with Google** oder **Continue with GitHub** (beide öffnen Ihren Browser) oder tippen Sie auf **Sign in with email** und geben Sie E-Mail-Adresse und Passwort ein.
4. Geben Sie Ihren 6-stelligen Code aus der Authentifizierungs-App ein, wenn die App danach fragt.

Mit einem Konto ohne VPN landen Sie bei **Get dosya VPN**. Wählen Sie eine Laufzeit und tippen Sie auf **Subscribe**, um über Google Play zu zahlen. Oder upgraden Sie Ihren dosya-Tarif im Browser und tippen Sie auf **I've upgraded, check again**.

## Schritte: Verbindungsanfrage bestätigen

1. Die App erklärt die Berechtigung auf dem Bildschirm **One permission, then you're set**. Tippen Sie auf **Continue**.
2. Android zeigt eine **Connection request** mit dem Hinweis, dass dosya VPN eine VPN-Verbindung einrichten möchte. Tippen Sie auf **OK**. Android zeigt dieselbe Warnung bei jeder VPN-App.
3. Ab Android 13 fragt die App eventuell auch, ob sie Benachrichtigungen senden darf. Erlauben Sie das, wenn Sie den Verbindungsstatus in der Benachrichtigungsleiste sehen möchten. Das VPN verbindet sich unabhängig von Ihrer Wahl.
4. Tippen Sie auf **Connect**.

## Erwartetes Ergebnis

Der Startbildschirm zeigt **You're protected**. In der Statusleiste erscheint ein Schlüsselsymbol, und eine Benachrichtigung mit dem Titel **dosya VPN** meldet **Connected through**, gefolgt vom Kürzel des VPN-Standorts, zum Beispiel DE. Tippen Sie auf die Benachrichtigung, um zur App zurückzukehren.

## Während Sie verbunden sind

Die Benachrichtigung bleibt, solange das VPN eingeschaltet ist. Durch sie kann Android die VPN-Verbindung halten, wenn die App geschlossen ist. Startet der Server neu, mit dem Sie verbunden sind, verbindet die App Sie mit dem neuen Server und die Benachrichtigung wechselt zu **Reconnecting**.

Nach einem Neustart des Smartphones startet das VPN nicht von selbst. Damit Android es für Sie startet, schalten Sie **Always-on VPN** ein, wie in [Datenverkehr blockieren, wenn die VPN-Verbindung abbricht](/vpn/block-traffic-if-vpn-drops) beschrieben.

## Wenn Sie auf „Cancel“ getippt haben

Tippen Sie erneut auf **Connect** und wählen Sie in der Anfrage **OK**. Hat inzwischen eine andere VPN-App übernommen, fragt Android beim nächsten Verbinden mit dosya VPN noch einmal.

## Weitere Anleitungen

- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
- [Datenverkehr blockieren, wenn die VPN-Verbindung abbricht](/vpn/block-traffic-if-vpn-drops)
- [Wer dosya VPN nutzen kann und wie Sie es erhalten](/vpn/plans-and-subscriptions)
