---
{
  "articleId": "hc-profile-settings",
  "locale": "de",
  "revision": 1,
  "title": "Profildaten und Kontoeinstellungen ändern",
  "summary": "Öffnen Sie die Profileinstellungen, ändern Sie Kontodaten und prüfen Sie, was bei reinen OAuth-Konten gilt und welche Sicherheitsänderungen andere Geräte abmelden.",
  "category": "account",
  "articleSlug": "profile-settings",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/name.ts, apps/api/src/pages/api/me/avatar.ts, apps/api/src/lib/access/rest-scope.ts und apps/api/src/lib/auth-guards.ts geprüft. Keine Profildaten im Produktivsystem geändert. Absatz zur Oberflächensprache am 2026-10-22 anhand von apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/language-field.tsx und apps/web/src/components/language-menu.tsx geprüft.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-api-key"
  ],
  "keywords": [
    "Profil",
    "Namen ändern",
    "E-Mail-Adresse ändern",
    "Avatar",
    "Kontoeinstellungen",
    "Benachrichtigungen",
    "sicherer Cloud-Speicher",
    "Dosya-Hilfe"
  ],
  "sourceRevision": 6,
  "sourceHash": "b68351af4c99698942c81002dd6e377b92bedd4a8acfb63d4dcb415019e91aee"
}
---
Die Kontoeinstellungen sind in Dosya auf eigene Profilseiten verteilt. Die linke Leiste am Desktop enthält **Identität**, **Darstellung**, **Passwort & 2FA**, **API-Schlüssel**, **Sitzungen**, **Mitteilungen**, **Integrationen**, **Verbundene KI-Apps**, Workspace-Mitgliedschaften, Datenschutz und Kontolöschung. In schmalen Browserfenstern auf dem Telefon zeigt /profile dieselben Ziele als Liste. Die Webeinstellungen nutzen die angemeldete Sitzung. Über die API können Schlüssel mit vollem Zugriff derzeit den Anzeigenamen mit `PUT /api/me/name` ändern und mit `POST /api/me/avatar` einen Avatar hochladen. Eingeschränkte Schlüssel dürfen beides nicht. Änderungen an E-Mail, Passwort, 2FA, Sitzungen, Datenschutz und Kontolöschung unterliegen jeweils eigenen Prüfungen, die eine Sitzung voraussetzen.

<figure class="help-screenshot"><a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp"><img src="/screenshots/profile-settings-help-workflow-2026-10-14.webp" alt="Profilübersicht in vier Schritten: Profile, Avatar unter 2 MB, Change email und Abfrage des aktuellen Passworts." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Karten zeigen, wie Sie Profile öffnen, einen kleinen Avatar wählen, die E-Mail-Adresse ändern und das aktuelle Passwort eingeben. <a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Identität**. Prüfen Sie Namen, E-Mail-Adresse und Avatar des angemeldeten Kontos sowie Beitrittsmonat und Workspace-Anzahl.
2. Ändern Sie den Namen und wählen Sie **Speichern**. Ein Name, der nach dem Entfernen führender und nachgestellter Leerzeichen leer ist, wird nicht übermittelt. Bei Erfolg erscheint **Gespeichert — Ihr Name wurde aktualisiert.**
3. Wählen Sie zum Ersetzen des Avatars das Foto. Die Dateiauswahl im Browser akzeptiert PNG, JPEG, WebP oder GIF. Dateien über 2 MB weist der Client mit **Datei zu groß — Das Bild muss kleiner als 2 MB sein.** zurück.
4. Behandeln Sie die E-Mail-Änderung als Sicherheitsvorgang. Geben Sie die neue Adresse ein, bestätigen Sie Ihr aktuelles Passwort und geben Sie den sechsstelligen Code aus dem neuen Posteingang ein. Er gilt 10 Minuten und erlaubt 5 Versuche. Zwischen Codeanforderungen liegen 30 Sekunden Wartezeit. Bis zur Bestätigung bleibt die alte Adresse die Anmeldekennung. Reine OAuth-Konten müssen vor der E-Mail-Änderung ein Passwort festlegen.
5. Nutzen Sie **Passwort & 2FA** für Passwort und zweite Faktoren. Ein nur mit Google, GitHub oder Apple erstelltes Konto zeigt **Nicht festgelegt** und **Passwort festlegen**. Ein festgelegtes Passwort ergänzt die Anmeldung per E-Mail und Passwort.
6. Prüfen Sie nach einer Passwortänderung **Sitzungen**. Die Änderung erhält die Zugangsdaten des Aufrufers und widerruft sofort die anderer Browser und Mobilgeräte.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Seite Identity mit Full name, Save, bestätigter E-Mail-Adresse, Beitrittsdatum und Workspace-Anzahl." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Identitätskarte zeigt den gespeicherten Kontonamen über der bestätigten, schreibgeschützten E-Mail-Adresse und den Mitgliedschaftsangaben. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Wählen Sie die Oberflächensprache unter **Profil → Darstellung → Sprache**. Die Auswahl wird in diesem Browser gespeichert. Die Kontolöschung hat eine eigene Seite für kritische Aktionen und gehört nicht zu einer gewöhnlichen Profiländerung.

## Erwartetes Ergebnis

Nach jeder gespeicherten Änderung wird das Profil neu geladen und eine Erfolgsmeldung angezeigt. Identitätsänderungen gelten für das Konto in allen Workspaces. Sicherheitsvorgänge können den Kontoinhaber per E-Mail informieren und Zugangsdaten anderer Geräte widerrufen. Änderungen an Avatar oder Anzeigename ändern weder gespeicherte Dateien noch Workspace-Rollen.

## Weitere Anleitungen

- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)
- [Aktive Sitzungen prüfen](/account/sessions)
- [API-Schlüssel erstellen](/developers/api-key)
