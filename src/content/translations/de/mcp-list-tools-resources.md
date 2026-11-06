---
{
  "articleId": "hc-mcp-list-tools-resources",
  "locale": "de",
  "revision": 1,
  "title": "dosya-MCP-Werkzeuge und -Ressourcen auflisten",
  "summary": "Prüfen Sie die neun lesenden MCP-Werkzeuge von dosya, ihre Eingabeschemata und Berechtigungen. Erfahren Sie, warum der Server derzeit keine MCP-Ressourcenobjekte veröffentlicht.",
  "category": "developers",
  "articleSlug": "mcp-list-tools-resources",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-14 lokal anhand von apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/search-files.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/research.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts quellengeprüft. Der beschriebene MCP-Vorgang wurde nicht in Produktion ausgeführt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP-Werkzeuge und Ressourcen",
    "MCP-Client verwenden",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "172b56858dbb989f31d17305bf044de2a1eed10a93473d5efc5afdd63f72bbfd"
}
---
dosya veröffentlicht derzeit MCP-Werkzeuge, keine MCP-Ressourcenobjekte. Die geschützte Ressourcen-URL `https://mcp.dosya.dev/mcp` bezeichnet den OAuth-Empfänger. Daraus folgt nicht, dass `resources/list` Dateien enthält.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" alt="Vier Schritte: MCP-Fähigkeiten neu laden, alle neun Werkzeugnamen prüfen, Lesehinweise ansehen und feststellen, dass keine MCP-Ressourcen veröffentlicht sind." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: MCP-Fähigkeiten neu laden, alle neun Werkzeugnamen prüfen, Lesehinweise ansehen und feststellen, dass keine MCP-Ressourcen veröffentlicht sind. <a class="workflow-map-full" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie im MCP-Client den verbundenen dosya-Server und laden Sie seine Fähigkeiten neu. Der Server muss sich als **dosya** melden. Die Verbindung muss mit dem nötigen `files.read`-Zugriff authentifiziert sein.
2. Prüfen Sie die Navigationswerkzeuge `list_workspaces`, `list_folder`, `search_files` und `get_file_info`. Bei `list_folder` kann `folder_id` für die oberste Ebene entfallen. Optional akzeptiert es die von `list_workspaces` gelieferte `workspace_id`.
3. Prüfen Sie `read_file` und `get_download_link`. `read_file` liefert begrenzten Text mit einer Seitenmarke zum Fortsetzen. `get_download_link` erzeugt eine neue fünfminütige Zugangs-URL. Es ist daher nur lesend, aber nicht idempotent.
4. Prüfen Sie `get_account_info`. Nur dieses aktuelle Werkzeug benötigt das optionale `account.read`. Wurde die Berechtigung zunächst nicht erteilt, kann der Client eine OAuth-Abfrage zur Erweiterung öffnen.
5. Prüfen Sie die Rechercheadapter `search` und `fetch`. Sie liefern Namenssuche und Dokumenttext im Format von Rechercheclients. Sie ergänzen `search_files` und `read_file` nicht um Schreibzugriff.
6. Prüfen Sie die Hinweise und Ressourcenansicht. Alle neun Werkzeuge geben `readOnlyHint: true` und `destructiveHint: false` an. Eine leere oder nicht unterstützte MCP-Ressourcenansicht ist zu erwarten: Der Server registriert keine Ressourcen.

Listen haben begrenzte Standardgrößen. `list_folder` liefert standardmäßig 25 Einträge insgesamt und nimmt höchstens 100 an. `search_files` blättert Ordner und Dateien getrennt: standardmäßig bis zu 25 Ordner plus 25 Dateien, höchstens 100 Ordner plus 100 Dateien.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu MCP-Werkzeugen und Ressourcen: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu MCP-Werkzeugen und Ressourcen: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client zeigt neun MCP-Werkzeuge von dosya mit Eingabeschemata und Hinweisen auf Lesezugriff. Kein Werkzeug verändert Daten. Dass keine MCP-Ressourcenobjekte vorhanden sind, entspricht dem aktuellen Serveraufbau und ist kein Verbindungsfehler.

**Ein Werkzeug fehlt.** Laden Sie die Serverdefinition neu oder verbinden Sie den Client erneut. Scheitert nur `get_account_info`, gewähren Sie **Tarif und Speichernutzung ansehen**, statt die gesamte Verbindung ungeprüft zu ersetzen.

**Unter Resources erscheinen keine Dateien.** Nutzen Sie `list_folder` oder `search_files`. dosya liefert Dateien in dieser Fassung über Werkzeuge.

## Weitere Anleitungen

- [Einen MCP-Client verbinden](/developers/mcp-connect)
- [MCP-Fehler beheben](/troubleshooting/mcp)
