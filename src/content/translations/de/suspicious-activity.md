---
{
  "articleId": "hc-suspicious-activity",
  "locale": "de",
  "revision": 1,
  "title": "Auf verdächtige Kontoaktivitäten reagieren",
  "summary": "Begrenzen Sie unbekannte Anmeldungen oder Kontoänderungen: E-Mail absichern, Passwort ändern, Sitzungen und API-Schlüssel widerrufen, Aktivitäten prüfen und Support kontaktieren.",
  "category": "account",
  "articleSlug": "suspicious-activity",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Passwort-, Sitzungs-, API-Schlüssel-, Workspace-Aktivitäts- und private Support-Steuerungen am 2026-10-12 anhand der lokalen aktuellen App und zugehöriger automatisierter Tests geprüft. Dieser Weg dient der Eindämmung, garantiert keine forensische Vollständigkeit. Bild und wiederholte Texte anhand bestehender Aufgabenanweisungen und des Screenshotgegenstands dieser Anleitung geprüft. Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert. Eng begrenzte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts und src/pages/contact.astro geprüft. Cache-Verteilung und gegebenenfalls Erhalt der mit dem Aufrufer verknüpften Zugangsdaten präzisiert, Webwiderruf und Kontaktanweisungen im abgemeldeten Zustand angeglichen sowie das TOTP-Fenster mit drei Zeitschritten von der tolerierten Uhrzeitabweichung unterschieden. Bestehendes Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Umfang. Keine Aktion an einem produktiven Konto durchgeführt.",
  "related": [
    "hc-sessions",
    "hc-api-key",
    "hc-workspace-activity",
    "hc-contact-support"
  ],
  "keywords": [
    "verdächtige Aktivitäten",
    "kompromittiertes Konto",
    "verlorenes Gerät",
    "Sitzung widerrufen",
    "API-Schlüssel ersetzen",
    "Sicherheitsvorfall"
  ],
  "sourceRevision": 3,
  "sourceHash": "e1097eb6903dc69f2f57cdeeeab9931bdc7ffcc2d459b334d2db03c0e0cdcd11"
}
---
Sind Anmeldung, Passwortzurücksetzungsnachricht, API-Aktion oder Workspace-Änderung unbekannt, sichern Sie das Konto auf einem vertrauenswürdigen Gerät. Bewahren Sie hilfreiche Details auf, ohne die Eindämmung zu verzögern oder Geheimnisse offenzulegen.

## Bevor Sie beginnen

- Nutzen Sie ein vertrautes Gerät und sichern Sie das mit Dosya verknüpfte E-Mail-Konto.
- Notieren Sie Zeitpunkt, sichtbare Aktion und betroffenen Workspace oder betroffene Ressource. Kopieren Sie keine Passwörter, Einmalcodes, Notfallcodes, API-Schlüsselgeheimnisse oder privaten Links.
- Können Sie sich nicht anmelden, nutzen Sie zuerst die Anleitungen zur Passwort- und Zweitfaktorwiederherstellung.

## Schritte: Konto absichern

