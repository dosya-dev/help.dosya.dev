---
{
  "articleId": "hc-two-factor",
  "locale": "de",
  "revision": 1,
  "title": "Zwei-Faktor-Authentifizierung aktivieren",
  "summary": "Öffnen Sie Passwort & 2FA, richten Sie eine Authentifizierungs-App ein, sichern Sie Ihre Notfallcodes und verwalten Sie den zweiten Anmeldeschritt.",
  "category": "account",
  "articleSlug": "two-factor",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Einrichtung der Authentifizierungs-App, TOTP-Bestätigung und aktivierter Status wurden am 2026-10-10 anhand der isolierten lokalen Web-App und API geprüft. Echte Screenshots wurden geprüft, Einrichtungsschlüssel und Notfallcodes nicht aufgenommen. Weitere Bedienelemente wurden im aktuellen Quellcode geprüft. Produktivbetrieb und E-Mail-Einrichtung wurden nicht geprüft.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "2FA",
    "Zwei-Faktor-Authentifizierung",
    "Authentifizierungs-App",
    "Notfallcodes",
    "Anmeldung",
    "Passwort"
  ],
  "sourceRevision": 2,
  "sourceHash": "0ae60e1f075cf753c285cc6c9df640fbbc23cdc9514bed8f6d2d7587977ebd8b"
}
---
Öffnen Sie **Profil → Passwort & 2FA**, um eine Authentifizierungs-App für Ihr Konto einzurichten. Die Einrichtung ist erst abgeschlossen, wenn Sie einen Code aus der App eingeben und **Prüfen und aktivieren** wählen. Sichern Sie die Notfallcodes, bevor Sie das Einrichtungsfenster schließen.

## Bevor Sie beginnen

- Melden Sie sich bei dem Konto an, das Sie absichern möchten. Diese Einstellungen gelten für Ihr Konto und nicht nur für den ausgewählten Workspace.
- Halten Sie eine Authentifizierungs-App auf Ihrem Gerät bereit, die zeitbasierte sechsstellige Codes unterstützt.
- Wählen Sie einen privaten Speicherort für Ihre Notfallcodes, etwa einen Passwortmanager, den Sie auch nach Verlust des Geräts mit der Authentifizierungs-App erreichen können.
- Für diese Einrichtung im Web braucht Ihr Konto ein Passwort. Haben Sie sich zuerst mit Google, GitHub oder Apple angemeldet und sehen neben **Passwort** den Status **Nicht festgelegt**, wählen Sie **Passwort festlegen**. Füllen Sie **Neues Passwort** und **Neues Passwort bestätigen** aus und schließen Sie den Dialog ab. Das Passwort muss mindestens acht Zeichen lang sein. Laden Sie die Seite neu, falls nach dem Speichern die Einrichtung weiterhin nicht verfügbar ist.

## Authentifizierungs-App einrichten

