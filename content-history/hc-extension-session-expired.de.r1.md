---
{
  "articleId": "hc-extension-session-expired",
  "locale": "de",
  "revision": 1,
  "title": "Bei abgelaufener Browsersitzung neu bei Save to dosya anmelden",
  "summary": "Melden Sie sich nach gescheiterter Token-Erneuerung neu an. Stellen Sie das Ziel wieder her und wiederholen Sie die Zeile mit dem Status Signed out, ohne lokale Aufnahmen zu verwerfen.",
  "category": "extension",
  "articleSlug": "extension-session-expired",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/lib/api/client.ts, apps/extension/src/lib/auth/refresh.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/entrypoints/popup/components/SignedOut.tsx, apps/web/src/pages/connect/extension.tsx geprüft. Produktivverhalten zu „Bei abgelaufener Browsersitzung neu bei Save to dosya anmelden“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "Erweiterungssitzung abgelaufen",
    "Fehlerbehebungsdetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "9788e478399dbeb2c2bbe328ab6ea4a7b6b86c6c1a35b547f11ecec974c56477"
}
---
Die Erweiterung wiederholt eine Anfrage nach der Erneuerung eines abgelaufenen Zugriffstokens. Wird die Erneuerung selbst abgelehnt, werden gespeicherte Tokens gelöscht und das Popup kehrt zu **Sign in with dosya** zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" alt="Vier Felder: Signed out erkennen, Sign in with dosya wählen, Account und Saving to wiederherstellen und Originalzeile wiederholen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Stellen Sie die Anmeldung wieder her, ohne die gescheiterte Aufnahme zu verwerfen. Nutzen Sie dann Retry now an dieser bestehenden Zeile. <a class="workflow-map-full" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Unterscheiden Sie im Popup den Abmeldebildschirm oder den Status **Signed out** von vorübergehenden Zuständen wie **Waiting for network**.
2. Wählen Sie **Sign in with dosya**. Der Browser öffnet die normale Dosya-Anmeldung. Passwörter, Passkeys und Zwei-Faktor-Prüfungen bleiben auf der Dosya-Seite.
3. Prüfen Sie unter **Verbindung von „In dosya speichern“ für `<browser>`** die Fähigkeiten zum Speichern, Ordnererstellen und Freigeben einzelner Dateien. Wählen Sie **Zulassen**.
4. Prüfen Sie im Popup die Konto-E-Mail und das Ziel **Saving to**. Die Erweiterung kann keine Dateien löschen, umbenennen oder verschieben und keine Konto-, Team- oder Abrechnungseinstellungen verwalten.
5. Wählen Sie an der ursprünglichen Fehlerzeile **Retry now**. Eine Zeile mit dem früheren Fehler **Signed out** wird nicht allein durch die erfolgreiche Anmeldung automatisch fortgesetzt.
6. Prüfen Sie über die fertige Zeile eine Datei im richtigen Ziel, bevor Sie andere lokale Zustandsdaten löschen.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Autorisierungsseite Connect Save to dosya mit Allow, Cancel und eingeschränkten Erweiterungsfähigkeiten." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Die normale Dosya-Anmeldung wird vor der Bestätigung der beschränkten Browser-Erweiterungsautorisierung abgeschlossen. <a href="/screenshots/extension-consent-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Popup zeigt das richtige Konto und Ziel. Die ursprüngliche Fehlerzeile wird nach Auswahl von **Retry now** abgeschlossen. Dafür müssen Sie keine Gültigkeitsdauer der Sitzung kennen. Eine Aktion **Reconnect** gibt es nicht.

Melden Sie sich nicht ausdrücklich zur Fehlerdiagnose ab. Das löscht Tokens, Zieleinstellungen, Caches, Daten offener Anmeldevorgänge, Warteschlangenzeilen und aufgenommene Datenobjekte. Hochgeladene Dateien bleiben in Dosya.

## Verwandte Anleitungen

- [Browser-Erweiterung neu verbinden](/extension/extension-reconnect)
- [Erweiterungsberechtigungen prüfen](/extension/extension-permissions)
