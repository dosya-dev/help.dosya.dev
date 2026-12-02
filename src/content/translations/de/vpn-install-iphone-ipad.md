---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "de",
  "revision": 1,
  "title": "dosya VPN auf iPhone oder iPad einrichten",
  "summary": "Installieren Sie dosya VPN auf iPhone oder iPad, melden Sie sich mit Ihrem dosya-Konto an, erlauben Sie die VPN-Konfiguration und verbinden Sie sich zum ersten Mal.",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-apple/project.yml, apps/vpn-apple/App/Shared/OnboardingView.swift, apps/vpn-apple/App/Shared/SignInView.swift, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/HomeView.swift und apps/vpn-apple/App/Shared/NoPlanView.swift. Für diese Anleitung fand kein Test auf einem physischen Gerät statt.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "VPN auf dem iPhone",
    "VPN auf dem iPad",
    "VPN unter iOS",
    "VPN-Konfigurationen hinzufügen",
    "VPN installieren"
  ],
  "sourceRevision": 1,
  "sourceHash": "f154d3532fcb280b6f2a2eede379faf5e4424d95922a4a28a3d19c6a656ca66a"
}
---
Die App für iPhone und iPad benötigt iOS oder iPadOS 16 oder neuer. Die Einrichtung dauert etwa zwei Minuten, dazu kommt eine kurze Wartezeit beim ersten Verbinden mit einem inaktiven VPN-Standort.

## Vor dem Start

- Sie brauchen ein dosya-Konto. Sie können es in der App erstellen.
- Das VPN funktioniert mit einem bezahlten dosya-Tarif oder einem VPN-Abonnement. Abonnieren können Sie bei der Einrichtung in der App.
- Nutzt Ihr Konto die Zwei-Faktor-Authentifizierung, halten Sie Ihre Authentifizierungs-App bereit.

## Schritte: installieren und anmelden

1. Öffnen Sie den App Store, suchen Sie nach **dosya VPN** und installieren Sie die App. Die [Seite von dosya VPN](https://dosya.dev/vpn/) verlinkt den Eintrag.
2. Öffnen Sie die App. Wischen Sie durch die drei Einführungsseiten oder tippen Sie auf **Skip**.
3. Tippen Sie auf **I already have an account** und wählen Sie **Continue with Google**, **Continue with Apple**, **Continue with GitHub** oder **Sign in with email**. Nutzen Sie die Methode, mit der Sie sich sonst bei dosya anmelden.
4. Geben Sie auf Nachfrage den 6-stelligen Code aus Ihrer Authentifizierungs-App ein und tippen Sie auf **Continue**.

Zeigt die App nach der Anmeldung **Get dosya VPN**, enthält Ihr Konto das VPN noch nicht. Wählen Sie eine Laufzeit und tippen Sie auf **Subscribe**, oder upgraden Sie Ihren dosya-Tarif im Web und tippen Sie auf **Check again**.

## Schritte: VPN erlauben und verbinden

1. Tippen Sie auf dem Bildschirm **One permission, then you're set** auf **Continue**.
2. iOS fragt, ob „dosya VPN“ VPN-Konfigurationen hinzufügen darf. Tippen Sie auf **Allow** (Erlauben) und bestätigen Sie mit Face ID, Touch ID oder Ihrem Code. Jede VPN-App braucht das, und der Warntext ist bei allen gleich.
3. Prüfen Sie auf dem Startbildschirm die Karte **Location**. Tippen Sie darauf, um eine andere Stadt zu wählen.
4. Tippen Sie auf **Connect**.

Während der Server startet, zeigt die App drei Schritte und eine Zeitanzeige: das gewählte Land, **Starting your server** und **Securing the connection**. Bei einem VPN-Standort mit **Ready** sind Sie in Sekunden verbunden. Einer mit **about 1–2 min** braucht etwa so lange.

## Erwartetes Ergebnis

Der Bildschirm zeigt **You're protected**, darüber **Connected** und eine laufende Zeitanzeige. Die Karte darunter nennt die Adresse, die Websites jetzt sehen, und die Stadt, von der aus Ihr Datenverkehr ins Internet geht. Außerdem erscheint die Anzeige **VPN** in der iOS-Statusleiste oder im Kontrollzentrum.

## Wenn Sie auf „Don't Allow“ getippt haben

Ohne die VPN-Konfiguration kann die App keine VPN-Verbindung herstellen und zeigt **We couldn't turn on the VPN on this device. Please try again.** Tippen Sie erneut auf **Connect** und wählen Sie **Allow**, wenn iOS fragt.

Um die Konfiguration später zu entfernen, öffnen Sie die iOS-App **Settings**, wechseln Sie zu **General → VPN & Device Management → VPN** und löschen Sie **dosya VPN**. Das Abmelden in der App löscht sie nicht.

## Weitere Anleitungen

- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
- [Wer dosya VPN nutzen kann und wie Sie es erhalten](/vpn/plans-and-subscriptions)
- [Zugriff wiederherstellen, wenn der zweite Faktor fehlt](/account/two-factor-recovery)
