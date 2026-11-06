---
{
  "articleId": "hc-mcp-test-read-only-operation",
  "locale": "de",
  "revision": 1,
  "title": "Eine nur lesende dosya-MCP-Aktion testen",
  "summary": "Rufen Sie list_workspaces und list_folder für den gebundenen Workspace auf. Prüfen Sie strukturierte Seitenfelder und bestätigen Sie, dass gespeicherte Inhalte unverändert bleiben.",
  "category": "developers",
  "articleSlug": "mcp-test-read-only-operation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-14 lokal anhand von apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/tools/index.unit.test.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts quellengeprüft. Der beschriebene MCP-Vorgang wurde nicht in Produktion ausgeführt. Diese Fassung wartet auf Veröffentlichung. Gezielte Quellenprüfung am 2026-10-23: apps/api/src/mcp-gateway.ts listFolder und seine Aufrufe von folderListingCore/folderChildrenCore geprüft. Ohne folder_id beginnt ein ordnerbeschränktes Mitglied am erlaubten Anker. Listen-, Vergleichsschritte und erwartetes Ergebnis auf diesen zugänglichen Stammordner eingegrenzt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Kein externer Client und kein Produktionsaufruf.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP nur lesende Aktion testen",
    "MCP-Client verwenden",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 6,
  "sourceHash": "c9bb894ebb4bd99f768b83a052ef8c4355cb8a74e238a350d8ea5618306c0d2b"
}
---
Beginnen Sie den MCP-Test mit einer Listenabfrage. Sie prüft Anmeldung, Workspace-Grenze, strukturierte Ausgabe und Leseverhalten, ohne Dateibytes herunterzuladen oder das tägliche Lesekontingent zu verbrauchen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" alt="Vier Schritte: list_workspaces aufrufen, Stammordner des gewählten Workspaces auflisten, strukturierte Seitenfelder prüfen und unveränderte Dateien bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: list_workspaces aufrufen, Stammordner des gewählten Workspaces auflisten, strukturierte Seitenfelder prüfen und unveränderte Dateien bestätigen. <a class="workflow-map-full" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Rufen Sie im verbundenen MCP-Client `list_workspaces` ohne Argumente auf. Notieren Sie die gelieferte `workspace_id`. Eine gültige Freigabe listet nur den bei OAuth gewählten Workspace.
2. Rufen Sie `list_folder` mit dieser `workspace_id` ohne `folder_id` für den zugänglichen Stammordner auf. Bei ordnerbeschränkten Mitgliedern ist das der erlaubte Anker, nicht der ganze Workspace-Stammordner. Lassen Sie auch Seitenwerte weg: Standard sind Seite 1 und 25 Einträge.
3. Prüfen Sie `structuredContent.entries`. Ordner und Dateien enthalten `kind`, `id`, `name`, `folder_id` und eine App-URL. Dateien nennen, soweit verfügbar, auch Bytegröße, MIME-Typ und Änderungszeit.
4. Lesen Sie `page` und `next_page`. Ist `next_page` eine Zahl, rufen Sie dasselbe Werkzeug mit dieser Seite auf. Bei `null` endet die Liste. Clients können 1 bis 100 Einträge je Seite anfordern.
5. Öffnen Sie dosya separat mit demselben Konto. Vergleichen Sie Namen mit dem zugänglichen Stammordner im gewählten Workspace, bei ordnerbeschränkten Mitgliedern mit dem erlaubten Anker. Verborgene und gelöschte Inhalte fehlen. Andere Workspaces und Ende-zu-Ende-verschlüsselte Bereiche dürfen nicht sichtbar werden.
6. Laden Sie die Webliste neu. Prüfen Sie, dass Datei, Ordner, Freigabe und Version unverändert blieben. Der MCP-Server bietet kein Änderungswerkzeug. Jede registrierte Aktion ist als nur lesend und nicht destruktiv gekennzeichnet.

`list_folder` verbraucht API-Anfragekapazität, zählt aber nicht als Inhaltslesung. Für einen späteren `read_file`-Test gelten standardmäßig 100.000 Zeichen je Ausschnitt, höchstens 25 MiB bei Konvertierung und 45 Sekunden Konvertierungszeit. Free erlaubt standardmäßig 100 Dateilesungen und 25 Bildkonvertierungen je UTC-Tag. Bezahlte Tarife sind standardmäßig unbegrenzt.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu einem nur lesenden MCP-Test: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu einem nur lesenden MCP-Test: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

`list_workspaces` nennt den gebundenen Workspace. `list_folder` liefert einen strukturierten, seitenweisen Stand des zugänglichen Stammordners, bei Ordnerbeschränkung den erlaubten Anker. Eine erneute Prüfung in dosya bestätigt: Es wurde nichts erstellt, geändert, freigegeben oder gelöscht.

**Das Ergebnis meldet `Not visible to this connection.`** Prüfen Sie, ob die Kennung zum bei OAuth gewählten Workspace gehört und das angemeldete Mitglied noch Zugriff hat.

**Der Dienst ist nicht erreichbar.** Versuchen Sie es bald erneut, ohne neu zu verbinden. Vorübergehende Gatewayfehler melden bewusst `dosya could not be reached just now`, statt die Zugangsdaten ungültig zu machen.

## Weitere Anleitungen

- [Einen MCP-Client verbinden](/developers/mcp-connect)
- [MCP-Fehler beheben](/troubleshooting/mcp)
