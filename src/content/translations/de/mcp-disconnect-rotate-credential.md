---
{
  "articleId": "hc-mcp-disconnect-rotate-credential",
  "locale": "de",
  "revision": 1,
  "title": "MCP trennen und seine Zugangsdaten ersetzen",
  "summary": "Widerrufen Sie die MCP-OAuth-Freigabe unter Verbundene KI-Apps. Warten Sie das kurze Cache-Fenster ab und verbinden Sie danach sicher mit einer neuen Freigabe.",
  "category": "developers",
  "articleSlug": "mcp-disconnect-rotate-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/token-cache.ts, apps/mcp/src/tools/result.ts, apps/api/src/lib/oauth/connections.ts quellengeprüft. Der beschriebene MCP-Vorgang wurde nicht in Produktion ausgeführt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP trennen Zugangsdaten ersetzen",
    "MCP-Client verwenden",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "05147ff912aefe719ec74ba54930640bf6b47e10fa9aa6218bcea38f4ae33cd7"
}
---
Eine MCP-Verbindung ist eine OAuth-Freigabe, kein API-Schlüssel. Das Entfernen des lokalen Clienteintrags widerruft den dosya-Zugriff nicht. Machen Sie die serverseitige Freigabe unter **Verbundene KI-Apps** ungültig. Verbinden Sie neu, wenn die Integration weiterlaufen soll.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" alt="Vier Schritte: passende Zeile unter Verbundene KI-Apps finden, OAuth-Freigabe trennen, den Validierungscache abwarten und mit neuer Zustimmung verbinden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: passende Zeile unter Verbundene KI-Apps finden, OAuth-Freigabe trennen, den Validierungscache abwarten und mit neuer Zustimmung verbinden. <a class="workflow-map-full" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Einstellungen → Verbundene KI-Apps** in einer interaktiven Browsersitzung. API-Schlüssel und verbundene KI-Apps können diese Freigaben nicht für Sie auflisten oder verwalten.
2. Ordnen Sie die Zeile anhand von Clientname, Workspace, Verbindungsalter und Berechtigungskennzeichnungen wie **Lesezugriff auf Dateien** oder **Tarif und Speicher** zu. Jede Zeile steht für eine Freigabe an einen Workspace.
3. Stoppen Sie laufende Arbeit im KI-Client. Wählen Sie in der genauen Zeile **Verbindung trennen**. dosya widerruft die Freigabe und meldet **App getrennt** sowie **_client_ hat keinen Lesezugriff mehr auf _workspace_.**
4. Warten Sie bis zu 60 Sekunden vor dem Test des alten Tokens. Ein Worker kann die kürzlich erfolgreiche Validierung bis zum Ende des einminütigen Cache-Eintrags nutzen. Danach meldet ein Werkzeugaufruf `This connection is not authenticated. Sign in to dosya again to reconnect.`
5. Ist weiter Zugriff nötig, starten Sie im MCP-Client eine neue Verbindung mit `https://mcp.dosya.dev/mcp`. Wählen Sie Workspace und optionale Kontoberechtigung erneut. Eine direkte Rotation der bestehenden Freigabe gibt es nicht.
6. Rufen Sie mit der neuen Verbindung `list_workspaces` auf. Prüfen Sie die alte nach dem Cache-Fenster erneut. Die neue Freigabe muss ihren Workspace nennen, die widerrufene bleibt nicht authentifiziert.

Nur eine neue Zustimmung stellt den Zugriff wieder her. Dateien und andere API-Schlüssel bleiben unverändert. Die alte OAuth-Freigabe lässt sich nicht wiederherstellen.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu MCP-Trennung und neuen Zugangsdaten: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu MCP-Trennung und neuen Zugangsdaten: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die widerrufene Freigabe verschwindet unter **Verbundene KI-Apps**. Spätestens wenn der Validierungscache endet, autorisiert sie keine MCP-Aufrufe mehr. Die neue Verbindung erhält eine eigene Freigabe mit neu gewähltem Workspace und Berechtigungsumfang.

**Verbindung ließ sich nicht trennen** heißt, dass dosya die Freigabe gerade nicht widerrufen konnte. Lassen Sie den Client gestoppt. Laden Sie **Verbundene KI-Apps** neu und wiederholen Sie nur, wenn die Zeile noch da ist.

**Der alte Client funktioniert kurz weiter.** Warten Sie die vollen 60 Sekunden, bevor Sie den Widerruf als gescheitert ansehen. Erfolgreiche Tokenvalidierung wird absichtlich eine Minute gespeichert.

## Weitere Anleitungen

- [Einen MCP-Client verbinden](/developers/mcp-connect)
- [MCP-Fehler beheben](/troubleshooting/mcp)