1. **Sicherheitseinstellungen öffnen.** Öffnen Sie oben in der App über Ihren Avatar das **Kontomenü**. Wählen Sie **Profil** und anschließend im Profilmenü **Passwort & 2FA**. Sie können [Passwort & 2FA](https://app.dosya.dev/profile/password) auch direkt öffnen. Die Seitenüberschrift lautet **Passwort und Zwei-Faktor-Authentifizierung**.
2. **Einrichtung starten.** Wählen Sie in der Zeile **Zwei-Faktor-Authentifizierung** die Schaltfläche **Authentifizierungs-App aktivieren**. Der Dialog **Einrichtung der Authentifizierungs-App** zeigt einen QR-Code und einen Einrichtungsschlüssel.
3. **Konto zur Authentifizierungs-App hinzufügen.** Nutzen Sie die Funktion zum Hinzufügen eines Kontos und scannen Sie den QR-Code. Ist das nicht möglich, richten Sie das Konto manuell mit dem Einrichtungsschlüssel unter dem QR-Code ein. Halten Sie QR-Code und Einrichtungsschlüssel geheim.
4. **Verbindung bestätigen.** Geben Sie den aktuellen App-Code unter **6-stelliger Code** ein und wählen Sie **Prüfen und aktivieren**. Allein das Öffnen des QR-Code-Dialogs aktiviert die Zwei-Faktor-Authentifizierung nicht.
5. **Notfallcodes sichern.** Sobald der Dialog **Notfallcodes** zeigt, sichern Sie die Codes mit **Alle kopieren** oder **Herunterladen** an einem privaten Speicherort. **Herunterladen** erstellt die Textdatei `dosya-recovery-codes.txt`. Jeder Code lässt sich einmal verwenden, wenn Sie keinen Zugriff auf die Authentifizierungs-App haben.
6. **Abschließen und Status prüfen.** Wählen Sie **Fertig**. Die Einstellungen sollten **Authentifizierungs-App**, **Über eine Authentifizierungs-App aktiviert.** und unter **Notfallcodes** die Zahl der verbleibenden Codes zeigen.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-start-2026-10-10.webp">
    <img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Englische Sicherheitseinstellungen vor der Einrichtung: 1 markiert Password and 2FA im Profilmenü, 2 die Schaltfläche Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Öffnen Sie im englischen Screenshot Password &amp; 2FA im Profil. <strong>2.</strong> Wählen Sie in der Zeile Two-factor authentication die Schaltfläche Enable authenticator. <a href="/screenshots/two-factor-start-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Die Zwei-Faktor-Authentifizierung per Authentifizierungs-App ist aktiviert. Wird bei der Anmeldung ein zweiter Bestätigungsschritt verlangt, geben Sie auf der Seite **Zwei-Faktor-Authentifizierung** den aktuellen sechsstelligen App-Code ein und wählen Sie **Prüfen**.

Können Sie die Authentifizierungs-App nicht nutzen, wählen Sie **Stattdessen einen Notfallcode nutzen**. Geben Sie unter **Notfallcode** einen unbenutzten Code ein und wählen Sie **Notfallcode nutzen**. Markieren Sie ihn in Ihrer gespeicherten Kopie als verwendet.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-enabled-2026-10-10.webp">
    <img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Englische Sicherheitseinstellungen nach der Einrichtung: 1 markiert Password and 2FA, 2 die Kennzeichnung Authenticator und 3 Recovery codes mit 10 von 10 verbleibenden Codes." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Öffnen Sie zur Kontrolle erneut Password &amp; 2FA. <strong>2.</strong> Authenticator ist als Methode aktiviert. <strong>3.</strong> Prüfen Sie die Zahl der verbleibenden Notfallcodes. Die Codes selbst bleiben verborgen. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Notfallcodes ersetzen oder 2FA deaktivieren

Öffnen Sie **Passwort & 2FA** erneut. Wählen Sie **Codes neu erstellen**, geben Sie Ihr Passwort unter **Aktuelles Passwort** ein und wählen Sie **Neu erstellen**. Dies ersetzt die bisherigen Codes und macht sie ungültig. Sichern Sie die neuen mit **Alle kopieren** oder **Herunterladen** und wählen Sie **Fertig**.

Zweiten Anmeldeschritt ausschalten: Wählen Sie in der Zeile **Zwei-Faktor-Authentifizierung** **Deaktivieren**. Geben Sie bei **Aktuelles Passwort** Ihr Passwort ein und wählen Sie **2FA deaktivieren**. Prüfen Sie die Meldung **Deaktiviert** und den neuen Status in den Einstellungen.

## Einschränkungen

- Zwei-Faktor-Authentifizierung und Vault-Verschlüsselung sind separate Funktionen. Das Aktivieren von 2FA verschiebt keine Dateien in Vault und ändert deren Verschlüsselung nicht.
- Notfallcodes gelten für 2FA per Authentifizierungs-App. Sie sind weder ein Kontopasswort noch Zugangsdaten zur Vault-Wiederherstellung.
- Die Seite bietet auch **E-Mail-2FA aktivieren**. Gelingt die E-Mail-Einrichtung nicht, nutzen Sie die Authentifizierungs-App oder den privaten Support.
- Prüfen Sie auch nach dem Aktivieren von 2FA Ihre angemeldeten Geräte. Siehe [Aktive Sitzungen prüfen](/account/sessions).

## Fehlerbehebung

Ist **Prüfen und aktivieren** weiterhin nicht verfügbar, geben Sie alle sechs Ziffern ein. Wird der Code abgelehnt, nutzen Sie einen neuen Code aus dem richtigen App-Eintrag und prüfen Sie die Geräteuhrzeit. Fordert die App Sie zuerst zur Einrichtung auf, schließen Sie den Dialog und starten Sie erneut über **Authentifizierungs-App aktivieren**.

Falls Sie 2FA nicht deaktivieren oder Codes nicht neu erstellen können, verwenden Sie Ihr aktuelles dosya-Kontopasswort. Für ein verknüpftes Google-, GitHub- oder Apple-Konto gibt es ein eigenes Passwort.

Sind Sie angemeldet, nutzen Sie den [privaten Support](https://app.dosya.dev/support). Können Sie sich nicht anmelden, verwenden Sie das [öffentliche Kontaktformular](https://dosya.dev/contact/). Beschreiben Sie den betroffenen Schritt und die Fehlermeldung. Senden Sie nie Ihr Passwort, den Einrichtungs-QR-Code, den Einrichtungsschlüssel, einen aktuellen Bestätigungscode oder Notfallcodes.

## Häufige Fragen

### Reicht das Scannen des QR-Codes zum Aktivieren von 2FA?

Nein. Geben Sie den App-Code ein und wählen Sie **Prüfen und aktivieren**. Die Notfallcode-Seite und der geänderte Status **Authentifizierungs-App** belegen die weiteren Einrichtungsschritte nach dem Scannen.

### Kann ich meine ursprünglichen Notfallcodes später erneut ansehen?

Die Einstellungen zeigen nur die Zahl der verbleibenden Codes. Die ursprünglichen Codes werden nicht erneut angezeigt. Sind Sie angemeldet und kennen Ihr Kontopasswort, ersetzen Sie die Codes mit **Codes neu erstellen**. Sichern Sie die neuen Codes, da die alten ungültig werden.

### Was passiert, wenn ich das Gerät mit meiner Authentifizierungs-App verliere?

Verwenden Sie bei der Anmeldebestätigung einen gespeicherten, unbenutzten Notfallcode. Sind Sie auf einem anderen Gerät noch angemeldet, halten Sie diese Sitzung offen, während Sie die Wiederherstellungsmöglichkeiten prüfen. Der private Support kann bei Zugriffsproblemen helfen. Diese Anleitung verspricht keine Umgehung der Kontobestätigung.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Vorhandenes Video zur Zwei-Faktor-Authentifizierung ansehen](https://dosya.dev/tutorials/turn-on-two-factor-login/)
- [Die separate Vault-Funktion kennenlernen](https://dosya.dev/vault/)