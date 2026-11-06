---
{
  "articleId": "hc-n8n-test-dosya-credential",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Zugangsdaten für n8n testen",
  "summary": "Erstellen und testen Sie dosya-API-Zugangsdaten mit Vollzugriff ohne Ordneranker in n8n. Unterscheiden Sie Umfangsfehler und bestätigen Sie Konto und Workspace-Zugriff.",
  "category": "integrations",
  "articleSlug": "n8n-test-dosya-credential",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts, apps/web/src/components/api-keys/create-key-dialog.tsx quellengeprüft. n8n-Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n dosya-Zugangsdaten testen",
    "n8n-Operationen im Dateiablauf",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "9644675e69bb8f452ebd21b4924e1754f8e9d01be59e287f12d5b2580d4626ef"
}
---
n8n-Zugangsdaten speichern das eine Geheimnisfeld **API Key** und senden es als Bearer-Token an `https://api.dosya.dev`. Der Test ruft `GET /api/me` auf. Trotz erfolgreicher HTTP-Antwort kann die Testregel Zugangsdaten mit reinem Lesezugriff ablehnen.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" alt="Vier Schritte: n8n-API-Schlüssel erstellen, einmaliges Geheimnis kopieren, dosya.dev-API-Zugangsdaten testen und die Workspace-Liste prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: n8n-API-Schlüssel erstellen, einmaliges Geheimnis kopieren, dosya.dev-API-Zugangsdaten testen und die Workspace-Liste prüfen. <a class="workflow-map-full" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in dosya **Profil → API-Schlüssel** → **API-Schlüssel erstellen**. Benennen Sie die Zugangsdaten nach dieser n8n-Instanz.
2. Wählen Sie **Vollzugriff**, erlauben Sie REST/API und lassen Sie den Ordneranker leer. Binden Sie an einen Workspace, wenn andere Mitgliedschaften des Schlüsselinhabers unerreichbar bleiben sollen.
3. Erstellen und kopieren Sie das vollständige Geheimnis einmalig. Geben Sie nicht Ihr dosya-Passwort in n8n ein.
4. Erstellen Sie in n8n-Zugangsdaten **dosya.dev API**, fügen Sie das Geheimnis unter **API Key** ein und führen Sie **Test connection** aus.
5. Werten Sie **This key is read-only. Uploads, folders and share links need a key with Full access scope.** für diesen Community-Node als gescheiterten Test, auch wenn `/api/me` lesbar war.
6. Fügen Sie einen dosya-Node hinzu. Wählen Sie die Zugangsdaten und öffnen Sie die Workspace-Liste. Bestätigen Sie den gewünschten Workspace vor Speichern des Produktionsdateiablaufs.

Der authentifizierte Test `/api/me` ist mit reinem Upload-Zugriff nicht erfolgreich. Ein Ordneranker eignet sich nicht für diesen REST-Node. `403` fordert deshalb Ersatz ohne Ordneranker. Widerruf oder Gültigkeitsende macht spätere Anfragen ungültig, auch wenn n8n die Zugangsdaten weiter speichert.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referenz zum Testen von dosya-Zugangsdaten in n8n: Übersichtsseite der dosya-n8n-Integration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Testen von dosya-Zugangsdaten in n8n: Übersichtsseite der dosya-n8n-Integration. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

n8n nimmt die Zugangsdaten an und der dosya-Node kann den ausgewählten Workspace laden. Schreibaktionen bleiben durch Workspace-Bindung und Mitgliedsberechtigungen begrenzt. Die Oberfläche zeigt das Geheimnis weiterhin verdeckt.

**dosya.dev did not accept the API key** bedeutet falsch geschrieben, abgelaufen oder widerrufen. Eine Umfangsmeldung braucht neue API-Zugangsdaten mit Vollzugriff. Nur den n8n-Zugangsdaten-Namen zu ändern, ändert keine Befugnis.

## Weitere Anleitungen

- [dosya mit n8n verbinden](/integrations/n8n-connect)
- [n8n-Dateiablauf erstellen](/integrations/n8n-workflow)
