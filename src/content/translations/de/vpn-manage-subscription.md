---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "de",
  "revision": 1,
  "title": "VPN-Abonnement verwalten oder kündigen",
  "summary": "Finden Sie Ihr dosya VPN-Abonnement, ändern Sie die Laufzeit, kündigen Sie es im App Store oder bei Google Play und stellen Sie einen Kauf auf einem neuen Gerät wieder her.",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/PurchaseStore.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/api/src/lib/vpn/entitlement.ts und apps/api/migrations/0519_vpn_store_subscription.sql. Für diese Anleitung wurde kein echter Kauf, keine Kündigung und keine Erstattung durchgeführt.",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "VPN-Abonnement kündigen",
    "Käufe wiederherstellen",
    "App-Store-Abonnement",
    "Google-Play-Abonnement",
    "Erstattung"
  ],
  "sourceRevision": 1,
  "sourceHash": "09f1c33da2f78b9f35ff35015b2cd7772bb855c5156f94b26f5e643e8fe523c5"
}
---
Diese Anleitung gilt für ein VPN-Abonnement, das in der dosya VPN-App gekauft wurde. Stammt Ihr VPN stattdessen aus einem bezahlten dosya-Tarif, verwalten Sie ihn in der Web-App unter **Abrechnung**. Siehe [Kündigen oder Tarif reduzieren und Dateien im Blick behalten](/account/cancel-or-downgrade).

## Nachsehen, was Sie haben

Öffnen Sie **Settings** in der dosya VPN-App. Der Abschnitt **VPN subscription** erscheint, wenn das Konto ein Store-Abonnement hat. Er zeigt die Laufzeit, etwa **12 months**, und entweder **Renews** mit dem nächsten Abrechnungsdatum oder **Ends** mit dem letzten Tag des Zugangs.

Fehlt der Abschnitt und steht in der Zeile **Plan** **VPN included**, stammt Ihr VPN aus einem dosya-Tarif.

## Schritte: auf iPhone, iPad oder Mac kündigen

1. Öffnen Sie **Settings** in dosya VPN und wählen Sie **Manage subscription**. Der Abonnementbildschirm von Apple öffnet sich.
2. Wählen Sie **Cancel Subscription** und bestätigen Sie.

Denselben Bildschirm erreichen Sie über den App Store: Tippen Sie auf Ihr Kontosymbol und dann auf **Subscriptions**.

## Schritte: unter Android kündigen

1. Öffnen Sie **Settings** in dosya VPN und tippen Sie auf **Manage subscription**. Die Abonnementseite von Google Play öffnet sich.
2. Tippen Sie auf **dosya VPN**, dann auf **Cancel subscription** und folgen Sie den Anweisungen.

## Erwartetes Ergebnis

Das VPN funktioniert bis zum Ende des bezahlten Zeitraums weiter. Unter **Settings** steht statt **Renews** nun **Ends** mit diesem Datum. Kündigen Sie mindestens 24 Stunden vor dem Verlängerungsdatum, um die nächste Abbuchung zu vermeiden.

Das Löschen der App kündigt das Abonnement nicht.

## Abonnement aus einem anderen Store

Ein Abonnement lässt sich nur in dem Store verwalten, in dem es gekauft wurde. Die App nennt Ihnen den richtigen:

- Unter Android: **Manage it from the Apple device you subscribed on.**
- Auf iPhone, iPad oder Mac: **Bought on Google Play. Manage it in the Play Store on your Android device.**

Das VPN selbst funktioniert weiterhin auf jedem Gerät, das am selben dosya-Konto angemeldet ist.

## Laufzeit ändern

Öffnen Sie wie oben den Abonnementbildschirm des Stores und wählen Sie eine andere Laufzeit. Apple und Google legen fest, wann die Änderung gilt und wie eine Preisdifferenz berechnet wird.

## Kauf wiederherstellen

Das hilft nach einer Neuinstallation der App oder dem Wechsel auf ein neues Smartphone, wenn die App **Get dosya VPN** zeigt, obwohl Sie ein Abonnement haben.

1. Melden Sie sich in dosya VPN mit demselben dosya-Konto an wie zuvor.
2. Stellen Sie sicher, dass das Gerät den Apple-Account oder das Google-Konto nutzt, mit dem das Abonnement gekauft wurde.
3. Wählen Sie bei **Get dosya VPN** **Restore purchases**.

Wird nichts gefunden, meldet die App das. Prüfen Sie, ob beide Konten die richtigen sind, und versuchen Sie es erneut.

## Ich habe bezahlt, aber das VPN ist nicht an

Die Aktivierung dauert meist einige Sekunden. Ändert sich der Bildschirm nicht, wählen Sie auf iPhone, iPad oder Mac **Check again** oder unter Android **I've upgraded, check again**. Ein Kauf, der genehmigt werden muss, etwa über die Kaufanfrage in der Familienfreigabe, schaltet das VPN frei, sobald er genehmigt ist.

## Erstattungen

Erstattungen für Käufe in ihren Stores wickeln Apple und Google ab. Beantragen Sie eine bei Apple unter reportaproblem.apple.com oder über Ihren Bestellverlauf bei Google Play.

## Weitere Anleitungen

- [Wer dosya VPN nutzen kann und wie Sie es erhalten](/vpn/plans-and-subscriptions)
- [Kündigen oder Tarif reduzieren und Dateien im Blick behalten](/account/cancel-or-downgrade)
- [Zahlungsfehler oder unerwartete Rechnung klären](/troubleshooting/billing)
