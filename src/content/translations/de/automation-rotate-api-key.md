---
{
  "articleId": "hc-automation-rotate-api-key",
  "locale": "de",
  "revision": 1,
  "title": "Den API-Schlüssel einer Automation ersetzen",
  "summary": "Ersetzen Sie Automation-Zugangsdaten ohne Ausfall. Testen Sie das neue Geheimnis und widerrufen Sie den alten API-Schlüssel, damit weitere Anfragen den richtigen Zugriff nutzen.",
  "category": "integrations",
  "articleSlug": "automation-rotate-api-key",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts quellengeprüft. API-Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung. Korrektur am 2026-10-22 lokal anhand von apps/web/src/lib/api-keys.ts (emptyDraft und draftFromKey), apps/web/src/lib/api-keys.test.ts, apps/web/src/pages/profile/api.tsx, apps/web/src/pages/profile/shared.tsx geprüft: Profilnavigation, leere duplizierte Nutzungsgrenzen und Standard „Läuft nie ab“ bestätigt. Historische Abbildung visuell geprüft, ihre Grenzen unten erläutert. Keine Produktionsanfragen.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "API-Schlüssel einer Automation ersetzen",
    "Zapier- und n8n-Automation",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "74f0fe8c37f3f05765dd83dcf0b6f95da7a92add1e03e4e9e1531e09949835f6"
}
---
Lassen Sie alte und neue API-Zugangsdaten während der Rotation nur für den Ersatztest gleichzeitig gültig. dosya-API-Schlüssel lassen sich nicht bearbeiten. Das vollständige `dos_…`-Geheimnis erscheint nur einmal. Speichern Sie es direkt im verschlüsselten Zugangsdatenfeld der Automation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" alt="Historische API-Schlüsselrotation in vier Schritten. Sie nennt Settings und deutet kopierte Grenzen an. Aktuell: Profil → API-Schlüssel; Einstellungen duplizieren lässt Nutzungsgrenzen leer und setzt Läuft nie ab." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die historische Abbildung nennt Settings und deutet kopierte Nutzungsgrenzen an. Folgen Sie den aktuellen Schritten: **Profil → API-Schlüssel** öffnen, nach **Einstellungen duplizieren** Nutzungsgrenzen und Gültigkeit ausdrücklich wieder setzen. Abschließend alte Zugangsdaten widerrufen und den Ersatz prüfen. <a class="workflow-map-full" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel** und klappen Sie den Automation-API-Schlüssel auf. Notieren Sie **Berechtigung**, **Protokolle**, **Bereich**, Gültigkeit, IP-Zulassungsliste und aktive Zeiten.
2. Wählen Sie **Einstellungen duplizieren** und einen eigenen Ersatznamen. Prüfen Sie vorausgefüllte Berechtigung, Protokolle, Bereich, IP-Bereiche und aktive Zeiten. Nutzungsgrenzen sind zunächst leer, Gültigkeit ist **Läuft nie ab**. Setzen Sie beides vor Erstellung wie gewünscht. Begrenzen Sie Zugriff bei geringerem Bedarf.
3. Kopieren Sie die neu erstellten Zugangsdaten vor Schließen des Dialogs **Neuer Schlüssel: _Name_**. dosya kann das Geheimnis nicht erneut zeigen.
4. Ersetzen Sie die Zugangsdaten in Zapier, n8n oder dem aufrufenden System. Prüfen Sie eine zum Umfang passende Leseabfrage oder einen Upload auf Erfolg.
5. Vergleichen Sie in der Liste **Zuletzt verwendet**. Bestätigen Sie, dass der Ersatz den Test ausführte, nicht ein Cache-Ergebnis.
6. Klappen Sie die alte Zeile auf. Wählen Sie **Widerrufen**, bestätigen Sie das endgültige Löschen und führen Sie dieselbe Automation erneut aus. So prüfen Sie, dass nur der neue API-Schlüssel funktioniert.

Nach dem Leeren des Cache-Eintrags wird ein widerrufener API-Schlüssel sofort abgelehnt. Die Oberfläche bestätigt **Schlüssel widerrufen** und warnt, dass weitere Nutzung abgewiesen wird. Ein Free-Konto darf 3 API-Schlüssel haben, jedes Konto höchstens 20. Widerrufen Sie bei erreichter Grenze zuerst ungenutzte Zugangsdaten. Der Widerruf von `wp_site` trennt auch die WordPress-Website. Ersetzen Sie diese Zugangsdaten stattdessen über die Website-Verbindung.

## Erwartetes Ergebnis

Die Ersatzzeile hat die gewünschten Beschränkungen. Die Produktionsautomation nutzt das neu gespeicherte Geheimnis erfolgreich. Anfragen mit den alten Zugangsdaten werden bei der Authentifizierung abgelehnt. Bewahren Sie das neue Geheimnis im Zugangsdaten-Speicher der Automation auf, nicht in Aufgabennotiz oder Durchlaufprotokoll.

## Weitere Anleitungen

- [Zapier verbinden](/integrations/zapier)
- [n8n verbinden](/integrations/n8n-connect)
