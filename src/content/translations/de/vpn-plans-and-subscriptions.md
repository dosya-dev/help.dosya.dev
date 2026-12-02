---
{
  "articleId": "hc-vpn-plans",
  "locale": "de",
  "revision": 1,
  "title": "Wer dosya VPN nutzen kann und wie Sie es erhalten",
  "summary": "Erfahren Sie, welche dosya-Tarife das VPN enthalten, was beim VPN-Abonnement aus der App anders ist und was mit dem VPN-Zugang geschieht, wenn ein Tarif endet oder eine Zahlung scheitert.",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/store-products.ts, apps/api/migrations/0519_vpn_store_subscription.sql, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt und apps/vpn-android/app/src/main/res/values/strings.xml. Für diese Anleitung wurde kein Kauf getätigt.",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "VPN-Tarif",
    "VPN-Abonnement",
    "VPN im bezahlten Tarif",
    "VPN im kostenlosen Tarif",
    "In-App-Kauf"
  ],
  "sourceRevision": 1,
  "sourceHash": "4d35a66b9e27fa8667227ec020bf75cc8b7a754210538fceeb87aada039b6cc8"
}
---
Sie können dosya VPN auf zwei Wegen nutzen: mit jedem bezahlten dosya-Tarif oder mit einem VPN-Abonnement, das Sie in der App kaufen. Der kostenlose Tarif enthält das VPN nicht.

## Schritte: bezahlten dosya-Tarif nutzen

Jeder bezahlte dosya-Tarif enthält das VPN ohne Aufpreis. Sie müssen nichts einschalten. Melden Sie sich in einer VPN-App mit demselben Konto an. Unter **Settings** zeigt die Zeile **Plan** dann **VPN included**.

Nutzen Sie den kostenlosen Tarif, upgraden Sie in der Web-App unter **Abrechnung**. Die Anleitung [Tarif erweitern oder Speicher hinzufügen](/account/upgrade-storage) führt Sie durch den Bezahlvorgang. Kehren Sie danach zur VPN-App zurück und wählen Sie **I've upgraded, check again**. Auf iPhone, iPad und Mac heißt die Schaltfläche **Check again**.

## Schritte: in der App abonnieren

Wenn Sie nur das VPN möchten, können Sie es direkt in der App abonnieren: auf dem iPhone, auf dem iPad, unter Android und in der Version aus dem Mac App Store. Der Bildschirm heißt **Get dosya VPN** und bietet vier Laufzeiten: **1 month**, **3 months**, **6 months** und **12 months**. Jede Laufzeit enthält dasselbe VPN. Längere Laufzeiten kosten pro Monat weniger, und die App zeigt den Preis vor der Bestätigung in Ihrer Währung.

Das sollten Sie über dieses Abonnement wissen:

- Apple oder Google rechnet ab, und das Abonnement verlängert sich automatisch um dieselbe Laufzeit, bis Sie kündigen.
- Es gehört zu dem dosya-Konto, mit dem Sie beim Kauf angemeldet waren. Das VPN funktioniert daher mit diesem Konto auch auf Ihren anderen Geräten, einschließlich Windows und Linux.
- Es umfasst nur das VPN. Ihr Dateispeicher bleibt unverändert.

Die Windows-App, die Linux-App und die von dosya.dev heruntergeladene Mac-App haben keinen Kaufbildschirm. Nutzen Sie dort einen bezahlten dosya-Tarif oder abonnieren Sie einmal auf einem Smartphone.

## Erwartetes Ergebnis

In beiden Fällen steht in der App unter **Settings** in der Zeile **Plan** der Eintrag **VPN included**, und **Connect** auf dem Startbildschirm funktioniert.

## Nicht doppelt zahlen

Ein bezahlter dosya-Tarif deckt das VPN bereits ab. Wenn Sie Ihren Tarif upgraden, während noch ein VPN-Abonnement aus dem App Store oder von Google Play läuft, verlängert sich das Store-Abonnement weiter, bis Sie es selbst kündigen. [VPN-Abonnement verwalten oder kündigen](/vpn/manage-subscription) zeigt, wo das geht.

## Wann der Zugang endet

- **Tarif gekündigt oder in den kostenlosen Tarif gewechselt:** Das VPN endet mit dem bezahlten Zeitraum. Ein Gerät, das in diesem Moment verbunden ist, wird innerhalb von etwa zwei Minuten getrennt.
- **Zahlung für einen dosya-Tarif gescheitert:** Das VPN pausiert sofort und die App meldet **Your last payment didn't go through**. Aktualisieren Sie Ihre Zahlungsdaten in der Web-App unter **Abrechnung** und wählen Sie dann **I've upgraded, check again**. Auf iPhone, iPad und Mac heißt die Schaltfläche **Check again**.
- **Store-Abonnement gekündigt:** Das VPN funktioniert bis zu dem Datum weiter, das unter **Settings** neben **Ends** steht.

Ihre Geräte und deren Geräteschlüssel bleiben im Konto, solange der Zugang pausiert. Bei Ihrer Rückkehr muss also nichts neu eingerichtet werden.

## Weitere Anleitungen

- [VPN-Abonnement verwalten oder kündigen](/vpn/manage-subscription)
- [Tarif erweitern oder Speicher hinzufügen](/account/upgrade-storage)
- [Zahlungsfehler oder unerwartete Rechnung klären](/troubleshooting/billing)
