---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "de",
  "revision": 1,
  "title": "Biometrische App-Sperre aktivieren",
  "summary": "Sichern Sie die angemeldete App mit eingerichteter Gerätebiometrie. Testen Sie die Sperre nach dem Hintergrundwechsel. Stellen Sie bei nicht verfügbarer Biometrie den Zugriff sicher wieder her.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Quellen apps/mobile/app/security.tsx, apps/mobile/src/auth/biometric.ts, apps/mobile/src/auth/BiometricGate.tsx, apps/mobile/src/auth/purge.ts und ihrer gezielten Jest-Tests geprüft. Biometrieabfrage und Betriebssystem-Ersatzweg wurden weder auf einem physischen Gerät noch im produktiven Dienst getestet.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "biometrische Dosya-Sperre",
    "Face-ID-Cloud-Speicher-App",
    "Android-App-Sperre per Fingerabdruck",
    "mobile Kontosicherheit",
    "Dosya entsperren"
  ],
  "sourceRevision": 6,
  "sourceHash": "1674ebc8d5784b7d71cb6711bf51fa759eca64c013bd17160c64d4f2cc5bda22"
}
---
Die Funktion **Mit Biometrie entsperren** sichert die angemeldete Dosya-Oberfläche auf einem Telefon. Sie nutzt bereits im Betriebssystem eingerichtete biometrische Hardware. Sie ersetzt kein Kontopasswort, aktiviert keine Zwei-Faktor-Authentifizierung, verschlüsselt Cloud-Dateien nicht anders und widerruft keine Sitzung.

Die Steuerung steht jedem angemeldeten Konto unabhängig von Tarif oder Workspace-Rolle zur Verfügung. Meldet das Gerät keine biometrische Hardware oder eingerichtete Identität, blendet Dosya den gesamten Bereich **App-Sperre** aus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" alt="Biometrische App-Sperre: vom Schalter Security zum Entsperrtest nach Hintergrundwechsel und Rückkehr." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aktivieren Sie die lokale Einstellung, schicken Sie Dosya in den Hintergrund und prüfen Sie nach Rückkehr die tatsächliche Sperrfunktion. <a class="workflow-map-full" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Richten Sie Face ID, Touch ID oder eine unterstützte Android-Biometrie in den Sicherheitseinstellungen des Telefons ein.
- Melden Sie sich in dem Dosya-Konto an, dessen geöffnete App Sie absichern möchten.
- Merken Sie sich das Kontopasswort und halten Sie die 2FA-Wiederherstellung bereit. Die App-Sperre stellt kein Konto wieder her.
- Beenden oder pausieren Sie die Arbeit mit vertraulichen Dateien vor dem Test, damit eine abgebrochene Biometrieabfrage keine gerade geprüfte Aktion unterbricht.

## Schritte

1. Öffnen Sie in Dosya **Einstellungen**.
2. Wählen Sie **Sicherheit** mit der Beschreibung **Passwort, 2FA, Biometrie-Entsperrung**. Die Zielansicht heißt **Passwort und 2FA**.
3. Aktivieren Sie unter **App-Sperre** den Schalter **Mit Biometrie entsperren**. Die Einstellung wird sofort gespeichert. Derzeit erscheint dabei keine Abfrage zur Bestätigung der Einrichtung.
4. Öffnen Sie eine andere App, um Dosya vollständig in den Hintergrund zu schicken. Das Biometriefenster des Systems versetzt die App lediglich in einen inaktiven Zustand. Deshalb startet Dosya nach erfolgreichem Entsperren bewusst keine weitere Abfrageschleife.
5. Kehren Sie zu Dosya zurück. Das Betriebssystem zeigt die Abfrage **dosya.dev entsperren**.
6. Bestätigen Sie die eingerichtete Biometrie. Bei Abbruch oder gescheiterter Prüfung zeigt Dosya **Gesperrt** mit **Entsperren**. Tippen Sie für einen neuen Versuch darauf.
7. Öffnen Sie erneut **Einstellungen → Sicherheit**. Prüfen Sie, ob **Mit Biometrie entsperren** nach einem normalen App-Neustart aktiv bleibt.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profilidentität zur Prüfung, welches angemeldete Konto die lokale App-Sperre absichert." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie vor dem Test einer Gerätesperre auf einem gemeinsam genutzten Telefon die Profilidentität. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nachdem Dosya tatsächlich im Hintergrund war, erfolgt die lokale Authentifizierung, bevor Dosya die Tabs der angemeldeten Sitzung darstellt. Eine erfolgreiche Prüfung öffnet die App sofort. Bei Abbruch oder erfolglosem Versuch bleibt **Gesperrt** sichtbar und bietet erneut **Entsperren**.

## Folgen für Gerät und Konto

- Die Einstellung liegt installationsbezogen im sicheren Gerätespeicher. Beim Abmelden und bei der Bereinigung für einen Kontowechsel bleibt sie bewusst erhalten. Auch das nächste angemeldete Konto auf diesem Telefon wird abgesichert.
- Fehlt biometrische Hardware oder wurden alle gespeicherten Biometriedaten entfernt, öffnet Dosya ohne Sperre, statt einen unüberwindbaren Zugang zu verlangen. Richten Sie Biometrie im Betriebssystem neu ein und prüfen Sie den Schalter.
- Die App sendet keine biometrische Vorlage an Dosya. Die lokale Expo-Authentifizierung liefert nur, ob die Systemprüfung erfolgreich war.
- Die Sperre gilt beim Start und nach der Rückkehr aus dem Hintergrund. Sie ist unabhängig vom einstündigen Zugriffstoken und der erneuerbaren 60-tägigen Mobilsitzung.
- Ausschalten entfernt die lokale Einstellung sofort und verlangt keine Workspace-Berechtigung.

## Fehlerbehebung

**Der Bereich App-Sperre fehlt.** Er erscheint nur, wenn das Betriebssystem kompatible Hardware und eingerichtete Biometrie meldet. Richten Sie diese in den Systemsicherheitseinstellungen ein und öffnen Sie **Passwort und 2FA** erneut.

**Beim Umschalten erschien keine Abfrage.** Das ist normal. Schicken Sie Dosya in den Hintergrund, öffnen Sie es wieder und testen Sie die Sperre bei der Rückkehr.

**Die Ansicht bleibt gesperrt.** Tippen Sie auf **Entsperren** und bestätigen Sie den Systemdialog. Funktioniert die eingerichtete Biometrie nicht mehr, schließen Sie Dosya. Beheben Sie das Problem oder entfernen Sie die Biometrie in den Systemeinstellungen. Öffnen Sie die App neu. Ohne nutzbare Biometrie öffnet Dosya ohne Sperre, damit Sie den Schalter prüfen können.

**Kontowechsel hat die Einstellung nicht deaktiviert.** Die App-Sperre gilt bewusst geräteweit. Deaktivieren Sie **Mit Biometrie entsperren** in der neuen Sitzung, falls die Sperre für die neue Person nicht geeignet ist.

## Weitere Anleitungen

- [Auf dem Mobilgerät bei Dosya anmelden](/account/mobile-sign-in)
- [Sitzungen prüfen und widerrufen](/account/sessions)
- [Konten in der mobilen App wechseln](/account/mobile-switch-account)
