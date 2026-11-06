---
{
  "articleId": "hc-notifications-preference-save-error",
  "locale": "de",
  "revision": 1,
  "title": "Speicherfehler bei Benachrichtigungseinstellungen beheben",
  "summary": "Beheben Sie „Nicht gespeichert.“, indem Sie eine Einstellung erneut ändern, die angemeldete Sitzung prüfen und den Wert nach erneutem Serverabruf bestätigen.",
  "category": "account",
  "articleSlug": "notifications-preference-save-error",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal im Quelltext anhand von apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/groups.ts und Tests zu Einstellungsfehlern geprüft. Keine produktive Kontoeinstellung wurde geschrieben.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "Speicherfehler bei Benachrichtigungseinstellungen",
    "Einstellungen zur Benachrichtigungszustellung",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "77a62530a5016bb41ca937a9c0a8b3674a6e2ee3c2a77aa54edc65008c557cb3"
}
---
Die Einstellung ist erst nach einem erfolgreichen authentifizierten PUT gespeichert. Die genaue mobile Ersatzmeldung lautet **Speichern nicht möglich. Versuchen Sie es erneut.** Die Meldung im Web trägt den Titel **Nicht gespeichert.**

<figure class="help-screenshot"><a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp" alt="Schritte bei Benachrichtigungs-Speicherfehler: Laden, authentifizierte Teiländerung, Zurücksetzen, neuer Abruf und Push-Registrierung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der nach erneutem Öffnen verbleibende Wert ist die vom Server bestätigte Einstellung. <a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie das angemeldete Konto und öffnen Sie die Benachrichtigungseinstellungen neu. Bei **Benachrichtigungseinstellungen konnten nicht geladen werden.** wählen Sie vor dem Bearbeiten **Wiederholen**.
2. Ändern Sie einen Schalter. Nutzen Sie keinen API-Schlüssel. `/api/me/notifications` verlangt eine Sitzung, da Kontoverhalten statt Dateizugriff geändert wird.
3. Springt der Wert zurück, stellen Sie die Verbindung wieder her und prüfen Sie die Gültigkeit der Sitzung. Versuchen Sie denselben Schalter dann einmal erneut.
4. Verlassen Sie die Ansicht und öffnen Sie sie erneut. GET liefert den wirksamen Serverzustand aller 14 Gruppen, untergeordneten Zusatzschalter und drei Kanäle.
5. Prüfen Sie bei Push-Fehlern gesondert die Betriebssystemberechtigung und die Unterstützung auf einem echten Gerät. Ein nativer Registrierungsfehler kann nach erfolgreichem Speichern des Kontokanals auftreten.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profil zur Prüfung einer vom Server bestätigten Benachrichtigungseinstellung nach erneutem Versuch." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie nach Behebung des Speicherfehlers die Einstellung des angemeldeten Kontos erneut. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Endpunkt ignoriert unbekannte Einstellungsschlüssel. Er bündelt gültige Zeilen für Einstellungen und Kanäle und protokolliert eine Profiländerung im Audit-Protokoll. Fehlen gespeicherte Zeilen, gelten die dokumentierten Vorgaben. Ein neu geladener Wert kann daher eine Vorgabe statt eines Datenbankeintrags sein. Er bestimmt trotzdem die Zustellung.

## Erwartetes Ergebnis

Der geänderte Schalter behält nach dem Neuladen der Einstellungen seinen Wert und steuert spätere zulässige Benachrichtigungen. Dateien, Freigaben, Workspace-Rollen und bestehende Posteingangseinträge bleiben beim Speichern unverändert.

## Fehlerbehebung

**Der Ladefehler bleibt.** Melden Sie sich neu an oder prüfen Sie die API-Verbindung. Wählen Sie dann **Wiederholen**. Die Bearbeitung ist erst nach Eintreffen der Serverliste möglich.

**Die Meldung nennt einen konkreten Serverfehler.** Beheben Sie zuerst diese Ursache. Mobil erscheint `Error.message` statt der allgemeinen Ersatzmeldung.

**Nur Push scheitert weiter.** Ohne Plattform-Token genügt die gespeicherte Kontoeinstellung nicht. Korrigieren Sie die OS-Berechtigung. Schalten Sie Push auf einem echten Gerät mit konfigurierter App-Version erneut um.

## Weitere Anleitungen

- [Benachrichtigungseinstellungen von Anfang an bearbeiten](/account/notification-preferences)
- [Sicherheitsbenachrichtigungen prüfen](/account/security-notifications)
