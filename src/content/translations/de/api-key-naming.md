---
{
  "articleId": "hc-api-key-naming",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Schlüssel nach Verantwortlichem und Zweck benennen",
  "summary": "Benennen Sie einen API-Schlüssel mit höchstens 64 Zeichen nach Client und Zweck. Ersetzen Sie die Zugangsdaten in sicherer Reihenfolge, wenn die Beschriftung geändert werden muss.",
  "category": "developers",
  "articleSlug": "api-key-naming",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/lib/api-key-limits.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API-Schlüssel benennen",
    "API-Schlüsselaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "b50f196712df3a7b903dab95e4fdf50bc4bd2be57b734fb95c94ea2fefd09774"
}
---
Der Name eines API-Schlüssels ist eine durchsuchbare Beschriftung neben den Zugangsdaten. dosya zerlegt ihn nicht in Verantwortlichen, Umgebung oder Zweck. Doppelte Namen sind erlaubt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" alt="Vier Schritte: ein Schema für Client und Zweck wählen, höchstens 64 Zeichen eingeben, die verdeckte Zeile per Suche finden und bei falscher Beschriftung den API-Schlüssel ersetzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: ein Schema für Client und Zweck wählen, höchstens 64 Zeichen eingeben, die verdeckte Zeile per Suche finden und bei falscher Beschriftung den API-Schlüssel ersetzen. <a class="workflow-map-full" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ein brauchbares Namensschema wählen

Unter **Profil → API-Schlüssel** fragt der Dialog **Neuer API-Schlüssel** nach **Verwendungszweck** und schlägt **z. B. rclone-Sicherung** vor. Praktisch sind `client-environment-owner` oder `client-purpose`, etwa `rclone-prod-ops`. Das ist eine organisatorische Wahl, kein vom Server erzwungenes Format.

## Schritte

1. Bestimmen Sie die eine Anwendung, Umgebung und verantwortliche Person oder das Team für diese Zugangsdaten.
2. Bilden Sie einen kurzen Namen mit den unterscheidenden Angaben. Verwenden Sie keine Geheimnisse, Kundendaten oder vorübergehenden Ticketnummern.
3. Tragen Sie ihn unter **Verwendungszweck** ein und bleiben Sie bei höchstens 64 Zeichen.
4. Wählen Sie Berechtigung und Einschränkungen. Wählen Sie **Schlüssel erstellen** und speichern Sie den einmaligen Wert `dos_…` getrennt von seinem Namen.
5. Prüfen Sie in der Tabelle über **Namen oder Präfix suchen**, ob die neue Zeile eindeutig auffindbar ist.
6. Wird der Name später falsch, duplizieren Sie die Einstellungen in einen richtig benannten Ersatz, stellen Sie den Client um und widerrufen Sie den alten API-Schlüssel.

## Prüfung und Identität

Die genauen API-Fehler sind `Name is required` und `Name must be 64 characters or less`. Der Webhinweis lautet **Nur eine Beschriftung zum späteren Wiedererkennen.** Der Name ist kein Anmeldewert und muss nicht eindeutig sein.

Die Liste zeigt einen verdeckten Fingerabdruck. Sie lässt sich nach Namen oder gespeichertem Präfix durchsuchen. Bestehende Namen sind nicht bearbeitbar. Ersatz erzeugt ein anderes Geheimnis. Widerrufen Sie daher erst, wenn der Client umgestellt ist.

Ein Konto darf höchstens 20 API-Schlüssel haben, im Free-Tarif 3. Ungültig gewordene Einträge zählen bis zum Löschen weiter.

## Erwartetes Ergebnis

Name und verdeckter Fingerabdruck machen die Zeile erkennbar, ohne Zugangsdaten offenzulegen. Verantwortliche können sie vor Rotation oder Widerruf einem Client zuordnen.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur Benennung von API-Schlüsseln: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Benennung von API-Schlüsseln: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen](/developers/api-key)
- [Berechtigung wählen](/developers/api-key-scopes)
