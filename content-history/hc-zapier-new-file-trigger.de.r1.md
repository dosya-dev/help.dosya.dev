---
{
  "articleId": "hc-zapier-new-file-trigger",
  "locale": "de",
  "revision": 1,
  "title": "Den dosya-Auslöser für neue Dateien in Zapier nutzen",
  "summary": "Richten Sie den dosya-Auslöser in Zapier mit passendem API-Schlüssel und Workspace ein. Testen Sie eine aktuelle Datei. Uploads als neue Version lösen ihn nicht aus.",
  "category": "integrations",
  "articleSlug": "zapier-new-file-trigger",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/zapier/src/authentication.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js, apps/zapier/test/acceptance.dedupe.test.js quellengeprüft. Zapier-Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "Zapier Auslöser für neue Dateien",
    "Zapier- und n8n-Automation",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "8d1b509642f8e3327b71d72f60230554c72d29506b298bd8d8a972265df4678e"
}
---
**New File** abonniert das Ereignis `file.uploaded` für einen erforderlichen Workspace über einen Zap-Webhook. Zurückgegeben werden nur neue Dateidatensätze. Uploads, die eine neue Version einer vorhandenen Datei erzeugen, werden absichtlich ignoriert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" alt="Vier Schritte: API-Schlüssel mit Vollzugriff ohne Ordneranker verbinden, Workspace-Webhook erstellen, eine neue Datei hochladen und vor Veröffentlichung die Ausgabefelder prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: API-Schlüssel mit Vollzugriff ohne Ordneranker verbinden, Workspace-Webhook erstellen, eine neue Datei hochladen und vor Veröffentlichung die Ausgabefelder prüfen. <a class="workflow-map-full" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Erstellen Sie unter `https://app.dosya.dev/profile/api` einen dosya-API-Schlüssel mit **Vollzugriff**. Setzen Sie keinen Ordneranker: REST lehnt solche Zugangsdaten ab. Binden Sie ihn für engeren Zugriff an einen Workspace.
2. Fügen Sie in Zapier den dosya-Auslöser **New File** hinzu und verbinden Sie den API-Schlüssel. Der Verbindungstest ruft den aktuellen Benutzerendpunkt auf und lehnt jeden Umfang außer `full` ab, bevor der Zap aktiviert wird.
3. Wählen Sie **Workspace**. Das Abonnement erstellt einen Webhook-Endpunkt für diesen Zap und dieses Ereignis, bei übermittelter Zapier-ID mit der Bezeichnung `Zapier (Zap <id>)`.
4. Laden Sie eine neue, nicht vertrauliche Datei in den gewählten Workspace. Überschreiben ist kein gültiger Test: Zustellungen mit `is_new_version: true` liefern kein Auslöserelement.
5. Laden Sie über den Zapier-Auslösertest ein Beispiel. Die Suche prüft zuerst den Stammordner, dann höchstens 12 Ordner, bis etwa 25 aktuelle Zeilen vorliegen. Sehr große Workspaces werden nicht vollständig durchsucht.
6. Prüfen Sie **File ID**, **File name**, **Size in bytes**, **Folder ID** und **Version**. Veröffentlichen Sie den Zap. Schalten Sie ihn ordnungsgemäß aus, damit Zapier den gespeicherten Webhook-Endpunkt löschen kann.

Bei **Cannot unsubscribe: no dosya webhook endpoint id was stored for this Zap** meldet die App die Bereinigung nicht fälschlich als erfolgreich. Korrigieren Sie die veraltete Verbindung, damit kein verwaister Endpunkt die Webhook-Obergrenze belastet.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referenz zum dosya-Auslöser für neue Dateien in Zapier: Übersichtsseite der dosya-Zapier-Integration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum dosya-Auslöser für neue Dateien in Zapier: Übersichtsseite der dosya-Zapier-Integration. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine neu erstellte Datei im gewählten Workspace erzeugt ein Auslöserelement. Dessen `id` und `file_id` sind die stabile Datei-ID. Neue Versionen werden ignoriert. Wiederholte Zustellung desselben Ereignisses nutzt dieselbe `id`, damit Zapier doppelte Zustellungen unterdrückt.

## Weitere Anleitungen

- [Zapier verbinden](/integrations/zapier)
- [n8n verbinden](/integrations/n8n-connect)