1. Ändern Sie das Dosya-Passwort unter **Profil → Passwort & 2FA**. Ist der Zugriff gesperrt, fordern Sie eine Passwortzurücksetzung an.
2. Prüfen Sie, ob Zwei-Faktor-Authentifizierung aktiv ist. Ersetzen Sie möglicherweise offengelegte Notfallcodes.
3. Öffnen Sie **Profil → Sitzungen** und ermitteln Sie **Aktuell**. Die Webseite bietet keinen Einzelwiderruf. Nutzen Sie **Alle anderen Sitzungen beenden**, um andere Zugangsdaten zu beenden. Der Aufrufer und direkt verknüpfte lokale Zugangsdaten bleiben erhalten. Aktualisieren Sie nach abgeschlossener Cache-Invalidierung die Liste. Prüfen Sie die Ablehnung nach Möglichkeit mit einer neuen authentifizierten Anfrage auf einem anderen Gerät unter Ihrer Kontrolle.
4. Öffnen Sie **Profil → API-Schlüssel**. Widerrufen Sie zuerst unbekannte oder möglicherweise offengelegte API-Schlüssel, auch auf verlorenen Geräten gespeicherte. Erstellen Sie Ersatz nur für weiter vertrauenswürdige Integrationen. API-Autorisierungscaches können alte Zugriffsfreigaben bis zum Abschluss der Invalidierung kurzzeitig beibehalten.
5. Prüfen Sie verbundene Integrationen und KI-Apps. Trennen Sie unbekannte Verbindungen.
6. Öffnen Sie in jedem wichtigen Workspace **Aktivität** und filtern Sie nach relevantem Zeitpunkt, Mitglied und Aktion.
7. Prüfen Sie Mitglieder, Einladungslinks, Freigabelinks und Dateianfragen auf unerwarteten Zugriff.
8. Kontaktieren Sie bei unklarer Quelle oder Auswirkung den Support vertraulich mit geschwärzten Nachweisen.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Aktive Dosya-Sitzungen mit aktuellem und anderen angemeldeten Geräten sowie Steuerungen zur Prüfung des Kontozugriffs." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie zuerst angemeldete Geräte und widerrufen Sie unbekannte Sitzungen. Der Sitzungswiderruf ersetzt keine API-Schlüsselrotation. <a href="/screenshots/sessions-review-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Dosya-API-Schlüsselliste mit benannten Zugangsdaten und Steuerungen zum Prüfen und Widerrufen programmatischer Zugriffe." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie API-Schlüssel separat. Widerrufen und ersetzen Sie alle Zugangsdaten, die vom betroffenen Gerät oder Dienst kopiert worden sein könnten. <a href="/screenshots/api-key-listed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach abgeschlossener Cache-Invalidierung autorisieren widerrufene Sitzungen und Zugangsdaten keine neuen Anfragen mehr. Passwortanmeldungen erfordern das neue Passwort und weiterhin den eingerichteten zweiten Faktor. Verknüpfte OAuth-Methoden bleiben separat. Workspace-Aktivität und aktueller Ressourcenstand liefern eine begrenzte Sicht auf aufgezeichnete Aktionen für den Supportfall.

## Grenzen der Maßnahmen und Untersuchung

- Sitzungswiderruf widerruft keine API-Schlüssel. API-Schlüsselwiderruf beendet keine Browsersitzungen.
- Passwortänderungen machen abgeschlossene Datei-, Link-, Mitglieder- oder Einstellungsänderungen nicht rückgängig.
- Das Aktivitätsprotokoll erfasst unterstützte Ereignisse und Metadaten. Es untersucht keine Dateiinhalte und garantiert keine forensische Vollständigkeit.
- IP-Geolokalisierung kann VPN, Proxy, Mobilfunknetz oder Unternehmensgateway abbilden.
- Für Vault-Verschlüsselungsschlüssel und Entsperrstatus gelten eigene Wiederherstellungs- und Vernichtungsgrenzen.
- Veröffentlichen Sie niemals Vorfallsnachweise mit privaten URLs, IP-Adressen oder Kontokennungen.

## Fehlerbehebung

**Ich habe keinen Kontozugriff.** Sichern Sie das E-Mail-Postfach, setzen Sie das Passwort zurück und nutzen Sie bei aktiver App-2FA einen aufbewahrten Notfallcode.

**Ich habe ein Gerät verloren.** Widerrufen Sie auf einem vertrauenswürdigen Gerät andere Sitzungen und möglicherweise offengelegte API-Schlüssel vom verlorenen Gerät. Trennen Sie unbekannte Integrationen und prüfen Sie jüngste Workspace-Aktivitäten. Prüfen Sie, ob die Zugangsdaten in der neu geladenen Liste fehlen. Ein Test am verlorenen Gerät ist nicht nötig.

**Ein unbekanntes Mitglied ist beigetreten.** Widerrufen Sie aktive Einladungslinks, entfernen Sie das Mitglied, prüfen Sie Rollen- und Ordneränderungen und bewahren Sie Aktivitätszeitstempel auf.

**Dateien oder Einstellungen wurden geändert.** Nutzen Sie passende Wiederherstellungs- oder Verwaltungswege. Das Aktivitätsprotokoll macht Änderungen nicht selbst rückgängig.

**Der Support benötigt Nachweise.** Nennen Sie über den [privaten Support](https://app.dosya.dev/support) ungefähren Zeitpunkt, Konto-E-Mail, Workspace-Namen, Aktion, Ergebnis und vorhandene Anfrage- oder Sitzungs-ID. Halten Sie alle Geheimnisse aus dem Ticket heraus.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [API-Schlüssel verwalten](/developers/api-key)
- [Workspace-Aktivitäten und Auditdetails lesen](/workspaces/activity)
- [Support mit hilfreichen Angaben kontaktieren](/troubleshooting/contact-support)
