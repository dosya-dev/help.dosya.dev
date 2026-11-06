---
{
  "articleId": "hc-mobile-choose-correct-account",
  "locale": "de",
  "revision": 1,
  "title": "Das richtige Konto auf dem Mobilgerät wählen",
  "summary": "Prüfen Sie die E-Mail-Adresse des angemeldeten Kontos und den aktiven Workspace. Wechseln Sie Konten sicher, ohne alte Cache-Dateien, Sicherungszustände oder Push-Zuordnungen mitzunehmen.",
  "category": "account",
  "articleSlug": "mobile-choose-correct-account",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/profile.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts und Workspace-Store-Tests geprüft. Kein produktiver Kontowechsel durchgeführt.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "richtiges mobiles Konto wählen",
    "Mobile Einrichtung und Berechtigungsdetails",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6105c55d4f89082379e031b5d2d004571e12cfbaa7b72085b94f40d9203ea026"
}
---
Dosya Mobile erlaubt jeweils die Anmeldung bei einem Konto. Prüfen Sie die Kontokarte und den Workspace-Kontext vor Uploads, privaten Mitteilungen oder Sicherungseinstellungen.

<figure class="help-screenshot"><a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp" alt="Mobile Kontoprüfung: E-Mail unter Settings, Workspace-Auswahl und erneute Anmeldung bei falscher Identität." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Identität, bevor Sie den Ziel-Workspace für Uploads und Sicherungsaktivitäten wählen. <a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Einstellungen**. Die obere Kontokarte zeigt den aktuellen Namen und die E-Mail-Adresse. Öffnen Sie über diese Karte **Profil** für dieselbe Identität.
2. Wählen Sie unter **Workspace** die Ansicht **Meine Workspaces**. Die Ansicht dient nur zum Lesen und zeigt je Workspace die Rolle **Inhaber**, **Admin**, **Mitglied** oder **Betrachter** und das Beitrittsdatum.
3. Kehren Sie zu einem Tab zurück und prüfen Sie den Workspace-Namen im Kopfbereich. Tippen Sie darauf, um **Ihre Workspaces** zu öffnen, und wählen Sie den gewünschten Workspace. Er wird für spätere Starts sicher gespeichert.
4. Bei falscher E-Mail kehren Sie zu **Einstellungen** zurück und wählen **Abmelden**. Es gibt keine Kontoauswahl innerhalb der Sitzung, die Identitäten ohne Abmeldung wechselt.
5. Wählen Sie unter **Willkommen zurück** die Aktion **Mit Google fortfahren**, **Mit Apple anmelden**, **Mit GitHub fortfahren** oder geben Sie die richtige **E-Mail** und das **Passwort** ein. **Zuletzt verwendet** zeigt die zuletzt erfolgreiche Methode dieses Geräts. Es belegt nicht das gewählte Anbieterkonto.
6. Prüfen Sie nach der Authentifizierung und gegebenenfalls der Bestätigung des zweiten Faktors erneut Kontokarte und Workspace-Liste, bevor Sie Sicherungen fortsetzen oder Dateien öffnen.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-Verfügbarkeit als Referenz mit Konto- und Workspace-Identitätsprüfung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Installieren Sie über die gepflegte Mobilseite, bevor Sie die angemeldete Identität prüfen. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Workspace- und Kontowechsel wirken unterschiedlich. Bei einem Workspace-Wechsel bleibt die Sitzung bestehen und die App zeigt zwei Sekunden lang **Workspace wird gewechselt…**. Die Anmeldung bei einem anderen Konto löscht sofort den Abfragecache des vorherigen Kontos. Danach werden aktiver Workspace, Upload-Warteschlange, Sicherungsverlauf/-einstellungen, Kontaktstatus, Audioverlauf, Vault-Sitzung, Cache-Bytes und iOS-Dateianbieter-Verknüpfung entfernt.

## Erwartetes Ergebnis

Die E-Mail-Adresse unter **Einstellungen**, die Einträge unter **Meine Workspaces** und der Workspace im Kopfbereich gehören zur gewünschten Identität. Neue Uploads und kontoweite Mitteilungen nutzen jetzt diese Sitzung.

## Fehlerbehebung

**Der Identitätsanbieter wählte das falsche Konto.** Melden Sie sich ab, öffnen Sie denselben Identitätsanbieter neu und nutzen Sie dessen Kontoauswahl. Dosya kann die Google-, Apple- oder GitHub-Auswahl nicht in seiner Oberfläche ändern.

**Ein Workspace fehlt.** Prüfen Sie zuerst die angemeldete E-Mail und laden Sie **Meine Workspaces** neu. **Workspaces ließen sich nicht laden.** mit **Erneut versuchen** weist auf einen Ladefehler hin. **Keine Workspaces** bedeutet, dass die API keine zurückgegeben hat.

**Nach Kontowechsel erscheinen kurz alte Inhalte.** Nutzen Sie die Ansicht nicht weiter und starten Sie die App neu. Antworten im Speicher werden gelöscht, bevor die neue Sitzung angezeigt wird. Dauerhaft gespeicherte Kontodaten werden danach bestmöglich entfernt.

## Weitere Anleitungen

- [Verifizierten mobilen Client installieren](/account/mobile-install)
- [Berechtigungen nach Kontowechsel prüfen](/account/mobile-permissions)
