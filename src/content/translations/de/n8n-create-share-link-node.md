---
{
  "articleId": "hc-n8n-create-share-link-node",
  "locale": "de",
  "revision": 1,
  "title": "Einen dosya-Freigabelink in n8n erstellen",
  "summary": "Erstellen Sie mit dem dosya-Node Freigabelinks für Dateien oder Ordner. Legen Sie Gültigkeit und Zugriffsoptionen fest und prüfen Sie die ausgegebenen Linkfelder.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link-node",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts, apps/api/src/lib/share/create.ts quellengeprüft. Keinen Produktionslink oder n8n-Durchlauf erstellt.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n Freigabelink-Node erstellen",
    "n8n-Operationen im Dateiablauf",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "473211d190316f5661a7d03d856e0a72cdadb75a7e7766e601cc32769d4e43e3"
}
---
Nutzen Sie den Community-Node **dosya.dev** mit **Resource: Share Link** und **Operation: Create**. Jeder erfolgreiche Durchlauf erstellt einen neuen öffentlichen Link. Testen Sie daher ein kontrolliertes Element und prüfen Sie den Datensatz vor Aktivierung von Wiederholungen.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" alt="Vier Schritte: Freigabelinkerstellung hinzufügen, stabile Element-ID zuordnen, Gültigkeit und Vorschau ohne Download festlegen und die ausgegebene URL abgemeldet testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Freigabelinkerstellung hinzufügen, stabile Element-ID zuordnen, Gültigkeit und Vorschau ohne Download festlegen und die ausgegebene URL abgemeldet testen. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Fügen Sie einen **dosya.dev**-Node für **Share Link → Create** hinzu und wählen Sie getestete Zugangsdaten vom Typ **dosya.dev API**.
2. Wählen Sie unter **Share** **File** oder **Folder**. Ordnen Sie eine `file_…`- oder `fld_…`-ID aus einem früheren Node zu. **Workspace** ist bei direkter ID optional und begrenzt nur die Auswahllisten.
3. Öffnen Sie **Options**. Setzen Sie **Access Code** bei Bedarf auf mindestens 8 Zeichen. Dieser Empfängercode ist kein dosya-Kontopasswort.
4. Setzen Sie **Expires In Days**. `0` lässt den Wert weg und nutzt den Workspace-Standard. Free begrenzt auf 7 Tage. Aktivieren Sie **View Only** für Vorschau ohne Download.
5. Führen Sie den Node einmal aus. Prüfen Sie `id`, `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` und `created_at`.
6. Öffnen Sie `url` abgemeldet. Geben Sie den eingerichteten Code ein und bestätigen Sie die richtige Datei oder den Ordner, bevor Sie die URL weitergeben.

Die Workspace-Rolle muss die Erstellung von Freigabelinks erlauben; der API-Schlüssel benötigt Vollzugriff. REST lehnt Ordneranker ab; diese funktionieren nur über WebDAV oder S3. Free-Konten dürfen fünf aktive Freigabelinks halten. Bei `share_free_link_limit` widerrufen Sie einen bestehenden Link oder warten Sie, bis seine Gültigkeit endet.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referenz zur dosya-Freigabelinkerstellung in n8n: Übersichtsseite der dosya-n8n-Integration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur dosya-Freigabelinkerstellung in n8n: Übersichtsseite der dosya-n8n-Integration. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Node liefert einen serverseitig erstellten Linkdatensatz zum gewünschten Ziel mit wirksamer Gültigkeit und Zugriff. Der öffentliche Test erreicht nur diese Datei oder diesen Ordner. Die normale Ausgabe enthält weder API-Schlüssel noch Zugangscode.

**The access code is shorter than 8 characters** wird vor jeder Anfrage geprüft. **No folder selected** bedeutet ein leeres Ordnerziel oder den Stammordner. Prüfen Sie nach **Could not reach dosya.dev** zuerst vorhandene Links: Eine ungewisse Antwort kann nach der Erstellung verloren gegangen sein.

## Weitere Anleitungen

- [dosya mit n8n verbinden](/integrations/n8n-connect)
- [n8n-Dateiablauf erstellen](/integrations/n8n-workflow)
