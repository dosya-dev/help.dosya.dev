---
{
  "articleId": "hc-cloud-import-connect",
  "locale": "de",
  "revision": 1,
  "title": "Ein Cloud-Konto für Importe verbinden",
  "summary": "Verbinden Sie Google Drive, OneDrive oder Dropbox über OAuth. Prüfen Sie die zurückgegebene Identität und beheben Sie die angezeigten Callback-Fehler.",
  "category": "integrations",
  "articleSlug": "connect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/cloud-connect-notice.tsx, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts, apps/api/src/pages/api/cloud/providers.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-import-google-drive",
    "hc-import-onedrive",
    "hc-import-dropbox",
    "hc-cloud-import-disconnect"
  ],
  "keywords": [
    "Cloud-Konto verbinden",
    "Google Drive Verbindung",
    "OneDrive Verbindung",
    "Dropbox Verbindung",
    "OAuth-Import",
    "Verbundene Konten",
    "Dateiübertragung"
  ],
  "sourceRevision": 6,
  "sourceHash": "e79c134b45df8f4ccaa4195a007bda1f9bdb028a93b89367ea66e6dc0eff2a19"
}
---
Starten Sie die Verbindung auf der dosya-Integrationsseite. So erstellt der Server eine signierte, an die Sitzung gebundene OAuth-Anfrage. Der Dienst erlaubt Lesezugriff für den Import. dosya fordert weder Ihr Dienstpasswort noch ein Zugriffstoken zum Einfügen an.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" alt="Verbinden Sie das gewünschte Dienstkonto. Prüfen Sie E-Mail-Adresse und angefragten Lesezugriff vor der Zustimmung. Bestätigen Sie dieselbe Adresse unter Verbundene Konten. Öffnen Sie für das verbundene Konto die Importauswahl und prüfen Sie ein bekanntes Element." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verbinden Sie das gewünschte Dienstkonto. Prüfen Sie E-Mail-Adresse und angefragten Lesezugriff vor der Zustimmung. Bestätigen Sie dieselbe Adresse unter Verbundene Konten. Öffnen Sie für das verbundene Konto die Importauswahl und prüfen Sie ein bekanntes Element. <a class="workflow-map-full" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich im Browser bei dosya an. Öffnen Sie **Integrationen** und wählen Sie bei einem eingerichteten Dienst **Konto verbinden**.
2. Prüfen Sie bei Google Drive, OneDrive oder Dropbox die angemeldete E-Mail-Adresse und den angefragten Lesezugriff, bevor Sie dosya zustimmen.
3. Suchen Sie nach der Rückkehr zur Dienstseite dieselbe Adresse unter **Verbundene Konten**. Die Kontozeile bestätigt die erfolgreiche Verbindung.
4. Starten Sie bei **Verbindung abgebrochen.**, **Der Anmeldeversuch ist nicht mehr gültig.**, **Der Anbieter hat die Anmeldung abgelehnt.**, **Das Konto ließ sich nicht speichern.** die Verbindung erneut von dosya aus.
5. Wählen Sie **Importieren** beim neuen Konto. Suchen Sie eine unkritische Datei oder einen Ordner und prüfen Sie, ob die Auswahl sie auflistet.
6. Schließen Sie einen reinen Verbindungstest ohne Import. Sonst wählen Sie geprüfte Inhalte und fahren mit der Importanleitung fort.

Die API listet nur im laufenden System eingerichtete Dienste. Registriert sind Google Drive, OneDrive und Dropbox. Der OAuth-Status ist einmalig und an die angemeldete Sitzung gebunden. Die Verbindung gehört zum dosya-Konto. Sie kann später für einen Workspace verwendet werden, in dem dieses Konto die Berechtigung `upload_files` hat.

## Erwartetes Ergebnis

Unter **Verbundene Konten** erscheint die bestätigte E-Mail-Adresse mit der Dauer der Verbindung. **Importieren** öffnet den Stammordner des Dienstes. Callback-Parameter werden nach der Verarbeitung aus der URL entfernt. Beim Neuladen erscheint der veraltete Hinweis daher nicht erneut.

## Weitere Anleitungen

- [Aus Google Drive importieren](/integrations/google-drive)
- [Aus OneDrive importieren](/integrations/onedrive)
- [Aus Dropbox importieren](/integrations/dropbox)
- [Ein Cloud-Importkonto trennen](/integrations/disconnect-cloud-account)
