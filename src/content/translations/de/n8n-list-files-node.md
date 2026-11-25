---
{
  "articleId": "hc-n8n-list-files-node",
  "locale": "de",
  "revision": 3,
  "title": "dosya-Dateien in n8n auflisten",
  "summary": "Listen Sie Dateien eines dosya-Workspaces oder Ordners nach Sortierung und Obergrenze auf, optional mit Unterordnern. Prüfen Sie IDs und die aus API-Seiten erzeugten Ausgabefelder.",
  "category": "integrations",
  "articleSlug": "n8n-list-files-node",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts, apps/n8n/test/actions.test.mts quellengeprüft. Keine Produktionsdateiliste abgerufen.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n-Node Dateien auflisten",
    "Dateioperationen in n8n-Arbeitsabläufen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "f37d61294622b5e5b235a1f7759375f48391c0f13411636d8657e11c790c216b"
}
---
Die Dateioperation **File → Get Many** des dosya-Nodes listet den Inhalt des Stammordners eines Workspaces oder eines anderen Ordners auf. Sie gibt einzelne Dateien ohne Verschachtelung zurück. Optional erscheinen Unterordner als Ordnerdatensätze, ihre Inhalte werden jedoch nicht rekursiv aufgelistet.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" alt="Vier Schritte: Dateiliste wählen, Ergebnismenge begrenzen, direkte Unterordner bei Bedarf einschließen und typische Ausgabefelder prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Dateiliste wählen, Ergebnismenge begrenzen, direkte Unterordner bei Bedarf einschließen und typische Ausgabefelder prüfen. <a class="workflow-map-full" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Fügen Sie **dosya.dev** hinzu. Wählen Sie **Resource: File**, **Operation: Get Many** und den gewünschten **Workspace**.
2. Wählen Sie **Folder** oder lassen Sie **Workspace Root**. Die Ordnerauswahl zeigt vollständige Pfade wie `Clients / Acme / Final`, um gleiche Endnamen zu unterscheiden.
3. Lassen Sie **Return All** zum begrenzten Test aus und setzen Sie **Limit** auf mindestens 1; Standard ist 50. Der Node lädt API-Seiten mit bis zu 500 Einträgen und stoppt an Ihrer Grenze.
4. Wählen Sie unter **Options** → **Sort By** **Newest First**, **Oldest First**, **Name**, **Largest First** oder **Smallest First**.
5. Aktivieren Sie **Include Subfolders in Output** nur, wenn Folgeschritte `type: folder`-Datensätze erwarten. Deren Inhalte werden nicht durchlaufen.
6. Führen Sie den Node einmal aus. Vergleichen Sie typische Werte für `id`, `name`, `size`, `mime_type`, `extension`, `version`, `workspace_id`, `folder_id`, `created_at` und `updated_at` mit dosya.

Bei aktivem **Return All** folgt der Node den Dateiseiten bis zur letzten API-Seite. Unterordner übernimmt er nur aus der ersten Antwort, weil die API deren vollständige Liste auf jeder Dateiseite wiederholt.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referenz zum Auflisten von dosya-Dateien in n8n: Übersichtsseite der dosya-n8n-Integration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Auflisten von dosya-Dateien in n8n: Übersichtsseite der dosya-n8n-Integration. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Ausgabe enthält nur Dateien aus dem ausgewählten Workspace-Stammordner oder Ordner und folgt der gewählten Reihenfolge. Sie ist auf die festgelegte Obergrenze begrenzt, sofern **Return All** nicht aktiv ist. Auf Wunsch enthält sie zusätzlich Datensätze direkter Unterordner.

Eine leere Ausgabe ist gültig, wenn im gewählten Umfang keine Dateien sichtbar sind. Ein fehlender Workspace wird vor der Anfrage abgelehnt. Prüfen Sie bei Zugriffsfehlern die Zugangsdaten auf Workspace-Bindung, Voll-/Lesezugriff und Dateiansichtsberechtigung des Schlüsselinhabers.

## Weitere Anleitungen

- [dosya mit n8n verbinden](/integrations/n8n-connect)
- [n8n-Arbeitsablauf mit Dateien erstellen](/integrations/n8n-workflow)
