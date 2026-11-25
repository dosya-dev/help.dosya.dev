---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "de",
  "revision": 2,
  "title": "Mobile App mit PIN und Biometrie sperren",
  "summary": "Schützen Sie die Mobil-App mit sechsstelliger PIN, ergänzen Sie Face ID oder Fingerabdruck und stellen Sie den Zugriff bei vergessener PIN wieder her.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 7, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein Test auf einem physischen Gerät.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobile app mit pin und biometrie sperren"
  ],
  "sourceRevision": 7,
  "sourceHash": "3c6e6dc7e9aa0ee2656c91f8b577798ec3932c64805ca95717a90ecd826541f7"
}
---
**App-Sperre** schützt die angemeldete dosya-App auf diesem Telefon mit einer sechsstelligen PIN. Nach dem Einrichten der PIN können Sie Face ID oder einen Fingerabdruck hinzufügen. Die App-Sperre ist unabhängig vom Kontopasswort und der Zwei-Faktor-Authentifizierung.

## Schritte: PIN einrichten

1. Öffnen Sie **Einstellungen → Sicherheit**. Die Ansicht heißt **Passwort und 2FA**.
2. Aktivieren Sie unter **App-Sperre** die Option **PIN verlangen**.
3. Geben Sie unter **6-stellige PIN wählen** Ihre neue PIN ein.
4. Geben Sie unter **PIN erneut eingeben** dieselbe PIN ein. Wenn beide Eingaben nicht übereinstimmen, beginnen Sie erneut.
5. Wählen Sie unter **Sperren nach** zwischen **Sofort**, **1 Minute**, **5 Minuten**, **15 Minuten** und **1 Stunde**. Standardmäßig gilt **1 Minute**.
6. Wechseln Sie mindestens für die gewählte Dauer in eine andere App. Kehren Sie zu dosya zurück und geben Sie die PIN ein, um die Sperre zu prüfen.

Bei einem neuen App-Start ist die Entsperrung auch dann nötig, wenn Sie eine längere Verzögerung gewählt haben. Eine PIN lässt sich ohne biometrische Hardware einrichten.

## Face ID oder Fingerabdruck hinzufügen

1. Richten Sie Face ID, Touch ID oder einen unterstützten Fingerabdruck in den Telefoneinstellungen ein.
2. Richten Sie mit den obigen Schritten eine dosya-PIN ein.
3. Öffnen Sie erneut **Einstellungen → Sicherheit → App-Sperre** und aktivieren Sie **Mit Biometrie entsperren**.
4. Bestätigen Sie die Systemprüfung. Erst nach einer erfolgreichen Prüfung wird die Option aktiviert.
5. Lassen Sie die App für die gewählte Sperrdauer im Hintergrund und testen Sie die Entsperrung bei der Rückkehr.

Wenn die biometrische Prüfung scheitert oder abgebrochen wird, geben Sie Ihre dosya-PIN ein. Der Gerätecode des Telefons ersetzt diese PIN nicht. Fehlt die biometrische Option, prüfen Sie, ob eine dosya-PIN eingerichtet und eine unterstützte Biometrie registriert ist. Das Entfernen der biometrischen Registrierung deaktiviert eine bestehende PIN-Sperre nicht.

Eine ältere Installation mit rein biometrischer App-Sperre kann nach einer erfolgreichen biometrischen Entsperrung **PIN für App-Sperre festlegen** anzeigen. Legen und bestätigen Sie dort eine PIN oder wählen Sie **App-Sperre ausschalten**, wenn Sie die Sperre nicht mehr möchten.

## Sperre ändern oder ausschalten

Öffnen Sie **Einstellungen → Sicherheit → App-Sperre → PIN ändern**, geben Sie die bisherige PIN ein und legen Sie die neue PIN zweimal fest.

Zum Ausschalten deaktivieren Sie **PIN verlangen** und geben die bisherige PIN ein. Damit wird auch die biometrische Entsperrung ausgeschaltet. Beim Abmelden wird die App-Sperre gelöscht. Nach der nächsten Anmeldung auf diesem Telefon gilt die alte PIN nicht mehr.

## PIN vergessen

1. Wählen Sie auf der PIN-Ansicht **PIN vergessen?**.
2. Lesen Sie die Bestätigung. Wenn Sie fortfahren, werden Sie auf diesem Telefon abgemeldet. Die App-Sperre und lokale Kontodaten einschließlich Offline-Kopien werden gelöscht. Die Dateien in Ihrem Cloud-Konto bleiben erhalten.
3. Wählen Sie **Abmelden** erst, wenn Sie bereit sind, sich mit Ihrem normalen Anmeldeweg und gegebenenfalls Zwei-Faktor-Authentifizierung erneut anzumelden.
4. Melden Sie sich an und richten Sie unter **Einstellungen → Sicherheit** eine neue PIN ein. Speichern Sie benötigte Offline-Dateien erneut.

Nach zehn falschen PIN-Eingaben meldet dosya Sie auf diesem Telefon ab und löscht die App-Sperre. Ein App-Neustart setzt den Zähler nicht zurück. Nutzen Sie **PIN vergessen?**, statt weiter zu raten.

## Erwartetes Ergebnis

Nach der gewählten Sperrdauer verlangt dosya beim Zurückkehren eine Entsperrung. Ihre PIN funktioniert, und eine aktivierte Biometrie bietet einen zweiten Weg zur selben angemeldeten App.

## Weitere Anleitungen

- [Auf dem Mobilgerät bei dosya anmelden](/account/mobile-sign-in)
- [Sitzungen prüfen und widerrufen](/account/sessions)
- [Konten in der Mobil-App wechseln](/account/mobile-switch-account)
