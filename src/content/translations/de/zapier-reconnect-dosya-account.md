---
{
  "articleId": "hc-zapier-reconnect-dosya-account",
  "locale": "de",
  "revision": 1,
  "title": "dosya in Zapier neu verbinden",
  "summary": "Verbinden Sie Zapier mit gültigem dosya-API-Schlüssel mit Vollzugriff ohne Ordneranker neu. Prüfen Sie den Workspace-Zugriff vor Wiederholung gescheiterter Durchläufe.",
  "category": "integrations",
  "articleSlug": "zapier-reconnect-dosya-account",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/dropdowns/workspace.js, apps/zapier/test/authentication.test.js quellengeprüft. Zapier-Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "dosya-Konto in Zapier neu verbinden",
    "Zapier-Automation zuverlässig ausführen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "c14317b71252be8844c030ff980b2ae2f9ab8aafb5f6de39d939a960f7912426"
}
---
dosya wandelt einen API-Fehler `401` in einen Zapier-Fehler um, der zum erneuten Verbinden auffordert. Dafür benötigen Sie einen Ersatz-API-Schlüssel. Mit reinem Lesezugriff, reinem Uploadzugriff oder einem Ordneranker bleibt die Verbindung unvollständig oder scheitert beim Abonnieren oder REST-Aufruf.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" alt="Vier Schritte: betroffene Zaps erfassen, Workspace-API-Schlüssel mit Vollzugriff ohne Ordneranker erstellen, Verbindungstest bestehen und alle Zaps vor Widerruf erneut testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: betroffene Zaps erfassen, Workspace-API-Schlüssel mit Vollzugriff ohne Ordneranker erstellen, Verbindungstest bestehen und alle Zaps vor Widerruf erneut testen. <a class="workflow-map-full" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die betroffene Zapier-Verbindung und erfassen Sie die dazugehörigen Zaps. Öffnen Sie unter dem gewünschten dosya-Konto `https://app.dosya.dev/profile/api`.
2. Erstellen Sie einen neuen API-Schlüssel mit **Vollzugriff**. Setzen Sie keinen Ordneranker: Solche Zugangsdaten funktionieren nur über WebDAV oder S3; die Zapier-Integration nutzt REST.
3. Wenn Sie den Zugriff begrenzen müssen, binden Sie den API-Schlüssel an den benötigten Workspace. Kopieren Sie das Geheimnis bei der Erstellung in das Zapier-Feld **dosya API key**, nicht in eine Zap-Eingabe.
4. Führen Sie den Verbindungstest aus. Ohne Vollzugriff erscheint **This key has “<scope>” scope… Create a full-scope key and reconnect.**. Mit Ordneranker fordert die Meldung Vollzugriff ohne Ordneranker.
5. Testen Sie bei jedem Auslöser die Workspace-Auswahl und eine reine Leseabfrage, bevor Sie Schreibaktionen aktivieren. Gebundene Zugangsdaten sollten den Ziel-Workspace anzeigen und andere Workspaces ablehnen.
6. Widerrufen Sie die alten Zugangsdaten erst, wenn alle abhängigen Zaps die neue Verbindung nutzen. Beobachten Sie das erste Live-Ereignis oder die kontrollierte Aktion. Sichern Sie jeden anderen Status als Erfolg.

Als Verbindung zeigt die Integration die von `/api/me` gelieferte dosya-E-Mail-Adresse. Prüfen Sie damit das Konto. Den tatsächlichen Workspace-Umfang prüfen Sie zusätzlich über die Workspace-Auswahl oder eine Ablehnung wegen der Workspace-Bindung.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referenz zum Neuverbinden von dosya in Zapier: Übersichtsseite der dosya-Zapier-Integration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Neuverbinden von dosya in Zapier: Übersichtsseite der dosya-Zapier-Integration. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Zapier authentifiziert das gewünschte dosya-Konto mit Vollzugriff und erreicht den Ziel-Workspace. Vor Widerruf der alten Zugangsdaten wurden bestehende Zaps erneut getestet. So legt die Schlüsselrotation keinen Webhook- oder Schreibschritt unbemerkt still.

## Weitere Anleitungen

- [dosya mit Zapier verbinden](/integrations/zapier)
- [Zapier-Fehler beheben](/troubleshooting/zapier)
