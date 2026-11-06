---
{
  "articleId": "hc-mcp-connect-restricted-credential",
  "locale": "de",
  "revision": 1,
  "title": "MCP mit eingeschränkten Zugangsdaten verbinden",
  "summary": "Verbinden Sie einen KI-Client per dosya-OAuth mit einem lesbaren Workspace. Beschränken Sie optionale Kontoberechtigungen und prüfen Sie den gewährten Leseumfang.",
  "category": "developers",
  "articleSlug": "mcp-connect-restricted-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/lib/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/mcp/src/tools/index.ts quellengeprüft. Der beschriebene MCP-Vorgang wurde nicht in Produktion ausgeführt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP eingeschränkte Zugangsdaten",
    "MCP-Client verwenden",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1370e546737330a0c4ccf8e93f7416da4f1d05ee5ec05a1fc5d4a00e2e37f7c7"
}
---
Der dosya-MCP-Konnektor nutzt OAuth statt eines eingefügten API-Schlüssels. Die Freigabe ist an einen lesbaren Workspace gebunden, benötigt Dateilesezugriff und kann gespeicherte Inhalte weder ändern noch freigeben oder löschen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" alt="Vier Schritte: dosya-MCP-URL eingeben, einen lesbaren Workspace wählen, optionale Kontoberechtigung begrenzen und der OAuth-Verbindung zustimmen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: dosya-MCP-URL eingeben, einen lesbaren Workspace wählen, optionale Kontoberechtigung begrenzen und der OAuth-Verbindung zustimmen. <a class="workflow-map-full" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Tragen Sie im MCP-Client `https://mcp.dosya.dev/mcp` als Server-URL ein. Folgen Sie der vom Client geöffneten Browseranmeldung. Erstellen oder verwenden Sie keinen `dos_…`-API-Schlüssel: dosya lehnt API-Schlüssel und Mobile-Token als MCP-Zugangsdaten ab.
2. Prüfen Sie auf der Zustimmungsseite anfragende App und Ziel. Ein bekannter Callback zeigt **Verifiziert**. Bei einem lokalen Client warnt dosya vor Zugriff durch eine App auf Ihrem Computer. Andere selbst registrierte Apps zeigen **Nicht verifiziert** mit ihrem Redirect-Host.
3. Wählen Sie unter **Für die App lesbarer Workspace** genau den benötigten Workspace. Ende-zu-Ende-verschlüsselte Bereiche sind ausgeschlossen, weil dosya ihre Dateien nicht entschlüsseln kann. Die aktuelle Fassung bietet keine MCP-Freigabe für einen einzelnen Ordner.
4. Behalten Sie **Dateien in _workspace_ finden und lesen** bei. Wählen Sie **Tarif und Speichernutzung ansehen** ab, wenn der Client `get_account_info` nicht braucht. Diese optionale Wahl ergänzt den nötigen Umfang `files.read` um `account.read`.
5. Wählen Sie **_app_ zulassen**, bevor die zehnminütige Zustimmungstransaktion endet. **Ablehnen** gibt ohne Freigabe zurück. Nach Fristende erscheint **Diese Anfrage ist nicht mehr gültig. Kehren Sie zu Ihrer KI-App zurück und verbinden Sie sie erneut.**
6. Kehren Sie zum Client zurück und rufen Sie `list_workspaces` auf. Das strukturierte Ergebnis darf nur den gewählten Workspace nennen. So prüfen Sie, dass die Verbindung andere Workspaces und Vault nicht auflisten kann.

Das OAuth-Zugriffstoken bleibt im MCP-Client. Auf der Zustimmungsseite von dosya wird kein wiederverwendbares Geheimnis zum manuellen Speichern angezeigt. Unbekannte, vom Client angefragte Berechtigungsumfänge werden verworfen, nicht gewährt.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu eingeschränktem MCP-Zugriff: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu eingeschränktem MCP-Zugriff: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client verbindet sich über die geschützte MCP-URL von dosya mit `files.read`, sieht einen gewählten unverschlüsselten Workspace und kann keine Daten ändern. `get_account_info` funktioniert nur mit **Tarif und Speichernutzung ansehen**.

**Kein Workspace steht zur Auswahl.** Die Seite meldet **Sie haben keinen Workspace, den diese App lesen kann. Ende-zu-Ende-verschlüsselte Bereiche lassen sich nicht verbinden.** Erstellen Sie einen normalen Workspace oder treten Sie einem bei. Starten Sie dann im KI-Client neu.

**Das Callback-Ziel ist unbekannt.** Wählen Sie **Ablehnen**. Starten Sie nur mit einem Client und einem Redirect-Ziel neu, die Ihnen bekannt sind.

## Weitere Anleitungen

- [Einen MCP-Client verbinden](/developers/mcp-connect)
- [MCP-Fehler beheben](/troubleshooting/mcp)
