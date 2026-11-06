---
{
  "articleId": "hc-mcp-choose-client-config",
  "locale": "de",
  "revision": 1,
  "title": "Eine dosya-MCP-Clientkonfiguration wählen",
  "summary": "Wählen Sie einen entfernten MCP-Client mit OAuth, tragen Sie die dosya-URL ein und geben Sie einen Workspace frei. Prüfen Sie lesende Dateiwerkzeuge ohne API-Schlüssel.",
  "category": "developers",
  "articleSlug": "mcp-choose-client-config",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-15 lokal anhand von src/lib/mcp-integration.ts, src/lib/mcp-integration.unit.test.ts, apps/web/src/pages/profile/ai-apps.tsx, apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/middleware.ts, apps/api/src/lib/oauth/token-shape.ts geprüft. Produktions-OAuth wurde nicht autorisiert.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP-Clientkonfiguration wählen",
    "MCP-Client verwenden",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "b307e7b022330179a0e05a6c90daf5404c0b001b766f9237376bd70e41f8b889"
}
---
dosya MCP ist ein gehosteter entfernter OAuth-Konnektor unter `https://mcp.dosya.dev/mcp`. Er ist kein lokaler stdio-Server. API-Schlüssel für die dosya-REST-API, Clientgeheimnisse und Shellbefehle gehören nicht in seine Clientkonfiguration.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" alt="Vier Schritte: entfernten OAuth-Client wählen, genau eine MCP-URL eingeben, einen Workspace freigeben und eine nur lesende Suche testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: entfernten OAuth-Client wählen, genau eine MCP-URL eingeben, einen Workspace freigeben und eine nur lesende Suche testen. <a class="workflow-map-full" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Wählen Sie einen Client mit Unterstützung für entfernte HTTP-MCP-Server und OAuth. Claude bietet **Settings → Connectors → Add custom connector**. ChatGPT nutzt eigene Konnektoren oder Apps nach Aktivierung des Entwicklermodus, abhängig vom Tarif.
- Die Autorisierung bindet die Verbindung an einen dosya-Workspace.
- Der Konnektor stellt neun nur lesende Werkzeuge bereit. Grundlegende Dateiaktionen nutzen `files.read`. Kontoangaben erfordern die gesonderte erweiterte Freigabe `account.read`.

## Schritte

1. Öffnen Sie die Konnektoreinstellungen des Clients. Nimmt er nur einen lokalen Befehl, ein stdio-Programm oder ein festes Bearer-Token an, wählen Sie einen entfernten Client mit OAuth.
2. Fügen Sie einen eigenen Konnektor mit genau `https://mcp.dosya.dev/mcp` als Server-URL hinzu. Lassen Sie Felder für API-Schlüssel, Clientgeheimnis, Befehl und Umgebung leer.
3. Starten Sie OAuth, melden Sie sich bei dosya an, prüfen Sie die angefragten Berechtigungsumfänge und wählen Sie den gewünschten Workspace. Prüfen Sie seinen Namen, statt nur den bequem erreichbaren freizugeben.
4. Kehren Sie zum Client zurück. Er muss den Konnektor als verbunden melden. Zeigt er verfügbare Werkzeuge, prüfen Sie den erwarteten nur lesenden Satz, bevor Sie einem Modell Kontext geben.
5. Listen oder suchen Sie probeweise Dateien mit geringer Auswirkung. Die Ergebnisse müssen zum gebundenen Workspace gehören. Es darf kein Werkzeug zum Erstellen, Umbenennen, Verschieben, Hochladen, Freigeben oder Löschen angeboten werden.
6. Fordern Sie Kontoangaben nur bei Bedarf an und bestätigen Sie die Erweiterung `account.read` bewusst. Entfernen und verbinden Sie den Konnektor neu, um seinen gebundenen Workspace zu wechseln.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zur Wahl einer MCP-Clientkonfiguration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die in dieser Anleitung zur MCP-Clientkonfiguration genannten API- und SDK-Einstiege. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client schließt OAuth am entfernten Server ab und listet die nur lesenden MCP-Werkzeuge von dosya auf. Er erhält nur Daten aus dem beim Verbinden freigegebenen Workspace. Die Konfiguration enthält keinen REST-API-Schlüssel.

## Fehlerbehebung

**Der Client verlangt einen Befehl oder ein stdio-Paket.** Dieses Format unterstützt den entfernten dosya-Konnektor nicht. Nutzen Sie einen Client mit entferntem HTTP-MCP und OAuth.

**REST-API-Anmeldung scheitert an der MCP-URL.** Entfernen Sie den API-Schlüssel. MCP-Token sind an `mcp.dosya.dev` als Empfänger gebunden. Umgekehrt lehnt die REST-API-Middleware diese Token ab.

**Der falsche Workspace erscheint.** Trennen und autorisieren Sie erneut. Wählen Sie bei OAuth den richtigen Workspace. Werkzeugargumente können die gebundene Freigabe nicht verlassen.

## Weitere Anleitungen

- [Einen MCP-Client verbinden](/developers/mcp-connect)
- [MCP-Fehler beheben](/troubleshooting/mcp)
